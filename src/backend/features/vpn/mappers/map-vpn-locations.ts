import { Result } from '../../../../common/result';
import { ZONE_COUNTRY_CODES } from '../constants';
import { VpnError } from '../vpn-error';
import type { VpnLocation } from '../vpn.types';
import { isZoneList } from './is-zone-list';

export function mapVpnLocations(body: unknown): Result<VpnLocation[], VpnError> {
  const zones = typeof body === 'object' && body !== null ? (body as { zones?: unknown }).zones : undefined;
  if (!isZoneList(zones)) {
    return Result.err(new VpnError('connection-failed', 'The VPN API returned an unexpected locations payload'));
  }

  return Result.ok(zones.map((zone) => ({ zone, countryCode: ZONE_COUNTRY_CODES[zone] ?? zone })));
}
