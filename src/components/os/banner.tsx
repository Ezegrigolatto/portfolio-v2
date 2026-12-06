'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { ScanFace } from 'lucide-react';
import { useRouter } from '@/i18n/navigation';
import { useOS } from './os-provider';
import { signalNavigationStart } from './nav-progress';

const KEY = 'os:banner';

/** One-time heads-up notification that drops in from the top shortly after unlocking. */
export function Banner() {
  const t = useTranslations('Notifications');
  const router = useRouter();
  const { unlocked, panel } = useOS();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!unlocked) return;
    let seen = false;
    try {
      seen = !!sessionStorage.getItem(KEY);
      sessionStorage.setItem(KEY, '1');
    } catch {
      /* ignore */
    }
    if (seen) return;
    const enter = setTimeout(() => setShow(true), 1400);
    const leave = setTimeout(() => setShow(false), 7400);
    return () => {
      clearTimeout(enter);
      clearTimeout(leave);
    };
  }, [unlocked]);

  useEffect(() => {
    if (panel) setShow(false);
  }, [panel]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          className="fixed inset-x-0 top-2 z-[70] flex justify-center px-3"
          initial={{ y: -120, scale: 0.9, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          exit={{ y: -120, scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', bounce: 0.28, duration: 0.6 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0.8, bottom: 0.1 }}
          onDragEnd={(_, info) => (info.offset.y < -30 || info.velocity.y < -300) && setShow(false)}
        >
          <button
            type="button"
            onClick={() => {
              setShow(false);
              signalNavigationStart();
              router.push('/projects/real-vision', { transitionTypes: ['app-open'] });
            }}
            className="glass-strong press flex w-full max-w-md items-center gap-3 rounded-[26px] p-3 pr-4 text-left"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-gradient-to-br from-[#ff5f3d] to-[#ff2d87] text-white">
              <ScanFace className="size-5" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between text-[12px] text-ink-3">
                <span className="font-medium">{t('items.realvision.app')}</span>
                <span>{t('now')}</span>
              </span>
              <span className="block truncate text-[14px] font-semibold text-ink">{t('items.realvision.title')}</span>
              <span className="block truncate text-[12.5px] text-ink-2">{t('items.realvision.body')}</span>
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
