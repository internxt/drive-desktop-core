import { omitClientProxyHeaders } from './omit-client-proxy-headers';

describe('omit-client-proxy-headers', () => {
  it('drops the app proxy headers and keeps the rest', () => {
    // Given
    const headers = { host: 'example.test', 'proxy-authorization': 'Basic app', 'proxy-connection': 'keep-alive' };
    // When
    const result = omitClientProxyHeaders(headers);
    // Then
    expect(result).toStrictEqual({ host: 'example.test' });
  });
});
