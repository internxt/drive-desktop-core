import http, { type IncomingMessage } from 'node:http';
import https from 'node:https';
import type { Socket } from 'node:net';
import { text } from 'node:stream/consumers';
import tls from 'node:tls';

import { HTTP_STATUS } from '../../../../common/http-status';
import { Result } from '../../../../common/result';
import { VpnError } from '../vpn-error';

type GetProps = { forwarderPort: number; url: URL; signal: AbortSignal };

/**
 * Sends a GET through the forwarder, the way an app on this machine would, and returns the body of a 200 answer.
 * An https url goes through a CONNECT tunnel with TLS on top, like a browser does: a proxy cannot fetch an https url itself.
 */
export async function getThroughForwarder({
  forwarderPort,
  url,
  timeoutMs,
}: {
  forwarderPort: number;
  url: string;
  timeoutMs: number;
}): Promise<Result<string, VpnError>> {
  const signal = AbortSignal.timeout(timeoutMs);
  const props: GetProps = { forwarderPort, url: new URL(url), signal };
  const body = props.url.protocol === 'https:' ? await getThroughTunnel(props) : await getAsProxyRequest(props);
  return Result.mapError(body, (cause) => {
    const message = signal.aborted ? `The request to ${url} through the VPN timed out` : cause.message;
    return new VpnError('connection-failed', message);
  });
}

function getAsProxyRequest({ forwarderPort, url, signal }: GetProps): Promise<Result<string, Error>> {
  return new Promise((resolve) => {
    http
      .get({ host: '127.0.0.1', port: forwarderPort, path: url.href, headers: { Host: url.host }, signal })
      .on('error', (cause) => resolve(Result.err(cause)))
      .once('response', (res: IncomingMessage) => resolve(readOkBody({ res, url })));
  });
}

async function getThroughTunnel(props: GetProps): Promise<Result<string, Error>> {
  const tunnel = await openTunnel(props);
  if (Result.isError(tunnel)) {
    return tunnel;
  }
  const { url, signal } = props;
  return new Promise((resolve) => {
    https
      .get({
        host: url.hostname,
        path: `${url.pathname}${url.search}`,
        signal,
        createConnection: () => tls.connect({ socket: tunnel.data, servername: url.hostname }),
      })
      .on('error', (cause) => resolve(Result.err(cause)))
      .once('response', (res: IncomingMessage) => resolve(readOkBody({ res, url })));
  });
}

function openTunnel({ forwarderPort, url, signal }: GetProps): Promise<Result<Socket, Error>> {
  const target = `${url.hostname}:${url.port || '443'}`;
  return new Promise((resolve) => {
    http
      .request({ host: '127.0.0.1', port: forwarderPort, method: 'CONNECT', path: target, headers: { Host: target }, signal })
      .once('connect', (res: IncomingMessage, socket: Socket) => {
        if (res.statusCode === HTTP_STATUS.OK) {
          resolve(Result.ok(socket));
          return;
        }
        socket.destroy();
        resolve(Result.err(new Error(`The tunnel to ${target} through the VPN answered with status ${res.statusCode ?? 'none'}`)));
      })
      .on('error', (cause) => resolve(Result.err(cause)))
      .end();
  });
}

async function readOkBody({ res, url }: { res: IncomingMessage; url: URL }): Promise<Result<string, Error>> {
  if (res.statusCode !== HTTP_STATUS.OK) {
    // The answer is dropped, so its body is drained to free the socket.
    res.resume();
    return Result.err(new Error(`${url.href} answered through the VPN with status ${res.statusCode ?? 'none'}`));
  }
  try {
    return Result.ok(await text(res));
  } catch (error) {
    return Result.err(new Error(`The answer from ${url.href} through the VPN broke off: ${String(error)}`));
  }
}
