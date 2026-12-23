import { Result } from '@/common/result';
import { mockProps, partialSpyOn } from '@/tests/vitest/utils.helper.test';

import { VpnError } from '../../vpn-error';
import { checkHealth } from './check-health';
import { createVpnStore } from './create-vpn-store';
import * as shutdownModule from './shutdown';
import * as verifyConnectionModule from './verify-connection';

describe('check-health', () => {
  const verifyConnectionMock = partialSpyOn(verifyConnectionModule, 'verifyConnection');
  const shutdownMock = partialSpyOn(shutdownModule, 'shutdown');
  const onError = vi.fn();
  const onStatusChanged = vi.fn();
  const location = { zone: 'FR', countryCode: 'FR' };
  const session = { forwarder: { port: 4321, close: vi.fn() }, proxyApplied: true };
  let store: ReturnType<typeof createVpnStore>;
  let props: Parameters<typeof checkHealth>[0];

  beforeEach(() => {
    verifyConnectionMock.mockResolvedValue(Result.err(new VpnError('unauthorized', 'token rejected')));
    store = createVpnStore();
    store.update({ session });
    props = { ...mockProps<typeof checkHealth>({ ctx: { store, props: { onError, onStatusChanged } }, location }), session };
  });

  it('keeps the connection when the check passes', async () => {
    // Given
    verifyConnectionMock.mockResolvedValue(Result.ok('203.0.113.9'));
    // When
    await checkHealth(props);
    // Then
    expect(shutdownMock).not.toHaveBeenCalled();
    expect(onStatusChanged).not.toHaveBeenCalled();
  });

  it('shuts down and marks the connection as interrupted when the check fails', async () => {
    // When
    await checkHealth(props);
    // Then
    expect(shutdownMock).toHaveBeenCalledOnce();
    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({ code: 'unauthorized', message: 'The VPN connection dropped: token rejected' }),
    );
    expect(store.get().status).toStrictEqual({ status: 'interrupted', location });
  });

  it('ignores a failed check when the session is no longer the current one', async () => {
    // Given
    store.update({ session: undefined });
    // When
    await checkHealth(props);
    // Then
    expect(shutdownMock).not.toHaveBeenCalled();
    expect(onError).not.toHaveBeenCalled();
  });
});
