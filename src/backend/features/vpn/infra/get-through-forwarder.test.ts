import http from 'node:http';
import type { AddressInfo } from 'node:net';

import { getThroughForwarder } from './get-through-forwarder';

describe('get-through-forwarder', () => {
  let server: http.Server;
  let requestedPath: string | undefined;
  const url = 'http://ip.example.test/?format=json';

  function startFakeForwarder(handler: http.RequestListener) {
    server = http.createServer((req, res) => {
      requestedPath = req.url;
      handler(req, res);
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
});
