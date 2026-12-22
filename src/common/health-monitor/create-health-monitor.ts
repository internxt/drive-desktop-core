/**
 * Runs the check given to `start` every `intervalMs`, and on demand with `checkNow`, until `stop`. Outside that window
 * there is no check to run, so `checkNow` does nothing. Never runs two checks at once, so a burst of `checkNow` calls
 * (e.g. many failures together) results in a single check.
 */
export function createHealthMonitor({ intervalMs }: { intervalMs: number }): {
  start: (check: () => Promise<void>) => void;
  stop: () => void;
  checkNow: () => Promise<void>;
} {
  let timer: ReturnType<typeof setInterval> | undefined;
  let activeCheck: (() => Promise<void>) | undefined;
  let checking = false;

  async function checkNow(): Promise<void> {
    if (!activeCheck || checking) {
      return;
    }
    checking = true;
    await activeCheck();
    checking = false;
  }

  function stop(): void {
    clearInterval(timer);
    activeCheck = undefined;
  }

  function start(check: () => Promise<void>): void {
    stop();
    activeCheck = check;
    timer = setInterval(() => void checkNow(), intervalMs);
  }

  return { start, stop, checkNow };
}
