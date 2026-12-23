import { Result } from '@/common/result';
import { mockProps, partialSpyOn } from '@/tests/vitest/utils.helper.test';

import { VpnError } from '../../vpn-error';
import * as checkPublicIpModule from './check-public-ip';
import { createVpnStore } from './create-vpn-store';
import { verifyConnection } from './verify-connection';

describe('verify-connection', () => {
  const checkPublicIpMock = partialSpyOn(checkPublicIpModule, 'checkPublicIp');
  const checkError = new VpnError('connection-failed', 'status 502');
  const forwarderError = new VpnError('unauthorized', 'token rejected');
  let store: ReturnType<typeof createVpnStore>;
  let props: Parameters<typeof verifyConnection>[0];

  beforeEach(() => {
    store = createVpnStore();
    props = mockProps<typeof verifyConnection>({
      ctx: { store, props: { ipCheckUrl: 'http://ip.example.test/' } },
      session: { forwarder: { port: 4321 } },
    });
  });

  it('returns the ip seen through the forwarder', async () => {
    // Given
    checkPublicIpMock.mockResolvedValue(Result.ok('203.0.113.9'));
    // When
    const result = await verifyConnection(props);
    // Then
    expect(result.data).toBe('203.0.113.9');
    expect(checkPublicIpMock).toHaveBeenCalledWith({ forwarderPort: 4321, ipCheckUrl: 'http://ip.example.test/' });
  });

  it('returns the error the forwarder reported during the check', async () => {
    // Given
    checkPublicIpMock.mockImplementation(() => {
      store.update({ forwarderError });
      return Promise.resolve(Result.err(checkError));
    });
    // When
    const result = await verifyConnection(props);
    // Then
    expect(result.error).toBe(forwarderError);
  });

  it('ignores a forwarder error from before the check', async () => {
    // Given
    store.update({ forwarderError });
    checkPublicIpMock.mockResolvedValue(Result.err(checkError));
    // When
    const result = await verifyConnection(props);
    // Then
    expect(result.error).toBe(checkError);
  });
});
