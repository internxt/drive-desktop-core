import { Result } from '@/common/result';
import { mockProps, partialSpyOn } from '@/tests/vitest/utils.helper.test';

import { VpnError } from '../../vpn-error';
import * as createVpnForwarderModule from '../forwarder/create-vpn-forwarder';
import { createVpnStore } from './create-vpn-store';
import { routeTrafficThroughVpn } from './route-traffic-through-vpn';
import * as verifyConnectionModule from './verify-connection';

describe('route-traffic-through-vpn', () => {
  const createVpnForwarderMock = partialSpyOn(createVpnForwarderModule, 'createVpnForwarder');
  const verifyConnectionMock = partialSpyOn(verifyConnectionModule, 'verifyConnection');
  const close = vi.fn();
  const apply = vi.fn();
  const clear = vi.fn();
  const setApplied = vi.fn();
  let store: ReturnType<typeof createVpnStore>;
  let attempt: AbortController;

  beforeEach(() => {
    close.mockResolvedValue(undefined);
    apply.mockResolvedValue(Result.ok(undefined));
    clear.mockResolvedValue(Result.ok(undefined));
    createVpnForwarderMock.mockResolvedValue(Result.ok({ port: 4321, close }));
    verifyConnectionMock.mockResolvedValue(Result.ok('203.0.113.9'));
    store = createVpnStore();
    attempt = new AbortController();
  });

  function getProps({ proxyUrl = 'http://proxy.example.test:8082' } = {}) {
    return {
      ...mockProps<typeof routeTrafficThroughVpn>({
        ctx: { store, props: { proxyUrl, getToken: () => 'drive-token', systemProxy: { apply, clear }, proxyState: { setApplied } } },
      }),
      signal: attempt.signal,
    };
  }

  it('stores the session with the system proxy applied', async () => {
    // When
    const result = await routeTrafficThroughVpn(getProps());
    // Then
    const session = { forwarder: { port: 4321, close }, proxyApplied: true };
    expect(result.data).toStrictEqual({ session, ip: '203.0.113.9' });
    expect(store.get().session).toStrictEqual(session);
  });

  it('marks the system proxy as applied before applying it', async () => {
    // Given
    apply.mockImplementation(() => {
      expect(setApplied.mock.calls).toStrictEqual([[true]]);
      return Promise.resolve(Result.ok(undefined));
    });
    // When
    await routeTrafficThroughVpn(getProps());
    // Then
    expect(apply).toHaveBeenCalledOnce();
    expect(setApplied.mock.calls).toStrictEqual([[true]]);
  });

  it('removes the applied mark when the system proxy cannot be applied', async () => {
    // Given
    const error = new VpnError('system-proxy-failed', 'no gsettings');
    apply.mockResolvedValue(Result.err(error));
    // When
    const result = await routeTrafficThroughVpn(getProps());
    // Then
    expect(result.error).toBe(error);
    expect(setApplied).toHaveBeenLastCalledWith(false);
  });

  it('reuses the running session', async () => {
    // Given
    const session = { forwarder: { port: 1234, close }, proxyApplied: true };
    store.update({ session });
    // When
    const result = await routeTrafficThroughVpn(getProps());
    // Then
    expect(result.data?.session).toBe(session);
    expect(createVpnForwarderMock).not.toHaveBeenCalled();
    expect(apply).not.toHaveBeenCalled();
  });

  it('returns an error when the proxy url is not valid', async () => {
    // When
    const result = await routeTrafficThroughVpn(getProps({ proxyUrl: 'not a url' }));
    // Then
    expect(result.error).toBeDefined();
    expect(createVpnForwarderMock).not.toHaveBeenCalled();
  });

  it('sends no zone while disconnected', async () => {
    // Given
    await routeTrafficThroughVpn(getProps());
    // When
    const credentials = createVpnForwarderMock.mock.calls[0]?.[0].getCredentials();
    // Then
    expect(credentials).toStrictEqual({ zone: '', token: 'drive-token' });
  });

  it('closes the forwarder when cancelled while it was starting', async () => {
    // Given
    createVpnForwarderMock.mockImplementation(() => {
      attempt.abort();
      return Promise.resolve(Result.ok({ port: 4321, close }));
    });
    // When
    const result = await routeTrafficThroughVpn(getProps());
    // Then
    expect(result.error).toBeDefined();
    expect(close).toHaveBeenCalledOnce();
    expect(store.get().session).toBeUndefined();
  });

  it('does not apply the system proxy when cancelled during the connection check', async () => {
    // Given
    verifyConnectionMock.mockImplementation(() => {
      attempt.abort();
      return Promise.resolve(Result.ok('203.0.113.9'));
    });
    // When
    const result = await routeTrafficThroughVpn(getProps());
    // Then
    expect(result.error).toBeDefined();
    expect(apply).not.toHaveBeenCalled();
  });

  it('clears the system proxy when cancelled while it was being applied', async () => {
    // Given
    apply.mockImplementation(() => {
      attempt.abort();
      return Promise.resolve(Result.ok(undefined));
    });
    // When
    const result = await routeTrafficThroughVpn(getProps());
    // Then
    expect(result.error).toBeDefined();
    expect(clear).toHaveBeenCalledOnce();
  });
});
