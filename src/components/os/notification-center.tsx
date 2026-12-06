'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import { BellOff, Briefcase, FileText, Store, Sparkles, X, ScanFace, type LucideIcon } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { LINKS } from '@/data/profile';
import { formatDate, formatTime, useNow } from './clock';
import { useOS } from './os-provider';
import { PanelShell } from './panel-shell';
import { signalNavigationStart } from './nav-progress';

type NotificationKey = 'promo' | 'realvision' | 'regitech' | 'cv' | 'open';

const NOTIFICATIONS: {
  key: NotificationKey;
  icon: LucideIcon;
  gradient: string;
  action: { type: 'route'; href: string } | { type: 'url'; href: string } | { type: 'contact' };
}[] = [
  {
    key: 'open',
    icon: Sparkles,
    gradient: 'linear-gradient(145deg,#38d26b,#0e9f4a)',
    action: { type: 'contact' },
  },
  {
    key: 'promo',
    icon: Briefcase,
    gradient: 'linear-gradient(145deg,#2f7bff,#5b2bff)',
    action: { type: 'route', href: '/projects/transport-ai-suite' },
  },
  {
    key: 'realvision',
    icon: ScanFace,
    gradient: 'linear-gradient(145deg,#ff5f3d,#ff2d87)',
    action: { type: 'route', href: '/projects/real-vision' },
  },
  {
    key: 'regitech',
    icon: Store,
    gradient: 'linear-gradient(145deg,#1f2937,#4b5563)',
    action: { type: 'route', href: '/projects/regitech' },
  },
  {
    key: 'cv',
    icon: FileText,
    gradient: 'linear-gradient(145deg,#f43f5e,#be123c)',
    action: { type: 'url', href: LINKS.cv },
  },
];

export function NotificationCenter() {
  const t = useTranslations('Notifications');
  const locale = useLocale();
  const router = useRouter();
  const now = useNow();
  const { panel, closePanel, openPanel } = useOS();
  const [dismissed, setDismissed] = useState<NotificationKey[]>([]);
  const visible = NOTIFICATIONS.filter((n) => !dismissed.includes(n.key));

  const activate = (n: (typeof NOTIFICATIONS)[number]) => {
    if (n.action.type === 'contact') return openPanel('contact');
    closePanel();
    if (n.action.type === 'url') window.open(n.action.href, '_blank', 'noopener,noreferrer');
    else {
      signalNavigationStart();
      router.push(n.action.href, { transitionTypes: ['app-open'] });
    }
  };

  return (
    <PanelShell open={panel === 'notifications'} onClose={closePanel} side="left" label={t('title')}>
      <div className="px-3 pb-1 pt-4 sm:px-2">
        <div className="px-3 pb-5 text-ink">
          <p className="font-display tabular text-[56px] font-extralight leading-none tracking-tight">
            {formatTime(now, locale)}
          </p>
          <p className="mt-2 text-sm font-medium first-letter:uppercase text-ink-2">{formatDate(now, locale)}</p>
        </div>

        <div className="mb-2 flex items-center justify-between px-3">
          <h2 className="text-[15px] font-semibold text-ink">{t('title')}</h2>
          {visible.length > 0 && (
            <button
              type="button"
              onClick={() => setDismissed(NOTIFICATIONS.map((n) => n.key))}
              className="glass press grid size-8 place-items-center rounded-full text-ink-2"
              aria-label={t('clear')}
              title={t('clear')}
            >
              <X className="size-4" aria-hidden />
            </button>
          )}
        </div>

        <ul className="flex flex-col gap-2">
          <AnimatePresence initial={true} mode="popLayout">
            {visible.map((n, i) => {
              const Icon = n.icon;
              return (
                <motion.li
                  key={n.key}
                  data-no-drag
                  layout
                  initial={{ opacity: 0, y: -16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1, transition: { delay: 0.08 + i * 0.05, type: 'spring', bounce: 0.2 } }}
                  exit={{ opacity: 0, x: 120, transition: { duration: 0.22 } }}
                  drag="x"
                  dragDirectionLock
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.6}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 100 || Math.abs(info.velocity.x) > 600)
                      setDismissed((d) => [...d, n.key]);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => activate(n)}
                    className="glass-strong press flex w-full items-start gap-3 rounded-[22px] p-3.5 text-left"
                  >
                    <span
                      className="grid size-9 shrink-0 place-items-center rounded-[11px] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]"
                      style={{ backgroundImage: n.gradient }}
                    >
                      <Icon className="size-[18px]" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 text-[12px] text-ink-3">
                        <span className="font-medium">{t(`items.${n.key}.app`)}</span>
                        <span>{t(`items.${n.key}.time`)}</span>
                      </span>
                      <span className="mt-0.5 block text-[14px] font-semibold leading-snug text-ink">
                        {t(`items.${n.key}.title`)}
                      </span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-ink-2">
                        {t(`items.${n.key}.body`)}
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>

        {visible.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-2 py-10 text-ink-3"
          >
            <BellOff className="size-7" aria-hidden />
            <p className="text-sm">{t('empty')}</p>
          </motion.div>
        )}
      </div>
    </PanelShell>
  );
}
