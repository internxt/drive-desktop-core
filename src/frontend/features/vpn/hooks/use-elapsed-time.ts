import { useEffect, useState } from 'react';

import { formatElapsedTime } from '../services/format-elapsed-time';

export function useElapsedTime(since: number) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  return formatElapsedTime({ since, now });
}
