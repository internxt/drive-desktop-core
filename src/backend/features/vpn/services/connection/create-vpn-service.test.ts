import { Result } from '@/common/result';
import { loggerMock } from '@/tests/vitest/mocks.helper.test';
import { partialSpyOn } from '@/tests/vitest/utils.helper.test';

import { HEALTH_CHECK_INTERVAL_MS } from '../../constants';
import { VpnError } from '../../vpn-error';
import * as createVpnForwarderModule from '../forwarder/create-vpn-forwarder';
import * as checkPublicIpModule from './check-public-ip';
import { createVpnService } from './create-vpn-service';

describe('create-vpn-service', () => {
  const createVpnForwarderMock = partialSpyOn(createVpnForwarderModule, 'createVpnForwarder');
  const checkPublicIpMock = partialSpyOn(checkPublicIpModule, 'checkPublicIp');
  const close = vi.fn();
  const france = { zone: 'FR', countryCode: 'FR' };
  const germany = { zone: 'DE', countryCode: 'DE' };
  let props: Parameters<typeof createVpnService>[0];

  beforeEach(() => {
    vi.useFakeTimers();
    close.mockResolvedValue(undefined);
    createVpnForwarderMock.mockResolvedValue(Result.ok({ port: 4321, close }));
    checkPublicIpMock.mockResolvedValue(Result.ok('203.0.113.9'));
    props = {
      fetchUserZones: vi.fn().mockResolvedValue(Result.ok({ zones: ['FR', 'UK'] })),
      proxyUrl: 'http://proxy.example.test:8082',
      ipCheckUrl: 'http://ip.example.test/',
      getToken: () => 'drive-token',
      systemProxy: { apply: vi.fn().mockResolvedValue(Result.ok(undefined)), clear: vi.fn().mockResolvedValue(Result.ok(undefined)) },
      proxyState: { isApplied: vi.fn(), setApplied: vi.fn() },
      onStatusChanged: vi.fn(),
      onError: vi.fn(),
    };
  });

  afterEach(() => vi.useRealTimers());

  function getForwarderProps() {
    const call = createVpnForwarderMock.mock.calls[0];
    if (!call) {
      throw new Error('The forwarder was not created');
    }
    return call[0];
  }

  it('connects through the forwarder and points the system proxy at it', async () => {
    // Given
    const service = createVpnService(props);
    // When
    const result = await service.connect({ location: france });
    // Then
    expect(result.data).toMatchObject({ status: 'connected', location: france, ipAddress: '203.0.113.9' });
    expect(props.systemProxy.apply).toHaveBeenCalledWith({ host: '127.0.0.1', port: 4321 });
    expect(vi.mocked(props.onStatusChanged).mock.calls.map(([status]) => status.status)).toStrictEqual(['connecting', 'connected']);
  });

  it('sends the selected zone and current token to the forwarder', async () => {
    // Given
    const service = createVpnService(props);
    await service.connect({ location: france });
    const { getCredentials } = getForwarderProps();
    // When
    await service.connect({ location: germany });
    // Then
    expect(getCredentials()).toStrictEqual({ zone: 'DE', token: 'drive-token' });
    expect(createVpnForwarderMock).toHaveBeenCalledTimes(1);
    expect(props.systemProxy.apply).toHaveBeenCalledTimes(1);
  });

  it.each([
    [
      'the forwarder cannot start',
      () => createVpnForwarderMock.mockResolvedValue(Result.err(new VpnError('connection-failed', 'port in use'))),
    ],
    ['the connection check fails', () => checkPublicIpMock.mockResolvedValue(Result.err(new VpnError('connection-failed', 'down')))],
    [
      'the system proxy cannot be applied',
      () => vi.mocked(props.systemProxy.apply).mockResolvedValue(Result.err(new VpnError('system-proxy-failed', 'no gsettings'))),
    ],
  ])('shuts down and reports the error when %s', async (_case, arrange) => {
    // Given
    arrange();
    const service = createVpnService(props);
    // When
    const result = await service.connect({ location: france });
    // Then
    expect(props.onError).toHaveBeenCalledWith(result.error);
    expect(loggerMock.error).toHaveBeenCalledWith(expect.objectContaining({ tag: 'VPN', code: result.error?.code }));
    expect(props.systemProxy.clear).not.toHaveBeenCalled();
    expect(service.getStatus()).toStrictEqual({ status: 'disconnected' });
  });

  it('reports the forwarder cause instead of the generic check failure', async () => {
    // Given
    checkPublicIpMock.mockImplementation(() => {
      getForwarderProps().onError(new VpnError('unauthorized', 'token rejected'));
      return Promise.resolve(Result.err(new VpnError('connection-failed', 'status 502')));
    });
    const service = createVpnService(props);
    // When
    const result = await service.connect({ location: france });
    // Then
    expect(result.error).toMatchObject({ code: 'unauthorized' });
  });

  it('clears the system proxy and closes the forwarder on disconnect', async () => {
    // Given
    const service = createVpnService(props);
    await service.connect({ location: france });
    // When
    const result = await service.disconnect();
    // Then
    expect(result.data).toStrictEqual({ status: 'disconnected' });
    expect(props.systemProxy.clear).toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });

  it.each([
    ['passes', Result.ok('203.0.113.9')],
    ['fails', Result.err(new VpnError('connection-failed', 'socket hang up'))],
  ])('stays disconnected without reporting an error when the user disconnects before the connection check %s', async (_case, checked) => {
    // Given
    const check = Promise.withResolvers<typeof checked>();
    checkPublicIpMock.mockReturnValue(check.promise);
    const service = createVpnService(props);
    const connecting = service.connect({ location: france });
    await vi.waitFor(() => expect(checkPublicIpMock).toHaveBeenCalled());
    // When
    await service.disconnect();
    check.resolve(checked);
    const result = await connecting;
    // Then
    expect(result.data).toStrictEqual({ status: 'disconnected' });
    expect(service.getStatus()).toStrictEqual({ status: 'disconnected' });
    expect(props.systemProxy.apply).not.toHaveBeenCalled();
    expect(props.onError).not.toHaveBeenCalled();
  });

  it('marks the connection as interrupted when a health check fails', async () => {
    // Given
    const service = createVpnService(props);
    await service.connect({ location: france });
    checkPublicIpMock.mockResolvedValue(Result.err(new VpnError('connection-failed', 'down')));
    // When
    await vi.advanceTimersByTimeAsync(HEALTH_CHECK_INTERVAL_MS);
    // Then
    expect(service.getStatus()).toStrictEqual({ status: 'interrupted', location: france });
    expect(props.systemProxy.clear).toHaveBeenCalled();
    expect(props.onError).toHaveBeenCalledWith(expect.objectContaining({ code: 'connection-failed' }));
    expect(loggerMock.error).toHaveBeenCalledWith(expect.objectContaining({ tag: 'VPN', msg: 'The VPN connection dropped' }));
    expect(loggerMock.debug).toHaveBeenCalledWith(
      expect.objectContaining({ tag: 'VPN', status: { status: 'interrupted', location: france } }),
    );
  });

  it('checks the connection right away when the forwarder reports an error', async () => {
    // Given
    const service = createVpnService(props);
    await service.connect({ location: france });
    checkPublicIpMock.mockResolvedValue(Result.err(new VpnError('connection-failed', 'down')));
    // When
    getForwarderProps().onError(new VpnError('unauthorized', 'rejected'));
    await vi.waitFor(() => expect(service.getStatus().status).toBe('interrupted'));
    // Then
    expect(props.systemProxy.clear).toHaveBeenCalled();
    expect(props.onError).toHaveBeenCalledWith(expect.objectContaining({ message: 'The VPN connection dropped: down' }));
  });

  it('starts a single forwarder when connect is called twice at once', async () => {
    // Given
    const service = createVpnService(props);
    // When
    await Promise.all([service.connect({ location: france }), service.connect({ location: france })]);
    // Then
    expect(createVpnForwarderMock).toHaveBeenCalledOnce();
  });

  it('maps the zones the client fetched into locations', async () => {
    // Given
    const service = createVpnService(props);
    // When
    const result = await service.getLocations();
    // Then
    expect(result.data).toStrictEqual([france, { zone: 'UK', countryCode: 'GB' }]);
  });

  it.each([
    ['cannot be fetched', Result.err(new VpnError('unauthorized', 'expired'))],
    ['are not a zone list', Result.ok({ zones: 'FR' })],
  ])('reports locations that %s', async (_case, fetched) => {
    // Given
    props.fetchUserZones = vi.fn().mockResolvedValue(fetched);
    const service = createVpnService(props);
    // When
    const result = await service.getLocations();
    // Then
    expect(result.error).toBeInstanceOf(VpnError);
    expect(props.onError).toHaveBeenCalledWith(result.error);
  });
});
