import type { Result } from '../../../../../common/result';
import { createLoopbackProxyServer } from '../../infra/create-loopback-proxy-server';
import { forwardConnect } from '../../infra/forward-connect';
import { forwardRequest } from '../../infra/forward-request';
import type { VpnError } from '../../vpn-error';
import type { VpnForwarder, VpnProxyCredentials, VpnUpstream } from '../../vpn.types';

/**
 * Starts the local proxy that the operating system points apps at. For every request or tunnel an app opens, it opens the same
 * tunnel through the VPN proxy with the user's zone and token, so the apps never handle the VPN credentials.
 */
export function createVpnForwarder({
  upstream,
  getCredentials,
  onError,
}: {
  upstream: VpnUpstream;
  /** Read on every connection so a refreshed token or a new zone applies without restarting the forwarder. */
  getCredentials: () => VpnProxyCredentials;
  onError: (error: VpnError) => void;
}): Promise<Result<VpnForwarder, VpnError>> {
  return createLoopbackProxyServer({
    onRequest: (req, res) => void forwardRequest({ req, res, upstream, credentials: getCredentials(), onError }),
    onConnect: (req, clientSocket, head) =>
      void forwardConnect({ req, clientSocket, head, upstream, credentials: getCredentials(), onError }),
  });
}
