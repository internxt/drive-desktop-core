import type { createHealthMonitor } from '../../../../../common/health-monitor';
import type { Result } from '../../../../../common/result';
import { logger } from '../../../../core/logger/logger';
import type { VpnError } from '../../vpn-error';
import type { VpnProxyStateStore, VpnSession, VpnStatus, VpnSystemProxy } from '../../vpn.types';
import type { createVpnStore } from './create-vpn-store';

export type VpnServiceProps = {
  /** Requests `GET /users` from the VPN API with the client's own HTTP client and returns the raw body. */
  fetchUserZones: () => Promise<Result<unknown, VpnError>>;
  proxyUrl: string;
  /** Plain-HTTP endpoint answering `{ "ip": "..." }`, requested through the forwarder to verify the tunnel. */
  ipCheckUrl: string;
  getToken: () => string;
  systemProxy: VpnSystemProxy;
  proxyState: VpnProxyStateStore;
  onStatusChanged: (status: VpnStatus) => void;
  /** Every failure is reported here so the host can show it in the issues window. */
  onError: (error: VpnError) => void;
};

export type VpnContext = {
  props: VpnServiceProps;
  store: ReturnType<typeof createVpnStore>;
  monitor: ReturnType<typeof createHealthMonitor>;
};

export function getSession(ctx: VpnContext): VpnSession | undefined {
  return ctx.store.get().session;
}

export function setStatus({ ctx, status }: { ctx: VpnContext; status: VpnStatus }): VpnStatus {
  ctx.store.update({ status });
  logger.debug({ tag: 'VPN', msg: 'Status changed', status });
  ctx.props.onStatusChanged(status);
  return status;
}

export function reportError({ ctx, msg, error }: { ctx: VpnContext; msg: string; error: VpnError }): void {
  logger.error({ tag: 'VPN', msg, code: error.code, error });
  ctx.props.onError(error);
}
