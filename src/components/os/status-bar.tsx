'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRef } from 'react';
import { Bell, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/utils/twMerge';
import { formatTime, useNow } from './clock';
import { useOS } from './os-provider';

function SignalIcon() {
  return (
    <svg viewBox="0 0 18 12" className="h-[11px] w-[17px]" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={i * 4.6} y={9 - i * 3} width="3" height={3 + i * 3} rx="1" fill="currentColor" />
      ))}
    </svg>
  );
}

function WifiIcon() {
  return (
    <svg viewBox="0 0 16 12" className="h-[11px] w-[15px]" aria-hidden fill="currentColor">
      <path d="M8 11.5a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8Z" />
      <path d="M3.9 7.1a5.8 5.8 0 0 1 8.2 0l-1.2 1.2a4.1 4.1 0 0 0-5.8 0L3.9 7.1Z" />
      <path d="M1.1 4.3a9.8 9.8 0 0 1 13.8 0l-1.2 1.2a8.1 8.1 0 0 0-11.4 0L1.1 4.3Z" />
    </svg>
  );
}

function BatteryIcon() {
  return (
    <span className="flex items-center gap-[2px]" aria-hidden>
      <span className="relative flex h-[11px] w-[22px] items-center rounded-[3.5px] border border-current/45 p-[1.5px]">
        <span className="h-full w-[82%] rounded-[2px] bg-current" />
      </span>
      <span className="tabular text-[11px] font-semibold">82</span>
    </span>
  );
}

/**
 * HarmonyOS status bar. Left half opens notifications, right half opens the control panel —
 * by tap or by pulling down on touch screens.
 */
export function StatusBar() {
  const t = useTranslations('Status');
  const locale = useLocale();
  const now = useNow();
  const { openPanel, panel } = useOS();
  const start = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!start.current || e.pointerType === 'mouse') return;
    if (e.clientY - start.current.y > 24) {
      openPanel(start.current.x < window.innerWidth / 2 ? 'notifications' : 'control');
      start.current = null;
    }
  };

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 h-9 select-none text-ink transition-opacity duration-300',
        panel && 'opacity-0'
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={() => (start.current = null)}
      style={{ touchAction: 'pan-x' }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/70 to-transparent backdrop-blur-[2px]"
      />
      <div className="relative mx-auto flex h-full max-w-[1400px] items-center justify-between px-4 sm:px-6">
        <button
          type="button"
          onClick={() => openPanel('notifications')}
          aria-label={t('notifications')}
          className="group flex h-full flex-1 items-center gap-2 text-left"
        >
          <span className="-ml-2.5 flex items-center gap-2 rounded-full px-2.5 py-1 transition-colors group-hover:bg-muted">
            <span className="tabular text-[13px] font-semibold tracking-tight">{formatTime(now, locale)}</span>
            <span className="hidden items-center gap-1 text-ink-2 sm:flex">
              <Bell className="size-3" aria-hidden />
              <span className="size-1.5 rounded-full bg-brand" />
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => openPanel('control')}
          aria-label={t('control')}
          className="group flex h-full flex-1 items-center justify-end gap-2"
        >
          <span className="-mr-2.5 flex items-center gap-2 rounded-full px-2.5 py-1 transition-colors group-hover:bg-muted">
            <SlidersHorizontal className="hidden size-3 text-ink-2 sm:block" aria-hidden />
            <span className="text-[11px] font-semibold uppercase">{locale}</span>
            <SignalIcon />
            <WifiIcon />
            <BatteryIcon />
          </span>
        </button>
      </div>
    </header>
  );
}
