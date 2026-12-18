import { formatElapsedTime } from './format-elapsed-time';

describe('format-elapsed-time', () => {
  it('should format the elapsed time as hours, minutes and seconds', () => {
    // When
    const elapsed = formatElapsedTime({ since: 0, now: (2 * 3600 + 5 * 60 + 9) * 1000 });
    // Then
    expect(elapsed).toBe('02:05:09');
  });

  it('should keep counting hours past a day', () => {
    // When
    const elapsed = formatElapsedTime({ since: 0, now: 100 * 3600 * 1000 });
    // Then
    expect(elapsed).toBe('100:00:00');
  });

  it('should not show a negative time when the clock is behind the connection time', () => {
    // When
    const elapsed = formatElapsedTime({ since: 5000, now: 1000 });
    // Then
    expect(elapsed).toBe('00:00:00');
  });
});
