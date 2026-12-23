import http, { type ClientRequest, type OutgoingHttpHeaders } from 'node:http';
import https from 'node:https';

import { UPSTREAM_RESPONSE_TIMEOUT_MS } from '../constants';
import { buildProxyAuthorization } from '../mappers/build-proxy-authorization';
import type { VpnProxyCredentials, VpnUpstream } from '../vpn.types';

/**
 * Opens a request to the VPN proxy, signed with the user's zone and token.
 * Callers destroy the request on `timeout` and clear it once the proxy answers, so it only bounds the wait for that answer.
 */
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
    timeout: UPSTREAM_RESPONSE_TIMEOUT_MS,
    headers: { ...headers, 'Proxy-Authorization': buildProxyAuthorization(credentials) },
  });
}
