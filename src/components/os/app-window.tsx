'use client';

import { ViewTransition, useEffect, useRef, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { cn } from '@/utils/twMerge';

const ENTER = { 'app-open': 'app-open', 'app-close': 'app-close', 'app-next': 'app-next', 'app-prev': 'app-prev', default: 'fade' };

/** Page-level transition: how a screen arrives/leaves depends on the navigation type. */
export function Screen({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter={ENTER} exit={ENTER} default="none">
      {children}
    </ViewTransition>
  );
}

interface AppWindowProps {
  title: string;
  backHref?: '/' | '/projects';
  backLabel?: string;
  /** Rendered next to the compact title once the large title scrolls away. */
  leading?: React.ReactNode;
  actions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  /**
   * The window fills the viewport and the page itself doesn't scroll: the content manages its own
   * scroll area (e.g. a fixed toolbar above a scrolling grid).
   */
  fill?: boolean;
}

/**
 * HarmonyOS app window. Phone: full-bleed. Tablet/desktop: floating, rounded glass window.
 * A compact title fades into the toolbar when the large title scrolls out of view.
 */
export function AppWindow({ title, backHref = '/', backLabel, leading, actions, children, className, fill }: AppWindowProps) {
  const t = useTranslations('Nav');
  const sentinel = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCompact(!e.isIntersecting), { rootMargin: '-56px 0px 0px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <main
      className={cn(
        'relative mx-auto w-full pt-9 md:max-w-[960px] md:px-6 md:pt-14',
        fill ? 'flex h-dvh flex-col md:pb-28' : 'min-h-dvh pb-32',
        className
      )}
    >
      <div className={cn('md:glass-strong md:rounded-[36px]', fill ? 'flex min-h-0 flex-1 flex-col' : 'md:pb-10')}>
        <div
          className={cn(
            'sticky top-9 z-30 flex h-14 items-center gap-2 px-3 transition-[background,box-shadow,border-radius] duration-300 md:top-10 md:rounded-t-[36px] md:px-5',
            compact && 'glass-strong md:rounded-[24px]'
          )}
        >
          <Link
            href={backHref}
            transitionTypes={['app-close']}
            className="press flex h-10 items-center gap-0.5 rounded-full pl-1.5 pr-3 text-[15px] font-medium text-brand hover:bg-brand-soft"
          >
            <ChevronLeft className="size-6" aria-hidden />
            {backLabel ?? t('back')}
          </Link>
          <div
            className={cn(
              'flex min-w-0 flex-1 items-center justify-center gap-2 transition-all duration-300',
              compact ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-1 opacity-0'
            )}
            aria-hidden={!compact}
          >
            {leading}
            <span className="truncate text-[15px] font-semibold text-ink">{title}</span>
          </div>
          <div className="flex min-w-[72px] justify-end gap-1">{actions}</div>
        </div>
        <div ref={sentinel} aria-hidden className="h-0" />
        <div className={cn('px-4 md:px-8', fill && 'flex min-h-0 flex-1 flex-col')}>{children}</div>
      </div>
    </main>
  );
}

/** HarmonyOS grouped list card. */
export function Group({
  title,
  children,
  className,
}: {
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn('mt-6', className)}>
      {title && <h2 className="mb-2 px-4 text-[13px] font-medium text-ink-3">{title}</h2>}
      <div className="divide-y divide-border overflow-hidden rounded-[24px] bg-card shadow-[inset_0_0_0_0.5px_var(--border)] md:bg-muted md:shadow-none">
        {children}
      </div>
    </section>
  );
}

/** One row of a grouped list, with hairline separators between rows. */
export function Row({
  label,
  value,
  icon,
  children,
}: {
  label: React.ReactNode;
  value?: React.ReactNode;
  icon?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[52px] items-center gap-3 px-4 py-2.5">
      {icon}
      <span className="flex-1 text-[15px] text-ink">{label}</span>
      {value && <span className="text-right text-[14px] text-ink-2">{value}</span>}
      {children}
    </div>
  );
}
