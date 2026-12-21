import { isZoneList } from './is-zone-list';

describe('is-zone-list', () => {
  it('accepts a list of zone names', () => {
    // When
    const result = isZoneList(['FR', 'DE']);
    // Then
    expect(result).toBe(true);
  });

  it.each([undefined, 'FR', ['FR', 3], ['']])('rejects %j', (value) => {
    // When
    const result = isZoneList(value);
    // Then
    expect(result).toBe(false);
  });
});
