import { VPN_IPC_CHANNELS } from '../../constants';
import type { VpnRendererApi, VpnStatus } from '../../vpn.types';

/**
 * Builds the renderer's VPN API in the preload. The replies are cast and not validated because `createVpnIpcHandlers`,
 * from this same package, is what produces them.
 */
export function createVpnRendererApi({
  invoke,
  on,
}: {
  invoke: (channel: string, ...args: unknown[]) => Promise<unknown>;
  /** Subscribes to a main-process event and returns the unsubscribe function. */
  on: (channel: string, listener: (payload: unknown) => void) => () => void;
}): VpnRendererApi {
  return {
    getLocations: () => invoke(VPN_IPC_CHANNELS.getLocations) as ReturnType<VpnRendererApi['getLocations']>,
    getStatus: () => invoke(VPN_IPC_CHANNELS.getStatus) as ReturnType<VpnRendererApi['getStatus']>,
    connect: (props) => invoke(VPN_IPC_CHANNELS.connect, props) as ReturnType<VpnRendererApi['connect']>,
    disconnect: () => invoke(VPN_IPC_CHANNELS.disconnect) as ReturnType<VpnRendererApi['disconnect']>,
    onStatusChanged: (callback) => on(VPN_IPC_CHANNELS.statusChanged, (payload) => callback(payload as VpnStatus)),
  };
}
