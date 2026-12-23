import type { Result } from '../../../common/result';
import type { VpnError } from './vpn-error';

export type VpnLocation = {
  /** Zone the proxy routes through, sent as the user part of the proxy credentials. */
  zone: string;
  /** ISO 3166-1 alpha-2 code of the country the zone exits from, e.g. `FR`. */
  countryCode: string;
};

export type VpnStatus =
  | { status: 'disconnected' }
  | { status: 'connecting'; location: VpnLocation }
  | { status: 'connected'; location: VpnLocation; connectedAt: number; ipAddress?: string }
  /** The connection dropped without the user disconnecting; the host records the cause as an issue. */
  | { status: 'interrupted'; location: VpnLocation };

export type VpnErrorCode = 'unauthorized' | 'connection-failed' | 'system-proxy-failed';

export type VpnUpstream = {
  protocol: 'http:' | 'https:';
  host: string;
  port: number;
};

export type VpnProxyCredentials = {
  zone: string;
  token: string;
};

export type VpnForwarder = {
  /** Port on 127.0.0.1 that the system proxy must point to. */
  port: number;
  close: () => Promise<void>;
};

/** The host application's way of pointing the operating system's proxy settings at the forwarder. */
export type VpnSystemProxy = {
  /** A failed `apply` must leave the proxy off, because it is not cleared afterwards. */
  apply: (props: { host: string; port: number }) => Promise<Result<void, VpnError>>;
  clear: () => Promise<Result<void, VpnError>>;
};

/** Persists whether the system proxy points at the forwarder, so a crashed session can be cleaned up on the next start. */
export type VpnProxyStateStore = {
  isApplied: () => boolean;
  setApplied: (applied: boolean) => void;
};

export type VpnService = {
  getLocations: () => Promise<Result<VpnLocation[], VpnError>>;
  getStatus: () => VpnStatus;
  connect: (props: { location: VpnLocation }) => Promise<Result<VpnStatus, VpnError>>;
  disconnect: () => Promise<Result<VpnStatus, VpnError>>;
};

export type VpnSession = Readonly<{ forwarder: VpnForwarder; proxyApplied: boolean }>;

export type VpnState = Readonly<{
  status: VpnStatus;
  session?: VpnSession;
  /** Aborted by a shutdown, so a connect in progress stops instead of finishing after the user disconnected. */
  connectAttempt?: AbortController;
  /** The forwarder's last upstream failure, so a failed check can name its real cause (e.g. `unauthorized`). */
  forwarderError?: VpnError;
}>;

/** What is left of a `VpnError` after crossing Electron IPC: its fields, but not its class. */
export type VpnIpcError = { code: VpnErrorCode; name: string; message: string };

/** The VPN as the renderer sees it: built in the preload from IPC calls and consumed by `useVpn`. */
export type VpnRendererApi = {
  getLocations: () => Promise<Result<VpnLocation[], Error>>;
  getStatus: () => Promise<Result<VpnStatus, Error>>;
  connect: (props: { location: VpnLocation }) => Promise<Result<VpnStatus, Error>>;
  disconnect: () => Promise<Result<VpnStatus, Error>>;
  onStatusChanged: (callback: (status: VpnStatus) => void) => () => void;
};
