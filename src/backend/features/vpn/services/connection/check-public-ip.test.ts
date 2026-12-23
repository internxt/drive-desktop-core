import { partialSpyOn } from '@/tests/vitest/utils.helper.test';

import { Result } from '../../../../../common/result';
import * as getThroughForwarderModule from '../../infra/get-through-forwarder';
import { VpnError } from '../../vpn-error';
import { checkPublicIp } from './check-public-ip';

describe('check-public-ip', () => {
  const getThroughForwarderMock = partialSpyOn(getThroughForwarderModule, 'getThroughForwarder');

  it('returns the exit IP read from the answer', async () => {
    // Given
    getThroughForwarderMock.mockResolvedValue(Result.ok('{"ip":"203.0.113.9"}'));
    // When
    const result = await checkPublicIp({ forwarderPort: 4321, ipCheckUrl: 'http://ip.example.test/' });
    // Then
    expect(result.data).toBe('203.0.113.9');
    expect(getThroughForwarderMock).toHaveBeenCalledWith({ forwarderPort: 4321, url: 'http://ip.example.test/', timeoutMs: 10_000 });
  });

  it('returns the error when the request through the forwarder fails', async () => {
    // Given
    const error = new VpnError('connection-failed', 'down');
    getThroughForwarderMock.mockResolvedValue(Result.err(error));
    // When
    const result = await checkPublicIp({ forwarderPort: 4321, ipCheckUrl: 'http://ip.example.test/' });
    // Then
    expect(result.error).toBe(error);
  });

  it('returns an error when the answer has no IP', async () => {
    // Given
    getThroughForwarderMock.mockResolvedValue(Result.ok('not json'));
    // When
    const result = await checkPublicIp({ forwarderPort: 4321, ipCheckUrl: 'http://ip.example.test/' });
    // Then
    expect(result.error).toMatchObject({ code: 'connection-failed', message: 'The VPN connection check returned no IP' });
  });
});
