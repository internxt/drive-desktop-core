import { createHealthMonitor } from './create-health-monitor';

describe('create-health-monitor', () => {
  const check = vi.fn();

  beforeEach(() => {
    vi.useFakeTimers();
    check.mockResolvedValue(undefined);
  });

  afterEach(() => vi.useRealTimers());

  it('checks on every interval until stopped', async () => {
    // Given
    const monitor = createHealthMonitor({ intervalMs: 1000 });
    monitor.start(check);
    // When
    await vi.advanceTimersByTimeAsync(2000);
    monitor.stop();
    await vi.advanceTimersByTimeAsync(2000);
    // Then
    expect(check).toHaveBeenCalledTimes(2);
  });

  it('runs one check at a time when asked many times at once', () => {
    // Given
    check.mockReturnValue(new Promise(() => undefined));
    const monitor = createHealthMonitor({ intervalMs: 1000 });
    monitor.start(check);
    // When
    void monitor.checkNow();
    void monitor.checkNow();
    // Then
    expect(check).toHaveBeenCalledOnce();
  });

  it('does not check when it was never started or was stopped', async () => {
    // Given
    const monitor = createHealthMonitor({ intervalMs: 1000 });
    await monitor.checkNow();
    monitor.start(check);
    monitor.stop();
    // When
    await monitor.checkNow();
    // Then
    expect(check).not.toHaveBeenCalled();
  });
});
