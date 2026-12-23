/** The VPN API names some zones differently from their ISO country code, which the flags need (e.g. zone `UK` is country `GB`). */
export const ZONE_COUNTRY_CODES: Readonly<Record<string, string>> = { UK: 'GB' };

export const DEFAULT_PROXY_PORTS = { 'http:': 80, 'https:': 443 } as const;

export const CONNECTION_ESTABLISHED_RESPONSE = 'HTTP/1.1 200 Connection Established\r\n\r\n';
export const BAD_GATEWAY_RESPONSE = 'HTTP/1.1 502 Bad Gateway\r\n\r\n';

/** How long the VPN proxy has to answer a request before it is treated as down. */
export const UPSTREAM_RESPONSE_TIMEOUT_MS: number = 10_000;

/** The app's own proxy headers are meant for the forwarder, not for the VPN proxy. */
export const CLIENT_PROXY_HEADERS = ['proxy-authorization', 'proxy-connection'];

export const IP_CHECK_TIMEOUT_MS = 10_000;
export const HEALTH_CHECK_INTERVAL_MS = 30_000;
/** The forwarder only listens here, so the system proxy points here too. */
export const LOOPBACK = '127.0.0.1';

export const VPN_IPC_CHANNELS = {
  getLocations: 'vpn:get-locations',
  getStatus: 'vpn:get-status',
  connect: 'vpn:connect',
  disconnect: 'vpn:disconnect',
  statusChanged: 'vpn:status-changed',
} as const;
