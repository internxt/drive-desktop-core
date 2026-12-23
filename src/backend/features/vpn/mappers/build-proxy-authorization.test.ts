import { buildProxyAuthorization } from './build-proxy-authorization';

describe('build-proxy-authorization', () => {
  it('encodes zone and token as basic credentials', () => {
    // When
    const header = buildProxyAuthorization({ zone: 'FR', token: 'drive-token' });
    // Then
    expect(header).toBe(`Basic ${Buffer.from('FR:drive-token').toString('base64')}`);
  });
});
