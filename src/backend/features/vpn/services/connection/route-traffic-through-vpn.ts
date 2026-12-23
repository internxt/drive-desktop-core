import { Result } from '../../../../../common/result';
import { logger } from '../../../../core/logger/logger';
import { LOOPBACK } from '../../constants';
import { parseVpnUpstream } from '../../mappers/parse-vpn-upstream';
import { VpnError } from '../../vpn-error';
import type { VpnSession, VpnStatus } from '../../vpn.types';
import { createVpnForwarder } from '../forwarder/create-vpn-forwarder';
import { clearSystemProxy } from './clear-system-proxy';
import { verifyConnection } from './verify-connection';
import { getSession, type VpnContext } from './vpn-context';

type RouteProps = { ctx: VpnContext; signal: AbortSignal };

/**
 * Starts the forwarder unless one is already running, proves it works and only then points the system proxy at it.
 * `shutdown` can only release what is already in the store, so once `signal` aborts each step releases what it just created.
 */
export async function routeTrafficThroughVpn({ ctx, signal }: RouteProps): Promise<Result<{ session: VpnSession; ip: string }, VpnError>> {
  const current = getSession(ctx);
  const session = current ? Result.ok(current) : await startSession({ ctx, signal });
  if (Result.isError(session)) {
    return session;
  }
  const ip = await verifyConnection({ ctx, session: session.data });
  if (Result.isError(ip)) {
    return ip;
  }
  if (signal.aborted) {
    return cancelled();
  }
  const applied = await applySystemProxy({ ctx, signal, session: session.data });
  return Result.map(applied, (data) => ({ session: data, ip: ip.data }));
}

async function startSession({ ctx, signal }: RouteProps): Promise<Result<VpnSession, VpnError>> {
  const upstream = parseVpnUpstream(ctx.props.proxyUrl);
  if (Result.isError(upstream)) {
    return upstream;
  }
  const forwarder = await createVpnForwarder({
    upstream: upstream.data,
    getCredentials: () => ({ zone: currentZone(ctx.store.get().status), token: ctx.props.getToken() }),
    onError: (error) => onForwarderError({ ctx, error }),
  });
  if (Result.isError(forwarder)) {
    return forwarder;
  }
  if (signal.aborted) {
    await forwarder.data.close();
    return cancelled();
  }
  const session: VpnSession = { forwarder: forwarder.data, proxyApplied: false };
  ctx.store.update({ session });
  logger.debug({ tag: 'VPN', msg: 'Forwarder started', port: forwarder.data.port });
  return Result.ok(session);
}

async function applySystemProxy({ ctx, signal, session }: RouteProps & { session: VpnSession }): Promise<Result<VpnSession, VpnError>> {
  if (session.proxyApplied) {
    return Result.ok(session);
  }
  // Marked before applying, so a crash in between is still cleaned up on the next start.
  ctx.props.proxyState.setApplied(true);
  const applied = await ctx.props.systemProxy.apply({ host: LOOPBACK, port: session.forwarder.port });
  if (Result.isError(applied)) {
    ctx.props.proxyState.setApplied(false);
    return applied;
  }
  if (signal.aborted) {
    await clearSystemProxy(ctx);
    return cancelled();
  }
  const withProxy: VpnSession = { ...session, proxyApplied: true };
  ctx.store.update({ session: withProxy });
  logger.debug({ tag: 'VPN', msg: 'System proxy applied', port: session.forwarder.port });
  return Result.ok(withProxy);
}

function onForwarderError({ ctx, error }: { ctx: VpnContext; error: VpnError }): void {
  logger.warn({ tag: 'VPN', msg: 'The forwarder could not reach the VPN proxy', code: error.code, error });
  ctx.store.update({ forwarderError: error });
  void ctx.monitor.checkNow();
}

function currentZone(status: VpnStatus): string {
  return status.status === 'disconnected' ? '' : status.location.zone;
}

function cancelled(): Result<never, VpnError> {
  return Result.err(new VpnError('connection-failed', 'The VPN connection was cancelled'));
}
