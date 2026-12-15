import { mapProxyStatus } from './map-proxy-status';

describe('map-proxy-status', () => {
  it('returns no error for a successful status', () => {
    // When
    const error = mapProxyStatus(200);
    // Then
    expect(error).toBeUndefined();
  });

  it.each([
    [407, 'unauthorized'],
    [500, 'connection-failed'],
    [undefined, 'connection-failed'],
  ])('maps status %s to %s', (statusCode, code) => {
    // When
    const error = mapProxyStatus(statusCode);
    // Then
    expect(error).toMatchObject({ code });
  });
});
