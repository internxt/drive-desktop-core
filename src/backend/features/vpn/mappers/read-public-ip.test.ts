import { readPublicIp } from './read-public-ip';

describe('read-public-ip', () => {
  it('returns the IP from the answer', () => {
    // When
    const result = readPublicIp('{"ip":"203.0.113.9"}');
    // Then
    expect(result.data).toBe('203.0.113.9');
  });

  it.each(['not json', '{"ip":""}', '{"address":"203.0.113.9"}'])('returns an error for body %s', (body) => {
    // When
    const result = readPublicIp(body);
    // Then
    expect(result.error).toMatchObject({ code: 'connection-failed', message: 'The VPN connection check returned no IP' });
  });
});
