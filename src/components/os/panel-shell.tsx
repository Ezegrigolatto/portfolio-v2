'use client';

import { AnimatePresence, motion, useDragControls, useReducedMotion, type PanInfo } from 'motion/react';
import { useEffect, useRef } from 'react';
import { cn } from '@/utils/twMerge';

interface PanelShellProps {
  open: boolean;
  onClose: () => void;
  side: 'left' | 'right' | 'bottom';
  label: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Pull-down / pull-up system panel: dimmed, blurred scrim + a glass sheet that can be flicked away.
 * Enters and exits along the same edge it came from.
 */
export function PanelShell({ open, onClose, side, label, children, className }: PanelShellProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const controls = useDragControls();
  const fromBottom = side === 'bottom';
  const offscreen = fromBottom ? { y: '105%' } : { y: '-105%' };

  useEffect(() => {
    if (open) ref.current?.focus({ preventScroll: true });
  }, [open]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const dir = fromBottom ? 1 : -1;
    if (info.offset.y * dir > 90 || info.velocity.y * dir > 500) onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-[var(--scrim)] backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { ...offscreen, opacity: 0.6 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { ...offscreen, opacity: 0.6 }}
            transition={{ type: 'spring', bounce: 0.12, duration: 0.55 }}
            drag="y"
            dragControls={controls}
            dragListener={false}
            onPointerDown={(e) => {
              // form fields and nested swipeable cards keep their own gestures
              if ((e.target as HTMLElement).closest('input,textarea,select,[data-no-drag]')) return;
              controls.start(e);
            }}
            dragDirectionLock
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={fromBottom ? { top: 0.05, bottom: 0.7 } : { top: 0.7, bottom: 0.05 }}
            onDragEnd={onDragEnd}
            className={cn(
              'absolute outline-none',
              // top panels scroll as a whole; bottom sheets scroll their own body, so they must not
              // clip (an overflow box would cut the card's rounded shadow into a rectangle)
              !fromBottom && 'max-h-[calc(100dvh-16px)] overflow-y-auto overscroll-contain no-scrollbar',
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
