import { getCountryName } from './get-country-name';

describe('get-country-name', () => {
  it('should return the country name in the given language', () => {
    // When
    const name = getCountryName({ countryCode: 'GB', language: 'es' });
    // Then
    expect(name).toBe('Reino Unido');
  });

  it('should return the code when it is not a valid region', () => {
    // When
    const name = getCountryName({ countryCode: 'not-a-region', language: 'en' });
    // Then
    expect(name).toBe('not-a-region');
  });
});
