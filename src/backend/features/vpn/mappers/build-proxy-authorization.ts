import type { VpnProxyCredentials } from '../vpn.types';

/** The VPN proxy reads the zone as the user and the session token as the password. */
export function buildProxyAuthorization({ zone, token }: VpnProxyCredentials): string {
  const encoded = Buffer.from(`${zone}:${token}`).toString('base64');
  return `Basic ${encoded}`;
}
