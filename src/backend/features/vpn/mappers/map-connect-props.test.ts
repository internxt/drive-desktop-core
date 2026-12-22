import { VpnError } from '../vpn-error';
import { mapConnectProps } from './map-connect-props';

describe('map-connect-props', () => {
  it('returns only the location fields', () => {
    // When
    const result = mapConnectProps({ location: { zone: 'FR', countryCode: 'FR', extra: true }, other: 1 });
    // Then
    expect(result.data).toStrictEqual({ location: { zone: 'FR', countryCode: 'FR' } });
  });

  it.each([
    ['nothing', undefined],
    ['no location', {}],
    ['a location that is not an object', { location: 'FR' }],
    ['a location without country code', { location: { zone: 'FR' } }],
    ['an empty zone', { location: { zone: '', countryCode: 'FR' } }],
    ['a zone that is not a string', { location: { zone: 1, countryCode: 'FR' } }],
  ])('returns an error when it receives %s', (_case, value) => {
    // When
    const result = mapConnectProps(value);
    // Then
    expect(result.error).toBeInstanceOf(VpnError);
  });
});
