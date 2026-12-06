'use client';

import {
  AnimatePresence,
  animate,
  motion,
  useDragControls,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/twMerge';

interface PanelShellProps {
  open: boolean;
  onClose: () => void;
  side: 'left' | 'right' | 'bottom';
  label: string;
  children: React.ReactNode;
  className?: string;
}

/** Past this upward distance or speed, releasing a top panel dismisses it. */
const CLOSE_DISTANCE = 70;
const CLOSE_VELOCITY = 450;
/** Movement needed before deciding whether a gesture is a vertical swipe. */
const LOCK_THRESHOLD = 8;

/** The further past the bound, the less the panel follows (soft edge). */
function rubberband(offset: number, dimension = 600, constant = 0.55) {
  return (offset * dimension * constant) / (dimension + constant * Math.abs(offset));
}

type Gesture = {
  id: number;
  x: number;
  y: number;
  lock: 'x' | 'y' | null;
  samples: { y: number; t: number }[];
  /** started inside a scrollable panel that isn't scrolled to the end: let it scroll instead */
  scrolling: boolean;
};

/**
 * Pull-down / pull-up system panel: dimmed, blurred scrim + a glass sheet.
 * Enters and exits along the same edge it came from. Top panels (notifications, control panel)
 * follow the finger 1:1 when swiped up from anywhere — cards, buttons or the scrim — and close on release
 * past a distance/velocity threshold; bottom sheets are flicked down from their header.
 */
export function PanelShell({ open, onClose, side, label, children, className }: PanelShellProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const controls = useDragControls();
  const fromBottom = side === 'bottom';
  const offscreen = fromBottom ? { y: '105%' } : { y: '-105%' };

  const y = useMotionValue(0);
  // y is a number while dragging but '-105%' during the exit animation: treat that as fully gone
  const scrimFollow = useTransform(y, (v: number | string) =>
    typeof v === 'number' ? Math.min(1, Math.max(0, 1 + v / 360)) : 0
  );
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    if (!open) return;
    y.set(0);
    ref.current?.focus({ preventScroll: true });
    const el = ref.current;
    if (!fromBottom && el) {
      const check = () => setScrollable(el.scrollHeight > el.clientHeight + 1);
      check();
      const ro = new ResizeObserver(check);
      ro.observe(el);
      return () => ro.disconnect();
    }
  }, [open, fromBottom, y]);

  // ── bottom sheets: motion drag from the header ──
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 90 || info.velocity.y > 500) onClose();
  };

  // ── top panels: swipe up from anywhere ──
  const onPointerDown = (e: React.PointerEvent) => {
    if (fromBottom || !e.isPrimary) return;
    if ((e.target as HTMLElement).closest('input,textarea,select')) return;
    const panel = ref.current;
    const insidePanel = !!panel?.contains(e.target as Node);
    const atEnd = !panel || panel.scrollTop + panel.clientHeight >= panel.scrollHeight - 1;
    gesture.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      lock: null,
      samples: [{ y: e.clientY, t: e.timeStamp }],
      scrolling: insidePanel && scrollable && !atEnd,
    };
    suppressClick.current = false;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (!g.lock) {
      if (Math.abs(dx) < LOCK_THRESHOLD && Math.abs(dy) < LOCK_THRESHOLD) return;
      // horizontal swipes belong to the cards (dismissing a notification)
      g.lock = Math.abs(dy) > Math.abs(dx) && !g.scrolling ? 'y' : 'x';
      if (g.lock === 'y') {
        try {
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        } catch {
          /* pointer already released: the gesture still works without capture */
        }
      }
    }
    if (g.lock !== 'y') return;
    g.samples.push({ y: e.clientY, t: e.timeStamp });
    if (g.samples.length > 6) g.samples.shift();
    // up follows the finger 1:1; pulling down past the open position resists
    y.set(dy < 0 ? dy : rubberband(dy));
  };

  const endGesture = (e: React.PointerEvent, cancelled = false) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    // any real swipe (closing the panel or dismissing a card sideways) must not count as a tap
    if (g.lock) suppressClick.current = true;
    if (g.lock !== 'y') return;
    const first = g.samples[0];
    const last = g.samples[g.samples.length - 1];
    const dt = Math.max(1, last.t - first.t);
    const velocity = ((last.y - first.y) / dt) * 1000;
    const dy = y.get();
    if (!cancelled && (dy < -CLOSE_DISTANCE || velocity < -CLOSE_VELOCITY)) {
      onClose();
    } else {
      animate(y, 0, { type: 'spring', bounce: 0.25, duration: 0.45, velocity });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className={cn('fixed inset-0 z-[60]', !fromBottom && (scrollable ? 'touch-pan-y' : 'touch-none'))}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(e) => endGesture(e)}
          onPointerCancel={(e) => endGesture(e, true)}
          onClickCapture={(e) => {
            // the release of a swipe must not also activate the card or button under the finger
            if (suppressClick.current) {
              e.preventDefault();
              e.stopPropagation();
              suppressClick.current = false;
            }
          }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden
          >
            <motion.div
              className="absolute inset-0 bg-[var(--scrim)] backdrop-blur-xl"
              style={fromBottom ? undefined : { opacity: scrimFollow }}
            />
          </motion.div>
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            style={fromBottom ? undefined : { y }}
            initial={reduce ? { opacity: 0 } : { ...offscreen, opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { ...offscreen, opacity: 0.6 }}
            transition={{ type: 'spring', bounce: 0.12, duration: 0.55 }}
            {...(fromBottom && {
              drag: 'y' as const,
              dragControls: controls,
              dragListener: false,
              onPointerDown: (e: React.PointerEvent) => {
                // form fields and the scrollable body keep their own gestures
                if ((e.target as HTMLElement).closest('input,textarea,select,[data-no-drag]')) return;
                controls.start(e);
              },
              dragDirectionLock: true,
              dragConstraints: { top: 0, bottom: 0 },
              dragElastic: { top: 0.05, bottom: 0.7 },
              onDragEnd,
            })}
            className={cn(
              'absolute outline-none',
              // top panels scroll as a whole; bottom sheets scroll their own body, so they must not
              // clip (an overflow box would cut the card's rounded shadow into a rectangle)
              !fromBottom && 'max-h-[calc(100dvh-16px)] overflow-y-auto overscroll-contain no-scrollbar',
              // without this the browser claims vertical pans (cards allow pan-y) and cancels the swipe
              !fromBottom && !scrollable && 'touch-none',
              side === 'left' && 'inset-x-2 top-2 sm:inset-x-auto sm:left-4 sm:top-4 sm:w-[420px]',
              side === 'right' && 'inset-x-2 top-2 sm:inset-x-auto sm:right-4 sm:top-4 sm:w-[400px]',
              side === 'bottom' &&
                'inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-6 sm:left-1/2 sm:w-[520px] sm:-translate-x-1/2',
              className
            )}
          >
            {children}
            <div
              aria-hidden
              className={cn(
                'mx-auto h-1 w-10 rounded-full bg-ink/25',
                fromBottom ? 'absolute left-1/2 top-2 -translate-x-1/2' : 'mt-3 mb-1'
              )}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
