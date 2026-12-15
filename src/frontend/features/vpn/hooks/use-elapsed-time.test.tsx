// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react-hooks';
import { vi } from 'vitest';

import { useElapsedTime } from './use-elapsed-time';

describe('use-elapsed-time', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: 10_000 });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should tick every second', () => {
    // Given
    const { result } = renderHook(() => useElapsedTime(6_000));
    expect(result.current).toBe('00:00:04');
    // When
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    // Then
    expect(result.current).toBe('00:00:05');
  });

  it('should stop ticking when it unmounts', () => {
    // Given
    const { unmount } = renderHook(() => useElapsedTime(0));
    // When
    unmount();
    // Then
    expect(vi.getTimerCount()).toBe(0);
  });
});
