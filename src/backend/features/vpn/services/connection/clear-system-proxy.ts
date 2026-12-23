import { Result } from '../../../../../common/result';
import type { VpnContext } from './vpn-context';

/** Keeps the applied mark when clearing fails, so the next start tries again. */
export async function clearSystemProxy(ctx: VpnContext): Promise<void> {
  const cleared = await ctx.props.systemProxy.clear();
  if (Result.isError(cleared)) {
    ctx.props.onError(cleared.error);
    return;
  }
  ctx.props.proxyState.setApplied(false);
}
