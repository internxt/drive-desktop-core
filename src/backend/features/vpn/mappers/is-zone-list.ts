export function isZoneList(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((zone) => typeof zone === 'string' && zone.length > 0);
}
