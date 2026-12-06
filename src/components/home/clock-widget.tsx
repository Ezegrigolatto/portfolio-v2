'use client';

import { useLocale, useTranslations } from 'next-intl';
import { MapPin } from 'lucide-react';
import { formatTime, useNow } from '@/components/os/clock';
import { Widget, WidgetLabel } from './widget';

const TZ = 'America/Argentina/Buenos_Aires';

function partsIn(d: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false,
  }).formatToParts(d);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return { h: get('hour') % 24, m: get('minute'), s: get('second') };
}

/** Analog + digital clock widget for the developer's local time. */
export function ClockWidget({ className }: { className?: string }) {
  const t = useTranslations('Home');
  const locale = useLocale();
  const now = useNow('second');
  const { h, m, s } = now ? partsIn(now, TZ) : { h: 10, m: 9, s: 30 };
  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hourDeg = (h % 12) * 30 + m * 0.5;

  return (
    <Widget className={className}>
      <div className="flex h-full items-center gap-4">
        <svg viewBox="0 0 100 100" className="size-[88px] shrink-0 sm:size-[104px]" role="img" aria-label={formatTime(now, locale, TZ)}>
          <circle cx="50" cy="50" r="48" className="fill-background/70" />
          <circle cx="50" cy="50" r="48" className="fill-none stroke-border" strokeWidth="1" />
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={i}
              x1="50"
              y1="7"
              x2="50"
              y2={i % 3 === 0 ? 14 : 11}
              transform={`rotate(${i * 30} 50 50)`}
              className="stroke-ink"
              strokeOpacity={i % 3 === 0 ? 0.8 : 0.3}
              strokeWidth={i % 3 === 0 ? 2.2 : 1.4}
              strokeLinecap="round"
            />
          ))}
          <line x1="50" y1="50" x2="50" y2="28" transform={`rotate(${hourDeg} 50 50)`} className="stroke-ink" strokeWidth="4" strokeLinecap="round" />
          <line x1="50" y1="50" x2="50" y2="17" transform={`rotate(${minDeg} 50 50)`} className="stroke-ink" strokeWidth="2.6" strokeLinecap="round" />
          <g
            style={{ transform: `rotate(${secDeg}deg)`, transformOrigin: '50px 50px', transition: s === 0 ? 'none' : 'transform 300ms cubic-bezier(.4,2.2,.6,1)' }}
          >
            <line x1="50" y1="58" x2="50" y2="12" stroke="#ff5f3d" strokeWidth="1.2" strokeLinecap="round" />
          </g>
          <circle cx="50" cy="50" r="2.6" fill="#ff5f3d" />
        </svg>
        <div className="min-w-0">
          <WidgetLabel>{t('local')}</WidgetLabel>
          <p className="font-display tabular mt-1 text-[34px] font-light leading-none tracking-tight text-ink">
            {formatTime(now, locale, TZ)}
          </p>
          <p className="mt-1.5 flex items-center gap-1 text-[13px] text-ink-2">
            <MapPin className="size-3.5" aria-hidden />
            {t('basedIn')} · GMT-3
          </p>
        </div>
      </div>
    </Widget>
  );
}
