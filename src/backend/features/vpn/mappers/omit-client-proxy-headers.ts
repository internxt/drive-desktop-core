import type { IncomingHttpHeaders } from 'node:http';

import { CLIENT_PROXY_HEADERS } from '../constants';

export function omitClientProxyHeaders(headers: IncomingHttpHeaders): IncomingHttpHeaders {
  return Object.fromEntries(Object.entries(headers).filter(([name]) => !CLIENT_PROXY_HEADERS.includes(name)));
}
