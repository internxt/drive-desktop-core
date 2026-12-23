import { Result } from '@/common/result';

import { VPN_IPC_CHANNELS } from '../../constants';
import { VpnError } from '../../vpn-error';
import type { VpnService } from '../../vpn.types';
import { createVpnIpcHandlers } from './create-vpn-ipc-handlers';

describe('create-vpn-ipc-handlers', () => {
  const france = { zone: 'FR', countryCode: 'FR' };
  let service: VpnService;

  beforeEach(() => {
    service = {
      getLocations: vi.fn().mockResolvedValue(Result.ok([france])),
      getStatus: vi.fn().mockReturnValue({ status: 'disconnected' }),
      connect: vi.fn().mockResolvedValue(Result.err(new VpnError('connection-failed', 'not in plan'))),
      disconnect: vi.fn().mockResolvedValue(Result.ok({ status: 'disconnected' })),
    };
  });

  it('delegates every channel to the service', async () => {
    // Given
    const handlers = createVpnIpcHandlers({ getService: () => service });
    // When
    const locations = await handlers[VPN_IPC_CHANNELS.getLocations]();
    const status = handlers[VPN_IPC_CHANNELS.getStatus]();
    const disconnected = await handlers[VPN_IPC_CHANNELS.disconnect]();
    // Then
    expect(locations).toStrictEqual(Result.ok([france]));
    expect(status).toStrictEqual(Result.ok({ status: 'disconnected' }));
    expect(disconnected).toStrictEqual(Result.ok({ status: 'disconnected' }));
  });

  it('sends errors as plain objects that keep their code', async () => {
    // Given
    const handlers = createVpnIpcHandlers({ getService: () => service });
    // When
    const result = await handlers[VPN_IPC_CHANNELS.connect](undefined, { location: france });
    // Then
    expect(service.connect).toHaveBeenCalledWith({ location: france });
    expect(result.error).not.toBeInstanceOf(Error);
    expect(result.error).toStrictEqual({ code: 'connection-failed', name: 'Error', message: 'not in plan' });
  });

  it('does not connect when the location sent by the renderer is not valid', async () => {
    // Given
    const handlers = createVpnIpcHandlers({ getService: () => service });
    // When
    const result = await handlers[VPN_IPC_CHANNELS.connect](undefined, { location: 'FR' });
    // Then
    expect(result.error).toMatchObject({ code: 'connection-failed' });
    expect(service.connect).not.toHaveBeenCalled();
  });

  it('answers disconnected and not available while no service exists', async () => {
    // Given
    const handlers = createVpnIpcHandlers({ getService: () => undefined });
    // When
    const status = handlers[VPN_IPC_CHANNELS.getStatus]();
    const connected = await handlers[VPN_IPC_CHANNELS.connect](undefined, { location: france });
    // Then
    expect(status).toStrictEqual(Result.ok({ status: 'disconnected' }));
    expect(connected.error).toMatchObject({ code: 'connection-failed' });
  });
});
