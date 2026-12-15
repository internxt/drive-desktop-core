import http, { type ClientRequest, type OutgoingHttpHeaders } from 'node:http';
import https from 'node:https';

import { buildProxyAuthorization } from '../mappers/build-proxy-authorization';
import type { VpnProxyCredentials, VpnUpstream } from '../vpn.types';

/** Opens a request to the VPN proxy, signed with the user's zone and token. */
export function openProxyRequest({
  upstream,
  credentials,
  method,
  path,
  headers,
}: {
  upstream: VpnUpstream;
  credentials: VpnProxyCredentials;
  method?: string;
  path?: string;
  headers: OutgoingHttpHeaders;
}): ClientRequest {
  const client = upstream.protocol === 'https:' ? https : http;
  return client.request({
    host: upstream.host,
    port: upstream.port,
    method,
    path,
    headers: { ...headers, 'Proxy-Authorization': buildProxyAuthorization(credentials) },
  });
}
