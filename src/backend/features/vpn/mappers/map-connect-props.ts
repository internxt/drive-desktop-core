import { Result } from '../../../../common/result';
import { VpnError } from '../vpn-error';
import type { VpnLocation } from '../vpn.types';

/** Validates what the renderer sent, because the zone ends up in the credentials for the VPN proxy. */
export function mapConnectProps(value: unknown): Result<{ location: VpnLocation }, VpnError> {
  if (!hasLocation(value) || !isVpnLocation(value.location)) {
    return Result.err(new VpnError('connection-failed', 'The VPN location is not valid'));
  }
  const { zone, countryCode } = value.location;
  return Result.ok({ location: { zone, countryCode } });
}

function hasLocation(value: unknown): value is { location: unknown } {
  return typeof value === 'object' && value !== null && 'location' in value;
}

function isVpnLocation(value: unknown): value is VpnLocation {
  return (
    typeof value === 'object' &&
    value !== null &&
    'zone' in value &&
    'countryCode' in value &&
    isNonEmptyString(value.zone) &&
    isNonEmptyString(value.countryCode)
  );
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0;
}
