import { Result } from '../../../../common/result';
import { DEFAULT_PROXY_PORTS } from '../constants';
import { VpnError } from '../vpn-error';
import type { VpnUpstream } from '../vpn.types';

export function parseVpnUpstream(proxyUrl: string): Result<VpnUpstream, VpnError> {
  if (!URL.canParse(proxyUrl)) return Result.err(new VpnError('connection-failed', `Invalid VPN proxy URL: ${proxyUrl}`));

  const { protocol, hostname, port } = new URL(proxyUrl);
  if (protocol !== 'http:' && protocol !== 'https:') {
    return Result.err(new VpnError('connection-failed', `Unsupported VPN proxy protocol: ${protocol}`));
  }

  return Result.ok({ protocol, host: hostname, port: port ? Number(port) : DEFAULT_PROXY_PORTS[protocol] });
}
