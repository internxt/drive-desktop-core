import type { IncomingMessage, ServerResponse } from 'node:http';
import { pipeline } from 'node:stream';

import { HTTP_STATUS } from '../../../../common/http-status';
import { Result } from '../../../../common/result';
import { omitClientProxyHeaders } from '../mappers/omit-client-proxy-headers';
import { VpnError } from '../vpn-error';
import type { VpnProxyCredentials, VpnUpstream } from '../vpn.types';
import { ignoreStreamError } from './ignore-stream-error';
import { openProxyRequest } from './open-proxy-request';

/** Sends a plain-HTTP request from an app through the VPN proxy and streams the website's answer back to the app. */
export async function forwardRequest({
  req,
  res,
  upstream,
  credentials,
  onError,
}: {
  req: IncomingMessage;
  res: ServerResponse;
  upstream: VpnUpstream;
  credentials: VpnProxyCredentials;
  onError: (error: VpnError) => void;
}): Promise<void> {
  const response = Result.flatMap(await sendThroughProxy({ req, upstream, credentials }), rejectProxyAuthFailure);
  if (Result.isError(response)) {
    // The app is still waiting for an answer. 502 is how a proxy says the upstream failed; a 407 would make the
    // browser ask the user for proxy credentials that only the forwarder has.
    res.writeHead(HTTP_STATUS.BAD_GATEWAY).end();
    onError(response.error);
    return;
  }

  res.writeHead(response.data.statusCode ?? HTTP_STATUS.BAD_GATEWAY, response.data.headers);
  pipeline(response.data, res, ignoreStreamError);
}

function sendThroughProxy({
  req,
  upstream,
  credentials,
}: {
  req: IncomingMessage;
  upstream: VpnUpstream;
  credentials: VpnProxyCredentials;
}): Promise<Result<IncomingMessage, VpnError>> {
  return new Promise((resolve) => {
    const proxyRequest = openProxyRequest({
      upstream,
      credentials,
      method: req.method,
      // A forward proxy receives the absolute URL of a plain-HTTP request as its path.
      path: req.url,
      headers: omitClientProxyHeaders(req.headers),
    })
      .once('timeout', () => proxyRequest.destroy(new Error(`The VPN proxy did not answer the request to ${req.url ?? ''}`)))
      .once('response', (response: IncomingMessage) => {
        // Only the wait for the answer is bounded: a long download or a long poll can stay quiet for longer.
        proxyRequest.setTimeout(0);
        resolve(Result.ok(response));
      })
      .once('error', (cause) => resolve(Result.err(new VpnError('connection-failed', cause.message))));

    // pipe, not pipeline: an app aborting its own upload must not be reported as a VPN failure.
    req.pipe(proxyRequest);
  });
}

/** Only a 407 comes from the VPN proxy itself; any other status is the website's answer and goes back to the app. */
function rejectProxyAuthFailure(response: IncomingMessage): Result<IncomingMessage, VpnError> {
  if (response.statusCode !== HTTP_STATUS.PROXY_AUTHENTICATION_REQUIRED) return Result.ok(response);
  // The rejected answer is dropped, so its body is drained to free the socket.
  response.resume();
  return Result.err(new VpnError('unauthorized', 'The VPN proxy rejected the session token'));
}
