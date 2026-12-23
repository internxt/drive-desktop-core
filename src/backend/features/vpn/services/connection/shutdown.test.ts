import { Result } from '@/common/result';
import { mockProps } from '@/tests/vitest/utils.helper.test';

import { VpnError } from '../../vpn-error';
import { createVpnStore } from './create-vpn-store';
import { shutdown } from './shutdown';

describe('shutdown', () => {
  const close = vi.fn();
  const clear = vi.fn();
  const stop = vi.fn();
  const onError = vi.fn();
  const setApplied = vi.fn();
  let store: ReturnType<typeof createVpnStore>;
  let ctx: Parameters<typeof shutdown>[0];

  beforeEach(() => {
    close.mockResolvedValue(undefined);
    clear.mockResolvedValue(Result.ok(undefined));
    store = createVpnStore();
    ctx = mockProps<typeof shutdown>({ store, monitor: { stop }, props: { systemProxy: { clear }, proxyState: { setApplied }, onError } });
  });

  it('stops the health check and cancels the connect in progress when there is no session', async () => {
    // Given
    const connectAttempt = new AbortController();
    store.update({ connectAttempt });
    // When
    await shutdown(ctx);
    // Then
    expect(stop).toHaveBeenCalledOnce();
    expect(connectAttempt.signal.aborted).toBe(true);
    expect(clear).not.toHaveBeenCalled();
  });

  it('closes the forwarder without clearing a system proxy that was not applied', async () => {
    // Given
    store.update({ session: { forwarder: { port: 4321, close }, proxyApplied: false } });
    // When
    await shutdown(ctx);
    // Then
    expect(close).toHaveBeenCalledOnce();
    expect(clear).not.toHaveBeenCalled();
    expect(store.get().session).toBeUndefined();
  });

  it('clears the system proxy and forgets it was applied', async () => {
    // Given
    store.update({ session: { forwarder: { port: 4321, close }, proxyApplied: true } });
    // When
    await shutdown(ctx);
    // Then
    expect(clear).toHaveBeenCalledOnce();
    expect(setApplied).toHaveBeenCalledWith(false);
  });

  it('reports the error and keeps the applied mark when the system proxy cannot be cleared', async () => {
    // Given
    const error = new VpnError('system-proxy-failed', 'no gsettings');
    clear.mockResolvedValue(Result.err(error));
    store.update({ session: { forwarder: { port: 4321, close }, proxyApplied: true } });
    // When
    await shutdown(ctx);
    // Then
    expect(close).toHaveBeenCalledOnce();
    expect(onError).toHaveBeenCalledWith(error);
    expect(setApplied).not.toHaveBeenCalled();
  });
});
