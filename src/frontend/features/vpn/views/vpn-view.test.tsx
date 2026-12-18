// @vitest-environment jsdom
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';

import type { UserAvailableProducts } from '@/backend/features/payments/payments.types';

import type { UseVpnResult } from '../vpn.types';
import { VpnView } from './vpn-view';

describe('vpn-view', () => {
  const france = { zone: 'FR', countryCode: 'FR' };
  const products: UserAvailableProducts = { antivirus: true, backups: true, cleaner: true, mail: true, vpn: true };
  const translate = vi.fn((path: string, args?: Record<string, unknown>) => (args ? `${path} ${JSON.stringify(args)}` : path));
  let container: HTMLDivElement;
  let vpn: UseVpnResult;

  beforeEach(() => {
    container = document.createElement('div');
    vpn = {
      status: { status: 'disconnected' },
      locations: [france],
      selectedLocation: france,
      isLoadingInitialStatus: false,
      switchingLocation: undefined,
      selectLocation: vi.fn(),
      connect: vi.fn(),
      disconnect: vi.fn(),
    };
  });

  afterEach(() => {
    unmountComponentAtNode(container);
  });

  function renderView(availableProducts = products) {
    act(() => {
      render(
        <VpnView
          vpn={vpn}
          availableProducts={availableProducts}
          useTranslationContext={() => ({ translate, language: 'en' })}
          onUpgradePlan={vi.fn()}
          onComparePlans={vi.fn()}
          onViewIssues={vi.fn()}
          onContactSupport={vi.fn()}
        />,
        container,
      );
    });
  }

  function click(text: string) {
    const button = Array.from(container.querySelectorAll('button')).find((element) => element.textContent?.includes(text))!;
    act(() => {
      button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  }

  it('should show the locked view when the plan does not include the VPN', () => {
    // When
    renderView({ ...products, vpn: false });
    // Then
    expect(container.textContent).toContain('vpn.lockedView.title');
  });

  it('should show a spinner while the initial status loads', () => {
    // Given
    vpn.isLoadingInitialStatus = true;
    // When
    renderView();
    // Then
    expect(container.querySelector('.animate-spin')).not.toBeNull();
    expect(container.textContent).toBe('');
  });

  it('should connect from the disconnected view', () => {
    // Given
    renderView();
    // When
    click('vpn.disconnectedView.connect');
    // Then
    expect(vpn.connect).toHaveBeenCalledTimes(1);
  });

  it('should show the connection details and disconnect from the connected view', () => {
    // Given
    vpn.status = { status: 'connected', location: france, connectedAt: Date.now(), ipAddress: '203.0.113.7' };
    renderView();
    // When
    click('vpn.connectedView.disconnect');
    // Then
    expect(container.textContent).toContain('vpn.connectedView.title {"country":"France"}');
    expect(container.textContent).toContain('203.0.113.7');
    expect(vpn.disconnect).toHaveBeenCalledTimes(1);
  });

  it('should keep the connected view while switching to another location', () => {
    // Given
    vpn.status = { status: 'connected', location: france, connectedAt: Date.now(), ipAddress: '203.0.113.7' };
    vpn.switchingLocation = { zone: 'DE', countryCode: 'DE' };
    vpn.locations = [france, vpn.switchingLocation];
    // When
    renderView();
    // Then
    expect(container.textContent).toContain('vpn.connectedView.title {"country":"France"}');
    expect(container.querySelector('[role="radio"][aria-busy="true"]')?.textContent).toContain('Germany');
  });

  it('should show the interrupted view and reconnect on retry when the connection dropped', () => {
    // Given
    vpn.status = { status: 'interrupted', location: france };
    renderView();
    // When
    click('vpn.interruptedView.retry');
    // Then
    expect(container.querySelector('h1')?.textContent).toBe('vpn.interruptedView.title');
    expect(vpn.connect).toHaveBeenCalledOnce();
  });
});
