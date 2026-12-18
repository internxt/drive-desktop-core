// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react-hooks';
import { vi } from 'vitest';

import type { VpnLocation, VpnStatus } from '../../../../backend/features/vpn';
import { Result } from '../../../../common/result';
import type { VpnApi } from '../vpn-api.types';
import { useVpn } from './use-vpn';

describe('use-vpn', () => {
  const france: VpnLocation = { zone: 'FR', countryCode: 'FR' };
  const germany: VpnLocation = { zone: 'DE', countryCode: 'DE' };
  // eslint-disable-next-line sonarjs/no-hardcoded-ip
  const connectedToFrance: VpnStatus = { status: 'connected', location: france, connectedAt: 1000, ipAddress: '146.59.182.61' };
  let api: VpnApi;

  beforeEach(() => {
    api = {
      getLocations: vi.fn().mockResolvedValue(Result.ok([france, germany])),
      getStatus: vi.fn().mockResolvedValue(Result.ok({ status: 'disconnected' })),
      connect: vi.fn().mockResolvedValue(Result.ok(connectedToFrance)),
      disconnect: vi.fn().mockResolvedValue(Result.ok({ status: 'disconnected' })),
      onStatusChanged: vi.fn(() => () => undefined),
    };
  });

  async function renderLoadedHook() {
    const hook = renderHook(() => useVpn(api));
    await vi.waitFor(() => expect(hook.result.current.isLoadingInitialStatus).toBe(false));
    return hook;
  }

  it('loads the locations and selects the first one while disconnected', async () => {
    // When
    const { result } = await renderLoadedHook();
    // Then
    expect(result.current.status).toStrictEqual({ status: 'disconnected' });
    expect(result.current.locations).toStrictEqual([france, germany]);
    expect(result.current.selectedLocation).toStrictEqual(france);
  });

  it('restores an existing connection and selects its location', async () => {
    // Given
    api.getStatus = vi.fn().mockResolvedValue(Result.ok({ ...connectedToFrance, location: germany }));
    // When
    const { result } = await renderLoadedHook();
    // Then
    expect(result.current.status).toMatchObject({ status: 'connected', location: germany });
    expect(result.current.selectedLocation).toStrictEqual(germany);
  });

  it('keeps a live status received while the initial status is loading', async () => {
    // Given
    const initialStatus = Promise.withResolvers<Result<VpnStatus, Error>>();
    api.getStatus = vi.fn(() => initialStatus.promise);
    const { result } = renderHook(() => useVpn(api));
    const onStatusChanged = vi.mocked(api.onStatusChanged).mock.calls[0]![0];
    // When
    act(() => onStatusChanged(connectedToFrance));
    await act(async () => {
      initialStatus.resolve(Result.ok({ status: 'disconnected' }));
      await initialStatus.promise;
    });
    // Then
    await vi.waitFor(() => expect(result.current.isLoadingInitialStatus).toBe(false));
    expect(result.current.status).toStrictEqual(connectedToFrance);
  });

  it('leaves the locations empty when they cannot be loaded', async () => {
    // Given
    api.getLocations = vi.fn().mockResolvedValue(Result.err(new Error('no-locations')));
    // When
    const { result } = await renderLoadedHook();
    // Then
    expect(result.current.locations).toStrictEqual([]);
  });

  it('stays disconnected when the initial status cannot be loaded', async () => {
    // Given
    api.getStatus = vi.fn().mockResolvedValue(Result.err(new Error('daemon-unavailable')));
    // When
    const { result } = await renderLoadedHook();
    // Then
    expect(result.current.status).toStrictEqual({ status: 'disconnected' });
  });

  it('stays disconnected when the initial status request throws', async () => {
    // Given
    api.getStatus = vi.fn().mockRejectedValue(new Error('ipc closed'));
    // When
    const { result } = await renderLoadedHook();
    // Then
    expect(result.current.status).toStrictEqual({ status: 'disconnected' });
  });

  it('connects to the selected location', async () => {
    // Given
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.connect());
    // Then
    expect(api.connect).toHaveBeenCalledWith({ location: france });
    expect(result.current.status).toStrictEqual(connectedToFrance);
  });

  it('shows the connecting status while the connection is pending', async () => {
    // Given
    const connection = Promise.withResolvers<Result<VpnStatus, Error>>();
    api.connect = vi.fn(() => connection.promise);
    const { result } = await renderLoadedHook();
    // When
    act(() => void result.current.connect());
    // Then
    expect(result.current.status).toStrictEqual({ status: 'connecting', location: france });
    await act(async () => {
      connection.resolve(Result.ok(connectedToFrance));
      await connection.promise;
    });
  });

  it('falls back to disconnected when the connection fails', async () => {
    // Given
    api.connect = vi.fn().mockResolvedValue(Result.err(new Error('proxy-unreachable')));
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.connect());
    // Then
    expect(result.current.status).toStrictEqual({ status: 'disconnected' });
  });

  it('falls back to disconnected when the connect request throws', async () => {
    // Given
    api.connect = vi.fn().mockRejectedValue(new Error('ipc closed'));
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.connect());
    // Then
    expect(result.current.status).toStrictEqual({ status: 'disconnected' });
  });

  it('only selects a location while disconnected', async () => {
    // Given
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.selectLocation(germany));
    // Then
    expect(result.current.selectedLocation).toStrictEqual(germany);
    expect(api.connect).not.toHaveBeenCalled();
  });

  it('switches the connection when another location is selected while connected', async () => {
    // Given
    api.getStatus = vi.fn().mockResolvedValue(Result.ok(connectedToFrance));
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.selectLocation(germany));
    // Then
    expect(api.connect).toHaveBeenCalledWith({ location: germany });
  });

  it('keeps the connected status and exposes the target location while switching', async () => {
    // Given
    const connectedToGermany: VpnStatus = { ...connectedToFrance, location: germany };
    const connection = Promise.withResolvers<Result<VpnStatus, Error>>();
    api.getStatus = vi.fn().mockResolvedValue(Result.ok(connectedToFrance));
    api.connect = vi.fn(() => connection.promise);
    const { result } = await renderLoadedHook();
    const onStatusChanged = vi.mocked(api.onStatusChanged).mock.calls[0]![0];
    // When
    act(() => {
      void result.current.selectLocation(germany);
    });
    act(() => onStatusChanged({ status: 'connecting', location: germany }));
    // Then
    expect(result.current.status).toStrictEqual(connectedToFrance);
    expect(result.current.switchingLocation).toStrictEqual(germany);
    await act(async () => {
      connection.resolve(Result.ok(connectedToGermany));
      await connection.promise;
    });
    expect(result.current.status).toStrictEqual(connectedToGermany);
    expect(result.current.switchingLocation).toBeUndefined();
  });

  it('keeps the connected status and stops switching when the switch fails', async () => {
    // Given
    api.getStatus = vi.fn().mockResolvedValue(Result.ok(connectedToFrance));
    api.connect = vi.fn().mockResolvedValue(Result.err(new Error('proxy-unreachable')));
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.selectLocation(germany));
    // Then
    expect(result.current.status).toStrictEqual(connectedToFrance);
    expect(result.current.switchingLocation).toBeUndefined();
  });

  it('does not reconnect when the connected location is selected again', async () => {
    // Given
    api.getStatus = vi.fn().mockResolvedValue(Result.ok(connectedToFrance));
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.selectLocation(france));
    // Then
    expect(api.connect).not.toHaveBeenCalled();
  });

  it('disconnects', async () => {
    // Given
    api.getStatus = vi.fn().mockResolvedValue(Result.ok(connectedToFrance));
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.disconnect());
    // Then
    expect(result.current.status).toStrictEqual({ status: 'disconnected' });
    expect(result.current.selectedLocation).toStrictEqual(france);
  });

  it('keeps the connected status when disconnecting fails', async () => {
    // Given
    api.getStatus = vi.fn().mockResolvedValue(Result.ok(connectedToFrance));
    api.disconnect = vi.fn().mockResolvedValue(Result.err(new Error('proxy-still-set')));
    const { result } = await renderLoadedHook();
    // When
    await act(() => result.current.disconnect());
    // Then
    expect(result.current.status).toStrictEqual(connectedToFrance);
  });

  it('selects the location of an interrupted connection so retrying reconnects to it', async () => {
    // Given
    const { result } = await renderLoadedHook();
    const onStatusChanged = vi.mocked(api.onStatusChanged).mock.calls[0]![0];
    // When
    act(() => onStatusChanged({ status: 'interrupted', location: germany }));
    await act(() => result.current.connect());
    // Then
    expect(api.connect).toHaveBeenCalledWith({ location: germany });
  });

  it('stops listening to status changes when it unmounts', async () => {
    // Given
    const unsubscribe = vi.fn();
    api.onStatusChanged = vi.fn(() => unsubscribe);
    const { unmount } = await renderLoadedHook();
    // When
    unmount();
    // Then
    expect(unsubscribe).toHaveBeenCalledTimes(1);
  });
});
