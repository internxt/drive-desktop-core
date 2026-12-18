// @vitest-environment jsdom
import type { ComponentProps } from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';

import { ConnectedView } from './connected-view';

describe('connected-view', () => {
  const france = { zone: 'FR', countryCode: 'FR' };
  const germany = { zone: 'DE', countryCode: 'DE' };
  // eslint-disable-next-line sonarjs/no-hardcoded-ip
  const ipAddress = '146.59.182.61';
  const translate = vi.fn((path: string, args?: Record<string, unknown>) => (args ? `${path} ${JSON.stringify(args)}` : path));
  let props: ComponentProps<typeof ConnectedView>;
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    props = {
      status: { status: 'connected', location: france, connectedAt: Date.now(), ipAddress },
      locations: [france, germany],
      translate,
      language: 'en',
      onSelectLocation: vi.fn(),
      onDisconnect: vi.fn(),
    };
  });

  afterEach(() => {
    unmountComponentAtNode(container);
  });

  function renderView(overrides: Partial<typeof props> = {}) {
    act(() => {
      render(<ConnectedView {...props} {...overrides} />, container);
    });
  }

  function getDisconnectButton() {
    return Array.from(container.querySelectorAll('button')).find((button) => button.textContent === 'vpn.connectedView.disconnect')!;
  }

  function getOption(name: string) {
    return Array.from(container.querySelectorAll('[role="radio"]')).find((option) =>
      option.textContent?.includes(name),
    )! as HTMLButtonElement;
  }

  function click(element: Element) {
    act(() => {
      element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  }

  it('should show the connected country, the IP address and the time connected', () => {
    // When
    renderView();
    // Then
    expect(container.textContent).toContain('vpn.connectedView.title {"country":"France"}');
    expect(container.textContent).toContain(ipAddress);
    expect(container.textContent).toContain('00:00:00');
    expect(getOption('France').getAttribute('aria-checked')).toBe('true');
  });

  it('should show a dash when the IP address is unknown', () => {
    // When
    renderView({ status: { status: 'connected', location: france, connectedAt: Date.now() } });
    // Then
    expect(container.querySelectorAll('dd')[0]?.textContent).toBe('—');
  });

  it('should disconnect when the disconnect button is clicked', () => {
    // Given
    renderView();
    // When
    click(getDisconnectButton());
    // Then
    expect(props.onDisconnect).toHaveBeenCalledTimes(1);
  });

  it('should select another location when it is clicked', () => {
    // Given
    renderView();
    // When
    click(getOption('Germany'));
    // Then
    expect(props.onSelectLocation).toHaveBeenCalledWith(germany);
  });

  it('should stay on the connected view and lock the controls while switching', () => {
    // When
    renderView({ switchingLocation: germany });
    // Then
    expect(container.textContent).toContain('vpn.connectedView.title {"country":"France"}');
    expect(getOption('Germany').getAttribute('aria-busy')).toBe('true');
    expect(getOption('Germany').getAttribute('aria-checked')).toBe('true');
    expect(getOption('France').disabled).toBe(true);
    expect(getDisconnectButton().disabled).toBe(true);
  });
});
