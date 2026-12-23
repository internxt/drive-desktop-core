import http from 'node:http';
import type { AddressInfo, Socket } from 'node:net';
import tls from 'node:tls';

import { getThroughForwarder } from './get-through-forwarder';

// Plain sockets stand in for TLS, so the fake forwarder can answer the tunnelled request without a certificate.
vi.mock(import('node:tls'), () => ({ default: { connect: vi.fn(({ socket }: { socket: Socket }) => socket) } }) as never);

describe('get-through-forwarder', () => {
  let server: http.Server;
  let requestedPath: string | undefined;
  const url = 'http://ip.example.test/?format=json';
  const httpsUrl = 'https://ip.example.test/location?format=json';

  function startFakeForwarder(handler: http.RequestListener, connectStatus = 200) {
    server = http.createServer((req, res) => {
      requestedPath = req.url;
      handler(req, res);
    });

    server.on('connect', (req: http.IncomingMessage, socket: Socket) => {
      requestedPath = req.url;
      socket.write(`HTTP/1.1 ${connectStatus} Tunnel\r\n\r\n`);
      if (connectStatus !== 200) {
        socket.end();
        return;
      }
      socket.once('data', (request) => {
        const path = request.toString().split(' ')[1] ?? '';
        socket.end(`HTTP/1.1 200 OK\r\nContent-Length: ${path.length}\r\nConnection: close\r\n\r\n${path}`);
      });
    });
    return new Promise<number>((resolve) => server.listen(0, '127.0.0.1', () => resolve((server.address() as AddressInfo).port)));
  }

  afterEach(() => {
    server.closeAllConnections();
    server.close();
  });

  it('returns the body of a successful answer, requested with the absolute url', async () => {
    // Given
    const forwarderPort = await startFakeForwarder((_req, res) => res.writeHead(200).end('{"ip":"203.0.113.9"}'));
    // When
    const result = await getThroughForwarder({ forwarderPort, url, timeoutMs: 1000 });
    // Then
    expect(result.data).toBe('{"ip":"203.0.113.9"}');
    expect(requestedPath).toBe(url);
  });

  it('returns an error when the answer is not successful', async () => {
    // Given
    const forwarderPort = await startFakeForwarder((_req, res) => res.writeHead(502).end());
    // When
    const result = await getThroughForwarder({ forwarderPort, url, timeoutMs: 1000 });
    // Then
    expect(result.error).toMatchObject({ code: 'connection-failed', message: `${url} answered through the VPN with status 502` });
  });

  it('returns an error when the request times out', async () => {
    // Given
    const forwarderPort = await startFakeForwarder(() => undefined);
    // When
    const result = await getThroughForwarder({ forwarderPort, url, timeoutMs: 20 });
    // Then
    expect(result.error).toMatchObject({ code: 'connection-failed', message: `The request to ${url} through the VPN timed out` });
  });

  it('requests an https url through a tunnel to its host, with tls for that host', async () => {
    // Given
    const forwarderPort = await startFakeForwarder(() => undefined);
    // When
    const result = await getThroughForwarder({ forwarderPort, url: httpsUrl, timeoutMs: 1000 });
    // Then
    expect(requestedPath).toBe('ip.example.test:443');
    expect(result.data).toBe('/location?format=json');
    expect(tls.connect).toHaveBeenCalledWith(expect.objectContaining({ servername: 'ip.example.test' }));
  });

  it('returns an error when the tunnel for an https url is refused', async () => {
    // Given
    const forwarderPort = await startFakeForwarder(() => undefined, 502);
    // When
    const result = await getThroughForwarder({ forwarderPort, url: httpsUrl, timeoutMs: 1000 });
    // Then
    expect(result.error).toMatchObject({
      code: 'connection-failed',
      message: 'The tunnel to ip.example.test:443 through the VPN answered with status 502',
    });
  });
});
