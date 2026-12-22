import { VPN_IPC_CHANNELS } from '../../constants';
import { createVpnRendererApi } from './create-vpn-renderer-api';

describe('create-vpn-renderer-api', () => {
  const invoke = vi.fn<(channel: string, ...args: unknown[]) => Promise<unknown>>();
  const on = vi.fn<(channel: string, listener: (payload: unknown) => void) => () => void>();
  const france = { zone: 'FR', countryCode: 'FR' };

  beforeEach(() => {
    invoke.mockResolvedValue({ data: { status: 'disconnected' } });
  });

  it('invokes the channel of each call', async () => {
    // Given
    const api = createVpnRendererApi({ invoke, on });
    // When
    await api.getLocations();
    await api.getStatus();
    await api.connect({ location: france });
    await api.disconnect();
    // Then
    expect(invoke.mock.calls).toStrictEqual([
      [VPN_IPC_CHANNELS.getLocations],
      [VPN_IPC_CHANNELS.getStatus],
      [VPN_IPC_CHANNELS.connect, { location: france }],
      [VPN_IPC_CHANNELS.disconnect],
    ]);
  });

  it('forwards status events and returns the unsubscribe function', () => {
    // Given
    const unsubscribe = vi.fn();
    on.mockReturnValue(unsubscribe);
    const callback = vi.fn();
    const api = createVpnRendererApi({ invoke, on });
    // When
    const result = api.onStatusChanged(callback);
    on.mock.calls[0]?.[1]({ status: 'connecting', location: france });
    // Then
    expect(on).toHaveBeenCalledWith(VPN_IPC_CHANNELS.statusChanged, expect.any(Function));
    expect(callback).toHaveBeenCalledWith({ status: 'connecting', location: france });
    expect(result).toBe(unsubscribe);
  });
});
