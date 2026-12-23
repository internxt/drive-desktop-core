import { Result } from '../../../../../common/result';
import { VPN_IPC_CHANNELS } from '../../constants';
import { mapConnectProps } from '../../mappers/map-connect-props';
import { VpnError } from '../../vpn-error';
import type { VpnIpcError, VpnService, VpnStatus } from '../../vpn.types';
import { toIpcResult } from './to-ipc-result';

/** Returns the main-process handlers keyed by channel, for the host to register with `ipcMain.handle`. */
export function createVpnIpcHandlers({
  getService,
}: {
  /** Undefined while no user is logged in. */
  getService: () => VpnService | undefined;
}) {
  return {
    [VPN_IPC_CHANNELS.getLocations]: async () => toIpcResult((await getService()?.getLocations()) ?? notAvailable()),
    [VPN_IPC_CHANNELS.getStatus]: () => Result.ok(getService()?.getStatus() ?? { status: 'disconnected' }),
    [VPN_IPC_CHANNELS.connect]: (_event: unknown, props: unknown) => connect({ service: getService(), props }),
    [VPN_IPC_CHANNELS.disconnect]: async () => toIpcResult((await getService()?.disconnect()) ?? notAvailable()),
  };
}

async function connect({ service, props }: { service: VpnService | undefined; props: unknown }): Promise<Result<VpnStatus, VpnIpcError>> {
  const mapped = mapConnectProps(props);
  if (Result.isError(mapped)) {
    return toIpcResult<VpnStatus>(mapped);
  }
  return toIpcResult((await service?.connect(mapped.data)) ?? notAvailable());
}

function notAvailable(): Result<never, VpnError> {
  return Result.err(new VpnError('connection-failed', 'The VPN is not available without a session'));
}
