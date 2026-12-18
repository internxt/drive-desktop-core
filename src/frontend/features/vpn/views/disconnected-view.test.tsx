// @vitest-environment jsdom
import type { ComponentProps } from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';

import { DisconnectedView } from './disconnected-view';

describe('disconnected-view', () => {
  const france = { zone: 'FR', countryCode: 'FR' };
  const germany = { zone: 'DE', countryCode: 'DE' };
  const translate = vi.fn((path: string) => path);
  let props: ComponentProps<typeof DisconnectedView>;
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    props = {
      locations: [france, germany],
      selectedLocation: france,
      isConnecting: false,
      translate,
      language: 'en',
      onSelectLocation: vi.fn(),
      onConnect: vi.fn(),
    };
  });

  afterEach(() => {
    unmountComponentAtNode(container);
  });

  function renderView(overrides: Partial<typeof props> = {}) {
    act(() => {
      render(<DisconnectedView {...props} {...overrides} />, container);
    });
  }

  function getConnectButton() {
    return Array.from(container.querySelectorAll('button')).find((button) => button.getAttribute('role') !== 'radio')!;
  }

  function getOption(name: string) {
    return Array.from(container.querySelectorAll('[role="radio"]')).find((option) => option.textContent?.includes(name))!;
  }

  function click(element: Element) {
    act(() => {
      element.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  }

  it('should show the off header, the locations and the connect button', () => {
    // When
    renderView();
    // Then
    expect(container.querySelector('h1')?.textContent).toBe('vpn.disconnectedView.title');
    expect(container.textContent).toContain('vpn.disconnectedView.description');
    expect(container.querySelectorAll('[role="radio"]')).toHaveLength(2);
    expect(getConnectButton().textContent).toBe('vpn.disconnectedView.connect');
  });

  it('should connect when the connect button is clicked', () => {
    // Given
    renderView();
    // When
    click(getConnectButton());
    // Then
    expect(props.onConnect).toHaveBeenCalledTimes(1);
  });

  it('should select a location when it is clicked', () => {
    // Given
    renderView();
    // When
    click(getOption('Germany'));
    // Then
    expect(props.onSelectLocation).toHaveBeenCalledWith(germany);
  });

  it('should disable the connect button when no location is selected', () => {
    // When
    renderView({ selectedLocation: undefined });
    // Then
    expect(getConnectButton().disabled).toBe(true);
  });

  it('should show the connecting state and lock the form while connecting', () => {
    // When
    renderView({ isConnecting: true });
    // Then
    expect(getConnectButton().textContent).toBe('vpn.disconnectedView.connecting');
    expect(getConnectButton().disabled).toBe(true);
    expect((getOption('Germany') as HTMLButtonElement).disabled).toBe(true);
  });
});
