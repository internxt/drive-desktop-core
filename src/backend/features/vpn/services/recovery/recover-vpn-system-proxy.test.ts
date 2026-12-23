import { Result } from '@/common/result';
import { loggerMock } from '@/tests/vitest/mocks.helper.test';

import { VpnError } from '../../vpn-error';
import { recoverVpnSystemProxy } from './recover-vpn-system-proxy';

describe('recover-vpn-system-proxy', () => {
  const systemProxy = { apply: vi.fn(), clear: vi.fn() };
  const proxyState = { isApplied: vi.fn(), setApplied: vi.fn() };

  beforeEach(() => {
    proxyState.isApplied.mockReturnValue(true);
    systemProxy.clear.mockResolvedValue(Result.ok(undefined));
  });

  it('does nothing when the proxy was not left applied', async () => {
    // Given
    proxyState.isApplied.mockReturnValue(false);
    // When
    const result = await recoverVpnSystemProxy({ systemProxy, proxyState });
    // Then
    expect(result.data).toBe(false);
    expect(systemProxy.clear).not.toHaveBeenCalled();
  });

  it('clears a proxy left applied and forgets it', async () => {
    // When
    const result = await recoverVpnSystemProxy({ systemProxy, proxyState });
    // Then
    expect(result.data).toBe(true);
    expect(proxyState.setApplied).toHaveBeenCalledWith(false);
  });

  it('keeps the mark and returns the error when clearing fails', async () => {
    // Given
    const error = new VpnError('system-proxy-failed', 'gsettings failed');
    systemProxy.clear.mockResolvedValue(Result.err(error));
    // When
    const result = await recoverVpnSystemProxy({ systemProxy, proxyState });
    // Then
    expect(result.error).toBe(error);
    expect(proxyState.setApplied).not.toHaveBeenCalled();
    expect(loggerMock.error).toHaveBeenCalledWith(expect.objectContaining({ tag: 'VPN', code: 'system-proxy-failed' }));
  });
});
