import { Result } from '../../../../../common/result';
import { logger } from '../../../../core/logger/logger';
import { reportError, type VpnContext } from './vpn-context';

/** Keeps the applied mark when clearing fails, so the next start tries again. */
export async function clearSystemProxy(ctx: VpnContext): Promise<void> {
  const cleared = await ctx.props.systemProxy.clear();
  if (Result.isError(cleared)) {
    reportError({ ctx, msg: 'Could not clear the system proxy', error: cleared.error });
    return;
  }
  ctx.props.proxyState.setApplied(false);
  logger.debug({ tag: 'VPN', msg: 'System proxy cleared' });
}
