'use client';

import { useEffect, useState } from 'react';

/** Current time, ticking on the minute (or second). null until mounted to avoid hydration mismatch. */
export function useNow(interval: 'minute' | 'second' = 'minute') {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const step = interval === 'second' ? 1000 : 60_000;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const d = new Date();
      setNow(d);
      const delay = interval === 'second' ? step - d.getMilliseconds() : step - (d.getSeconds() * 1000 + d.getMilliseconds());
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, step - (Date.now() % step));
    return () => clearTimeout(timer);
  }, [interval]);

  return now;
}

export function formatTime(d: Date | null, locale: string, timeZone?: string) {
  if (!d) return '--:--';
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone,
  }).format(d);
}

export function formatDate(d: Date | null, locale: string) {
  if (!d) return ' ';
  return new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(d);
}
