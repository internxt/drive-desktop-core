import http, { type IncomingMessage } from 'node:http';
import { text } from 'node:stream/consumers';

import { HTTP_STATUS } from '../../../../common/http-status';
import { Result } from '../../../../common/result';
import { VpnError } from '../vpn-error';

/** Sends a GET through the forwarder, the way an app on this machine would, and returns the body of a 200 answer. */
export function getThroughForwarder({
  forwarderPort,
  url,
  timeoutMs,
}: {
  forwarderPort: number;
  url: string;
  timeoutMs: number;
}): Promise<Result<string, VpnError>> {
  return new Promise((resolve) => {
    const req = http
      .get({ host: '127.0.0.1', port: forwarderPort, path: url, headers: { Host: new URL(url).host }, timeout: timeoutMs })
      .once('timeout', () => req.destroy(new Error(`The request to ${url} through the VPN timed out`)))
      .on('error', (cause) => resolve(Result.err(new VpnError('connection-failed', cause.message))))
      .once('response', (res: IncomingMessage) => resolve(readOkBody({ res, url })));
  });
}

async function readOkBody({ res, url }: { res: IncomingMessage; url: string }): Promise<Result<string, VpnError>> {
  if (res.statusCode !== HTTP_STATUS.OK) {
    // The answer is dropped, so its body is drained to free the socket.
    res.resume();
    return Result.err(new VpnError('connection-failed', `${url} answered through the VPN with status ${res.statusCode ?? 'none'}`));
  }
  try {
    return Result.ok(await text(res));
  } catch (error) {
    return Result.err(new VpnError('connection-failed', `The answer from ${url} through the VPN broke off: ${String(error)}`));
  }
}
