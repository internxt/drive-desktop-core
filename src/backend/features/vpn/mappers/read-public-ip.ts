import { parseJson } from '../../../../common/parse-json';
import { Result } from '../../../../common/result';
import { VpnError } from '../vpn-error';

export function readPublicIp(body: string): Result<string, VpnError> {
  const payload = parseJson(body);
  if (Result.isError(payload) || !hasIp(payload.data)) {
    return Result.err(new VpnError('connection-failed', 'The VPN connection check returned no IP'));
  }
  return Result.ok(payload.data.ip);
}

function hasIp(value: unknown): value is { ip: string } {
  return typeof value === 'object' && value !== null && 'ip' in value && typeof value.ip === 'string' && value.ip.length > 0;
}
