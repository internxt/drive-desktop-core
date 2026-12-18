// @vitest-environment jsdom
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';

import { LockedView } from './locked-view';

describe('locked-view', () => {
  const translate = vi.fn((path: string) => path);
  const onUpgradePlan = vi.fn();
  const onComparePlans = vi.fn();
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    act(() => {
      render(<LockedView translate={translate} onUpgradePlan={onUpgradePlan} onComparePlans={onComparePlans} />, container);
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

  it('should show the title, the description and the three features', () => {
    // Then
    expect(container.querySelector('h1')?.textContent).toBe('vpn.lockedView.title');
    expect(container.textContent).toContain('vpn.lockedView.description');
    for (const feature of ['hideIp', 'chooseCountry', 'noExtraApp']) {
      expect(container.textContent).toContain(`vpn.lockedView.features.${feature}.title`);
      expect(container.textContent).toContain(`vpn.lockedView.features.${feature}.description`);
    }
  });

  it('should open the upgrade flow when upgrade plan is clicked', () => {
    // When
    click('vpn.lockedView.upgradePlan');
    // Then
    expect(onUpgradePlan).toHaveBeenCalledTimes(1);
    expect(onComparePlans).not.toHaveBeenCalled();
  });

  it('should open the plans comparison when compare plans is clicked', () => {
    // When
    click('vpn.lockedView.comparePlans');
    // Then
    expect(onComparePlans).toHaveBeenCalledTimes(1);
    expect(onUpgradePlan).not.toHaveBeenCalled();
  });
});
