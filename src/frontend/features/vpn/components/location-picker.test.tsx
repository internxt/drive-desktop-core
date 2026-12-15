// @vitest-environment jsdom
import { render, unmountComponentAtNode } from 'react-dom';
import { act } from 'react-dom/test-utils';

import { LocationPicker } from './location-picker';

describe('location-picker', () => {
  const france = { zone: 'FR', countryCode: 'FR' };
  const germany = { zone: 'DE', countryCode: 'DE' };
  const onSelect = vi.fn();
  let container: HTMLDivElement;

  beforeEach(() => {
    container = document.createElement('div');
    act(() => {
      render(
        <LocationPicker title="Location" locations={[france, germany]} selectedLocation={france} language="en" onSelect={onSelect} />,
        container,
      );
    });
  });

  afterEach(() => {
    unmountComponentAtNode(container);
  });

  function getOption(name: string) {
    return Array.from(container.querySelectorAll('[role="radio"]')).find((option) => option.textContent?.includes(name))!;
  }

  it('should show every location with its flag and translated name', () => {
    // Then
    expect(getOption('France').querySelector('svg title')?.textContent).toBe('France');
    expect(getOption('Germany').querySelector('svg title')?.textContent).toBe('Germany');
  });

  it('should mark only the selected location', () => {
    // Then
    expect(getOption('France').getAttribute('aria-checked')).toBe('true');
    expect(getOption('Germany').getAttribute('aria-checked')).toBe('false');
  });

  it('should show a spinner instead of the check on the location being switched to', () => {
    // When
    act(() => {
      render(
        <LocationPicker
          title="Location"
          locations={[france, germany]}
          selectedLocation={germany}
          pendingLocation={germany}
          language="en"
          disabled
          onSelect={onSelect}
        />,
        container,
      );
    });
    // Then
    expect(getOption('Germany').getAttribute('aria-busy')).toBe('true');
    expect(getOption('Germany').querySelector('.animate-spin')).not.toBeNull();
    expect(getOption('France').getAttribute('aria-busy')).toBe('false');
  });

  it('should select a location when it is clicked', () => {
    // When
    act(() => {
      getOption('Germany').dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    // Then
    expect(onSelect).toHaveBeenCalledWith(germany);
  });
});
