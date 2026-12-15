import type { IncomingMessage } from 'node:http';
import { type Duplex, pipeline } from 'node:stream';

import { Result } from '../../../../common/result';
import { BAD_GATEWAY_RESPONSE, CONNECTION_ESTABLISHED_RESPONSE } from '../constants';
import { mapProxyStatus } from '../mappers/map-proxy-status';
import { VpnError } from '../vpn-error';
import type { VpnProxyCredentials, VpnUpstream } from '../vpn.types';
import { ignoreStreamError } from './ignore-stream-error';
import { openProxyRequest } from './open-proxy-request';

type TunnelEnd = { socket: Duplex; head: Buffer };

export async function forwardConnect({
  req,
  clientSocket,
  head,
  upstream,
  credentials,
  onError,
}: {
  req: IncomingMessage;
  clientSocket: Duplex;
  head: Buffer;
  upstream: VpnUpstream;
  credentials: VpnProxyCredentials;
  onError: (error: VpnError) => void;
}): Promise<void> {
  // Browsers reset tunnels all the time, so a reset from either side is not reported as a VPN error.
  clientSocket.on('error', () => clientSocket.destroy());

  const tunnel = await openUpstreamTunnel({ upstream, target: req.url ?? '', credentials });
  if (Result.isError(tunnel)) {
    clientSocket.end(BAD_GATEWAY_RESPONSE);
    onError(tunnel.error);
    return;
  }

  clientSocket.write(CONNECTION_ESTABLISHED_RESPONSE);
  joinTunnelEnds({ client: { socket: clientSocket, head }, upstream: tunnel.data });
}

function openUpstreamTunnel({
  upstream,
  target,
  credentials,
}: {
  upstream: VpnUpstream;
  target: string;
  credentials: VpnProxyCredentials;
}): Promise<Result<TunnelEnd, VpnError>> {
  return new Promise((resolve) => {
    openProxyRequest({ upstream, credentials, method: 'CONNECT', path: target, headers: { Host: target } })
      .once('connect', (response: IncomingMessage, socket: Duplex, head: Buffer) => {
        const error = mapProxyStatus(response.statusCode);
        if (error) socket.destroy();
        resolve(error ? Result.err(error) : Result.ok({ socket, head }));
      })
      .once('error', (cause) => resolve(Result.err(new VpnError('connection-failed', cause.message))))
      .end();
  });
}

function joinTunnelEnds({ client, upstream }: { client: TunnelEnd; upstream: TunnelEnd }): void {
  client.socket.write(upstream.head);
  upstream.socket.write(client.head);
  pipeline(client.socket, upstream.socket, ignoreStreamError);
  pipeline(upstream.socket, client.socket, ignoreStreamError);
}
