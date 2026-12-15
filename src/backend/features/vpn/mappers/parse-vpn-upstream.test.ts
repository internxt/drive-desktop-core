import { parseVpnUpstream } from './parse-vpn-upstream';

describe('parse-vpn-upstream', () => {
  it('reads protocol, host and port from the proxy URL', () => {
    // When
    const result = parseVpnUpstream('https://proxy.example.test:8082');
    // Then
    expect(result.data).toStrictEqual({ protocol: 'https:', host: 'proxy.example.test', port: 8082 });
  });

  it('uses the default port of the protocol when none is given', () => {
    // When
    const result = parseVpnUpstream('http://proxy.example.test');
    // Then
    expect(result.data).toStrictEqual({ protocol: 'http:', host: 'proxy.example.test', port: 80 });
  });

  it.each(['not a url', 'socks5://proxy.example.test:1080'])('returns an error for %s', (proxyUrl) => {
    // When
    const result = parseVpnUpstream(proxyUrl);
    // Then
    expect(result.error).toMatchObject({ code: 'connection-failed' });
  });
});
