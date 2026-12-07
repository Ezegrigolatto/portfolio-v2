'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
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
  /** -1 / 1 when flicked away sideways (it leaves in that direction), 0 for the normal exit up. */
  const [exitDir, setExitDir] = useState(0);
  const dragged = useRef(false);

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
    <AnimatePresence custom={exitDir}>
      {show && (
        <motion.div
          role="status"
          className="fixed inset-x-0 top-2 z-[70] flex justify-center px-3"
          custom={exitDir}
          variants={{
            hidden: { y: -120, scale: 0.9, opacity: 0 },
            shown: { y: 0, x: 0, scale: 1, opacity: 1 },
            // a sideways flick carries it off in the same direction, like a heads-up notification
            gone: (dir: number) =>
              dir
                ? { x: dir * (typeof window === 'undefined' ? 600 : window.innerWidth), opacity: 0, transition: { duration: 0.28 } }
                : { y: -120, scale: 0.9, opacity: 0 },
          }}
          initial="hidden"
          animate="shown"
          exit="gone"
          transition={{ type: 'spring', bounce: 0.28, duration: 0.6 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.9}
          onDragStart={() => (dragged.current = true)}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) {
              setExitDir(Math.sign(info.offset.x || info.velocity.x));
              // let the new exit direction reach AnimatePresence before unmounting
              requestAnimationFrame(() => setShow(false));
            }
          }}
          onPointerDown={() => (dragged.current = false)}
        >
          <button
            type="button"
            onClick={() => {
              if (dragged.current) return;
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
