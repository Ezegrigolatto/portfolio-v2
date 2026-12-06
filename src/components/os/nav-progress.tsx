'use client';

import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

const START_EVENT = 'os:navigate-start';
/** Below this, navigation feels instant and showing a bar would just flicker. */
const SHOW_DELAY_MS = 120;
const SAFETY_TIMEOUT_MS = 12_000;

/** Call before a programmatic router.push() so the progress bar shows for it too. */
export function signalNavigationStart() {
  window.dispatchEvent(new Event(START_EVENT));
}

function isInternalNavigation(e: MouseEvent) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  const a = (e.target as Element | null)?.closest('a');
  if (!a || !a.href || a.target === '_blank' || a.hasAttribute('download')) return false;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return false;
  return url.pathname !== location.pathname;
}

/**
 * HarmonyOS-style navigation progress: a thin glowing bar under the status bar that trickles
 * while the next screen loads and completes when the route commits.
 */
export function NavProgress() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const progress = useMotionValue(0);
  const width = useTransform(progress, (v) => `${v}%`);
  const loading = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const trickle = useRef<ReturnType<typeof animate> | null>(null);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    trickle.current?.stop();
  };

  const finish = useCallback(() => {
    if (!loading.current) return;
    loading.current = false;
    clear();
    if (progress.get() === 0) {
      setVisible(false);
      return;
    }
    animate(progress, 100, {
      duration: 0.25,
      ease: 'easeOut',
      onComplete: () => {
        setVisible(false);
        progress.set(0);
      },
    });
  }, [progress]);

  const start = useCallback(() => {
    if (loading.current) return;
    loading.current = true;
    clear();
    progress.set(0);
    timers.current.push(
      setTimeout(() => {
        if (!loading.current) return;
        setVisible(true);
        // fast at first, then slower and slower: never reaches 100 on its own
        trickle.current = animate(progress, 88, { duration: 8, ease: [0.1, 0.8, 0.2, 1] });
      }, SHOW_DELAY_MS),
      setTimeout(finish, SAFETY_TIMEOUT_MS)
    );
  }, [finish, progress]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => isInternalNavigation(e) && start();
    document.addEventListener('click', onClick, true);
    window.addEventListener(START_EVENT, start);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener(START_EVENT, start);
    };
  }, [start]);

  // the route committed
  useEffect(() => {
    finish();
  }, [pathname, finish]);

  useEffect(() => () => clear(), []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="progressbar"
          aria-label="Loading"
          className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[3px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.1 } }}
        >
          <motion.div
            className="relative h-full rounded-r-full bg-gradient-to-r from-[#00d1ff] via-brand to-[#b45cff]"
            style={{ width }}
          >
            <span className="absolute -right-1 top-1/2 h-3 w-24 -translate-y-1/2 rounded-full bg-brand/70 blur-md" />
            <span className="absolute inset-0 overflow-hidden rounded-r-full">
              <span className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent motion-safe:animate-[nav-sheen_1.1s_linear_infinite]" />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
