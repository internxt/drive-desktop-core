import { mapVpnLocations } from './map-vpn-locations';

describe('map-vpn-locations', () => {
  it('maps each zone to a location using the zone as country code', () => {
    // When
    const result = mapVpnLocations({ zones: ['FR', 'DE'] });
    // Then
    expect(result.data).toStrictEqual([
      { zone: 'FR', countryCode: 'FR' },
      { zone: 'DE', countryCode: 'DE' },
    ]);
  });

  it('uses the ISO country code for zones named differently', () => {
    // When
    const result = mapVpnLocations({ zones: ['UK'] });
    // Then
    expect(result.data).toStrictEqual([{ zone: 'UK', countryCode: 'GB' }]);
  });

  it.each([null, 'FR', {}, { zones: 'FR' }, { zones: ['FR', 3] }])('returns an error for payload %j', (body) => {
    // When
    const result = mapVpnLocations(body);
    // Then
    expect(result.error).toMatchObject({ code: 'connection-failed' });
  });
});
