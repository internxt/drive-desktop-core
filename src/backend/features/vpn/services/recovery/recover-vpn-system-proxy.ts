import { Result } from '../../../../../common/result';
import { logger } from '../../../../core/logger/logger';
import type { VpnError } from '../../vpn-error';
import type { VpnProxyStateStore, VpnSystemProxy } from '../../vpn.types';

/**
 * A crash or a forced quit can leave the system proxy pointing at a forwarder that no longer exists,
 * which cuts the user's internet. The host calls this on startup, before any VPN connection.
 */
export async function recoverVpnSystemProxy({
  systemProxy,
  proxyState,
}: {
  systemProxy: VpnSystemProxy;
  proxyState: VpnProxyStateStore;
}): Promise<Result<boolean, VpnError>> {
  if (!proxyState.isApplied()) {
    return Result.ok(false);
  }

  const cleared = await systemProxy.clear();
  if (Result.isError(cleared)) {
    logger.error({
      tag: 'VPN',
      msg: 'Could not clear the system proxy left by a previous session',
      code: cleared.error.code,
      error: cleared.error,
    });
    return cleared;
  }

  proxyState.setApplied(false);
  logger.debug({ tag: 'VPN', msg: 'Cleared the system proxy left by a previous session' });
  return Result.ok(true);
}
