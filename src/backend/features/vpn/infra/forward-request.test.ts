import http, { type IncomingHttpHeaders } from 'node:http';
import type { AddressInfo } from 'node:net';

import { createVpnForwarder } from '../services/forwarder/create-vpn-forwarder';
import type { VpnForwarder } from '../vpn.types';

vi.mock(import('../constants'), async (importOriginal) => ({ ...(await importOriginal()), UPSTREAM_RESPONSE_TIMEOUT_MS: 100 }));

function startFakeProxy(statusCode: number | 'silent', bodyDelayMs = 0) {
  const received: { url?: string; headers?: IncomingHttpHeaders } = {};
  const server = http.createServer((req, res) => {
    received.url = req.url;
    received.headers = req.headers;
    if (statusCode === 'silent') {
      return;
    }
    res.writeHead(statusCode, { 'x-upstream': 'yes' }).flushHeaders();
    setTimeout(() => res.end('hello'), bodyDelayMs);
  });
  return new Promise<{ server: http.Server; port: number; received: typeof received }>((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({ server, port: (server.address() as AddressInfo).port, received }));
  });
}

function getThroughForwarder(port: number) {
  return new Promise<{ status?: number; body: string; headers: IncomingHttpHeaders }>((resolve) => {
    const req = http.request({
      host: '127.0.0.1',
      port,
      path: 'http://example.test/page',
      headers: { Host: 'example.test', 'Proxy-Authorization': 'Basic client-supplied' },
    });
    req.on('response', (res) => {
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve({ status: res.statusCode, body, headers: res.headers }));
    });
    req.end();
  });
}

describe('forward-request', () => {
  const onError = vi.fn();
  let proxy: Awaited<ReturnType<typeof startFakeProxy>>;
  let forwarder: VpnForwarder | undefined;

  async function startForwarder(port: number) {
    const { data } = await createVpnForwarder({
      upstream: { protocol: 'http:', host: '127.0.0.1', port },
      getCredentials: () => ({ zone: 'FR', token: 'drive-token' }),
      onError,
    });
    forwarder = data;
    return data!.port;
  }

  afterEach(async () => {
    await forwarder?.close();
    proxy.server.closeAllConnections();
    proxy.server.close();
  });

  it('answers bad gateway and reports the error when the proxy never answers', async () => {
    // Given
    proxy = await startFakeProxy('silent');
    const port = await startForwarder(proxy.port);
    // When
    const response = await getThroughForwarder(port);
    // Then
    expect(response.status).toBe(502);
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'connection-failed' }));
  });

  it('streams a slow answer to the end once the proxy has answered', async () => {
    // Given
    proxy = await startFakeProxy(200, 300);
    const port = await startForwarder(proxy.port);
    // When
    const response = await getThroughForwarder(port);
    // Then
    expect(response).toMatchObject({ status: 200, body: 'hello' });
    expect(onError).not.toHaveBeenCalled();
  });

  it('relays the request with our credentials and returns the proxy response', async () => {
    // Given
    proxy = await startFakeProxy(200);
    const port = await startForwarder(proxy.port);
    // When
    const response = await getThroughForwarder(port);
    // Then
    expect(response).toMatchObject({ status: 200, body: 'hello', headers: { 'x-upstream': 'yes' } });
    expect(proxy.received.url).toBe('http://example.test/page');
    expect(proxy.received.headers?.['proxy-authorization']).toBe(`Basic ${Buffer.from('FR:drive-token').toString('base64')}`);
    expect(onError).not.toHaveBeenCalled();
  });

  it('passes regular error statuses from the site through', async () => {
    // Given
    proxy = await startFakeProxy(404);
    const port = await startForwarder(proxy.port);
    // When
    const response = await getThroughForwarder(port);
    // Then
    expect(response.status).toBe(404);
    expect(onError).not.toHaveBeenCalled();
  });

  it('passes a 403 from the site through instead of treating it as a VPN rejection', async () => {
    // Given
    proxy = await startFakeProxy(403);
    const port = await startForwarder(proxy.port);
    // When
    const response = await getThroughForwarder(port);
    // Then
    expect(response.status).toBe(403);
    expect(onError).not.toHaveBeenCalled();
  });

  it('answers bad gateway and reports unauthorized when the proxy rejects the token', async () => {
    // Given
    proxy = await startFakeProxy(407);
    const port = await startForwarder(proxy.port);
    // When
    const response = await getThroughForwarder(port);
    // Then
    expect(response.status).toBe(502);
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'unauthorized' }));
  });

  it('answers bad gateway when the proxy is unreachable', async () => {
    // Given
    proxy = await startFakeProxy(200);
    proxy.server.close();
    const port = await startForwarder(proxy.port);
    // When
    const response = await getThroughForwarder(port);
    // Then
    expect(response.status).toBe(502);
    expect(onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'connection-failed' }));
  });
});
