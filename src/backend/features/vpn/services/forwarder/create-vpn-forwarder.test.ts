import http from 'node:http';
import net, { type AddressInfo } from 'node:net';

import type { VpnForwarder } from '../../vpn.types';
import { createVpnForwarder } from './create-vpn-forwarder';

function startFakeProxy(statusCode: number) {
  const received: { authorization?: string; target?: string } = {};
  const server = http.createServer();
  server.on('connect', (req, socket) => {
    received.authorization = req.headers['proxy-authorization'];
    received.target = req.url;
    if (statusCode !== 200) {
      socket.end(`HTTP/1.1 ${statusCode} Rejected\r\n\r\n`);
      return;
    }
    socket.write('HTTP/1.1 200 OK\r\n\r\n');
    socket.pipe(socket);
  });
  return new Promise<{ server: http.Server; port: number; received: typeof received }>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({ server, port: (server.address() as AddressInfo).port, received }));
  });
}

function sendThroughForwarder({ port, payload }: { port: number; payload: string }) {
  return new Promise<string>((resolve) => {
    const socket = net.connect(port, '127.0.0.1', () => {
      socket.write('CONNECT example.test:443 HTTP/1.1\r\nHost: example.test:443\r\n\r\n');
    });
    let output = '';
    socket.on('data', (chunk) => {
      output += chunk.toString();
      if (output.endsWith('\r\n\r\n')) socket.write(payload);
      if (output.endsWith(payload) || !output.includes(' 200 ')) socket.end();
    });
    socket.on('close', () => resolve(output));
  });
}

describe('create-vpn-forwarder', () => {
  const onError = vi.fn();
  let proxy: Awaited<ReturnType<typeof startFakeProxy>>;
  let forwarder: VpnForwarder | undefined;

  async function startForwarder(port: number) {
    const result = await createVpnForwarder({
      upstream: { protocol: 'http:', host: '127.0.0.1', port },
      getCredentials: () => ({ zone: 'FR', token: 'drive-token' }),
      onError,
    });
    forwarder = result.data;
    return result;
  }

  afterEach(async () => {
    await forwarder?.close();
    proxy?.server.close();
  });

  it('tunnels data through the upstream proxy with the user credentials', async () => {
    // Given
    proxy = await startFakeProxy(200);
    const { data } = await startForwarder(proxy.port);
    // When
    const output = await sendThroughForwarder({ port: data!.port, payload: 'ping' });
    // Then
    expect(output).toBe('HTTP/1.1 200 Connection Established\r\n\r\nping');
    expect(proxy.received).toStrictEqual({
      authorization: `Basic ${Buffer.from('FR:drive-token').toString('base64')}`,
      target: 'example.test:443',
    });
    expect(onError).not.toHaveBeenCalled();
  });

  it('answers bad gateway and reports the error when the proxy rejects the token', async () => {
    // Given
    proxy = await startFakeProxy(407);
    const { data } = await startForwarder(proxy.port);
    // When
    const output = await sendThroughForwarder({ port: data!.port, payload: 'ping' });
    // Then
    expect(output).toBe('HTTP/1.1 502 Bad Gateway\r\n\r\n');
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'unauthorized' }));
  });

  it('reports the proxy as unreachable when nothing listens on its port', async () => {
    // Given
    proxy = await startFakeProxy(200);
    proxy.server.close();
    const { data } = await startForwarder(proxy.port);
    // When
    const output = await sendThroughForwarder({ port: data!.port, payload: 'ping' });
    // Then
    expect(output).toBe('HTTP/1.1 502 Bad Gateway\r\n\r\n');
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'connection-failed' }));
  });
});
