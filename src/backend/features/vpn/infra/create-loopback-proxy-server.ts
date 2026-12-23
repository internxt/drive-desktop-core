import http, { type IncomingMessage, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import type { Duplex } from 'node:stream';

import { Result } from '../../../../common/result';
import { VpnError } from '../vpn-error';
import type { VpnForwarder } from '../vpn.types';

/**
 * Starts an HTTP proxy server on a random port of 127.0.0.1 and hands every plain request and every CONNECT tunnel
 * to the given handlers. It owns only the server's lifecycle: what happens to the traffic is up to the handlers.
 */
export async function createLoopbackProxyServer({
  onRequest,
  onConnect,
}: {
  onRequest: (req: IncomingMessage, res: ServerResponse) => void;
  onConnect: (req: IncomingMessage, clientSocket: Duplex, head: Buffer) => void;
}): Promise<Result<VpnForwarder, VpnError>> {
  // Node stops tracking a socket once it becomes a CONNECT tunnel, so the server tracks them to close them itself.
  const tunnels = new Set<Duplex>();

  const server = http.createServer(onRequest).on('connect', (req: IncomingMessage, clientSocket: Duplex, head: Buffer) => {
    tunnels.add(clientSocket);
    clientSocket.once('close', () => tunnels.delete(clientSocket));
    onConnect(req, clientSocket, head);
  });

  const port = await listenOnLoopback(server);
  return Result.map(port, (data) => ({ port: data, close: () => closeServer({ server, tunnels }) }));
}

function listenOnLoopback(server: http.Server): Promise<Result<number, VpnError>> {
  return new Promise((resolve) => {
    server.once('error', (cause) =>
      resolve(Result.err(new VpnError('connection-failed', `The VPN forwarder could not start: ${cause.message}`))),
    );
    // Only this machine may use the forwarder, because it adds the user's credentials to every request.
    server.listen(0, '127.0.0.1', () => resolve(Result.ok((server.address() as AddressInfo).port)));
  });
}

function closeServer({ server, tunnels }: { server: http.Server; tunnels: Set<Duplex> }): Promise<void> {
  return new Promise<void>((resolve) => {
    for (const socket of tunnels) socket.destroy();
    server.closeAllConnections();
    server.close(() => resolve());
  });
}
