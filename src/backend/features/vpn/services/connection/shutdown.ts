import { logger } from '../../../../core/logger/logger';
import { clearSystemProxy } from './clear-system-proxy';
import { getSession, type VpnContext } from './vpn-context';

/** Cancels a connect in progress, stops the health check and releases the session's forwarder and system proxy. */
export async function shutdown(ctx: VpnContext): Promise<void> {
  const session = getSession(ctx);
  ctx.store.get().connectAttempt?.abort();
  ctx.monitor.stop();
  ctx.store.update({ session: undefined, connectAttempt: undefined });
  if (!session) {
    return;
  }
  await session.forwarder.close();
  logger.debug({ tag: 'VPN', msg: 'Forwarder closed', port: session.forwarder.port });
  if (session.proxyApplied) {
    await clearSystemProxy(ctx);
  }
}
