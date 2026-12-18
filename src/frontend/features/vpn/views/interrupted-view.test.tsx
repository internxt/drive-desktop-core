// @vitest-environment jsdom
import type { ComponentProps } from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';

import { InterruptedView } from './interrupted-view';

describe('interrupted-view', () => {
  const translate = vi.fn((path: string) => path);
  let props: ComponentProps<typeof InterruptedView>;
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    props = { translate, onRetry: vi.fn(), onViewIssues: vi.fn(), onContactSupport: vi.fn() };
    act(() => {
      render(<InterruptedView {...props} />, container);
    });
  });

  afterEach(() => {
    unmountComponentAtNode(container);
  });

  function click(text: string) {
    const button = Array.from(container.querySelectorAll('button')).find((element) => element.textContent === text)!;
    act(() => {
      button.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  }

  it('should show that the connection was lost as an alert', () => {
    // Then
    expect(container.querySelector('[role="alert"] h1')?.textContent).toBe('vpn.interruptedView.title');
    expect(container.textContent).toContain('vpn.interruptedView.description');
  });

  it('should retry when the retry button is clicked', () => {
    // When
    click('vpn.interruptedView.retry');
    // Then
    expect(props.onRetry).toHaveBeenCalledOnce();
  });

  it('should open the issues when view issues is clicked', () => {
    // When
    click('vpn.interruptedView.viewIssues');
    // Then
    expect(props.onViewIssues).toHaveBeenCalledOnce();
  });

  it('should contact support when contact support is clicked', () => {
    // When
    click('vpn.interruptedView.contactSupport');
    // Then
    expect(props.onContactSupport).toHaveBeenCalledOnce();
  });
});
