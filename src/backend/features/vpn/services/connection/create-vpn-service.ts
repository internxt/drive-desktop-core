import { createHealthMonitor } from '../../../../../common/health-monitor';
import { Result } from '../../../../../common/result';
import { logger } from '../../../../core/logger/logger';
import { HEALTH_CHECK_INTERVAL_MS } from '../../constants';
import { mapVpnLocations } from '../../mappers/map-vpn-locations';
import type { VpnError } from '../../vpn-error';
import type { VpnLocation, VpnService, VpnStatus } from '../../vpn.types';
import { checkHealth } from './check-health';
import { createVpnStore } from './create-vpn-store';
import { routeTrafficThroughVpn } from './route-traffic-through-vpn';
import { shutdown } from './shutdown';
import { reportError, setStatus, type VpnContext, type VpnServiceProps } from './vpn-context';

/**
 * Connects by starting the forwarder, proving the path with an IP check through it, and only then pointing the system proxy at it.
 * While connected, a health check runs on a timer and whenever the forwarder reports a failure.
 */
export function createVpnService(props: VpnServiceProps): VpnService {
  const ctx: VpnContext = {
    props,
    store: createVpnStore(),
    monitor: createHealthMonitor({ intervalMs: HEALTH_CHECK_INTERVAL_MS }),
  };

  return {
    getLocations: () => getLocations(ctx),
    getStatus: () => ctx.store.get().status,
    connect: ({ location }) => connect({ ctx, location }),
    disconnect: () => disconnect(ctx),
  };
}

async function connect({ ctx, location }: { ctx: VpnContext; location: VpnLocation }): Promise<Result<VpnStatus, VpnError>> {
  const { status } = ctx.store.get();
  if (isAlreadyConnecting({ status, location })) {
    return Result.ok(status);
  }

  const connectAttempt = new AbortController();
  ctx.monitor.stop();
  ctx.store.update({ connectAttempt });
  setStatus({ ctx, status: { status: 'connecting', location } });
  const routed = await routeTrafficThroughVpn({ ctx, signal: connectAttempt.signal });
  // Disconnecting is the user's choice and closing the forwarder makes the IP check fail, so that error is not reported.
  if (connectAttempt.signal.aborted) {
    logger.debug({ tag: 'VPN', msg: 'Connect cancelled', zone: location.zone });
    return Result.ok(ctx.store.get().status);
  }
  if (Result.isError(routed)) {
    return failConnect({ ctx, error: routed.error });
  }

  const { session, ip } = routed.data;
  ctx.monitor.start(() => checkHealth({ ctx, session, location }));
  return Result.ok(setStatus({ ctx, status: { status: 'connected', location, connectedAt: Date.now(), ipAddress: ip } }));
}

async function disconnect(ctx: VpnContext): Promise<Result<VpnStatus, VpnError>> {
  await shutdown(ctx);
  return Result.ok(setStatus({ ctx, status: { status: 'disconnected' } }));
}

async function getLocations(ctx: VpnContext): Promise<Result<VpnLocation[], VpnError>> {
  const locations = Result.flatMap(await ctx.props.fetchUserZones(), mapVpnLocations);
  if (Result.isError(locations)) {
    reportError({ ctx, msg: 'Could not load the VPN locations', error: locations.error });
  }
  return locations;
}

function isAlreadyConnecting({ status, location }: { status: VpnStatus; location: VpnLocation }): boolean {
  return status.status === 'connecting' || (status.status === 'connected' && status.location.zone === location.zone);
}

async function failConnect({ ctx, error }: { ctx: VpnContext; error: VpnError }): Promise<Result<never, VpnError>> {
  await shutdown(ctx);
  setStatus({ ctx, status: { status: 'disconnected' } });
  reportError({ ctx, msg: 'Could not connect to the VPN', error });
  return Result.err(error);
}
