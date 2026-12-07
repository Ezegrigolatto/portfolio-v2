'use client';

import { motion, useDragControls } from 'motion/react';
import { useTranslations } from 'next-intl';
import { createContext, use, useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/twMerge';

const STORAGE_KEY = 'home:widget-order';

/** The grab handle a widget renders in its top-left corner when it lives in a reorderable grid. */
const GrabContext = createContext<React.ReactNode>(null);
export const useGrabHandle = () => use(GrabContext);

function GripDots() {
  return (
    <svg viewBox="0 0 10 16" className="h-4 w-2.5" aria-hidden>
      {[0, 1].flatMap((c) =>
        [0, 1, 2].map((r) => <circle key={`${c}${r}`} cx={2 + c * 6} cy={2.5 + r * 5.5} r="1.6" fill="currentColor" />)
      )}
    </svg>
  );
}

type Item = { id: string; node: React.ReactNode };

function readOrder(ids: string[]) {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null');
    if (Array.isArray(saved) && saved.length === ids.length && ids.every((id) => saved.includes(id))) return saved as string[];
  } catch {
    /* storage unavailable or corrupt: keep the default order */
  }
  return null;
}

function Cell({
  item,
  index,
  total,
  onDragOver,
  onDrop,
  onMove,
  registerRef,
  show,
}: {
  item: Item;
  show: boolean;
  index: number;
  total: number;
  onDragOver: (id: string, x: number, y: number) => void;
  onDrop: () => void;
  onMove: (id: string, delta: -1 | 1) => void;
  registerRef: (id: string, el: HTMLDivElement | null) => void;
}) {
  const t = useTranslations('Home');
  const controls = useDragControls();
  const [dragging, setDragging] = useState(false);

  const handle = (
    <button
      type="button"
      aria-label={t('reorder')}
      title={t('reorder')}
      onPointerDown={(e) => {
        e.preventDefault();
        controls.start(e);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          onMove(item.id, -1);
        }
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          onMove(item.id, 1);
        }
      }}
      className={cn(
        'absolute left-2.5 top-2.5 z-10 grid h-7 w-6 touch-none place-items-center rounded-lg text-ink-3 transition-colors',
        'cursor-grab hover:bg-muted hover:text-ink-2 active:cursor-grabbing',
        dragging && 'bg-muted text-ink-2'
      )}
    >
      <GripDots />
    </button>
  );

  return (
    <motion.div
      ref={(el) => registerRef(item.id, el)}
      layout
      // Each cell drives its card's entrance itself: a restored order moves cells before the entrance
      // runs, and moved children would otherwise miss the variants propagated from the parent.
      initial="hidden"
      animate={show ? 'show' : 'hidden'}
      variants={{ hidden: {}, show: { transition: { delayChildren: 0.45 + index * 0.06 } } }}
      transition={{ layout: { type: 'spring', bounce: 0.2, duration: 0.45 } }}
      drag
      dragControls={controls}
      dragListener={false}
      dragSnapToOrigin
      dragElastic={1}
      dragMomentum={false}
      onDragStart={() => setDragging(true)}
      onDrag={(e) => {
        const p = e as PointerEvent;
        onDragOver(item.id, p.clientX, p.clientY);
      }}
      onDragEnd={() => {
        setDragging(false);
        onDrop();
      }}
      whileDrag={{ scale: 1.03, zIndex: 30 }}
      className={cn(
        'relative',
        // three cards in a two-column tablet grid: the last one spans the full row
        total === 3 && index === 2 && 'md:col-span-2 lg:col-span-1',
        dragging && 'drop-shadow-2xl'
      )}
    >
      <GrabContext value={handle}>{item.node}</GrabContext>
    </motion.div>
  );
}

/**
 * Grid of widgets the visitor can rearrange by dragging each card's grab handle (or with the arrow keys
 * on a focused handle). Cards swap as the pointer crosses them; the order is remembered per browser.
 */
export function ReorderableWidgets({
  items,
  className,
  show = true,
}: {
  items: Item[];
  className?: string;
  /** play the cards' entrance (e.g. once the lock screen is gone) */
  show?: boolean;
}) {
  const ids = items.map((i) => i.id);
  const [order, setOrder] = useState(ids);
  const refs = useRef(new Map<string, HTMLDivElement>());
  const orderRef = useRef(order);
  orderRef.current = order;

  useEffect(() => {
    const saved = readOrder(ids);
    if (saved) setOrder(saved);
    // only on mount: the set of widgets is static
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = useCallback(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orderRef.current));
    } catch {
      /* not persisted: fine */
    }
  }, []);

  const moveTo = useCallback((id: string, to: number) => {
    setOrder((prev) => {
      const from = prev.indexOf(id);
      if (from === -1 || from === to || to < 0 || to >= prev.length) return prev;
      const next = [...prev];
      next.splice(from, 1);
      next.splice(to, 0, id);
      return next;
    });
  }, []);

  const onDragOver = useCallback(
    (id: string, x: number, y: number) => {
      for (const [otherId, el] of refs.current) {
        if (otherId === id) continue;
        const r = el.getBoundingClientRect();
        if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
          moveTo(id, orderRef.current.indexOf(otherId));
          return;
        }
      }
    },
    [moveTo]
  );

  const onMove = useCallback(
    (id: string, delta: -1 | 1) => {
      moveTo(id, orderRef.current.indexOf(id) + delta);
      requestAnimationFrame(save);
    },
    [moveTo, save]
  );

  const registerRef = useCallback((id: string, el: HTMLDivElement | null) => {
    if (el) refs.current.set(id, el);
    else refs.current.delete(id);
  }, []);

  const byId = new Map(items.map((i) => [i.id, i]));

  return (
    <div className={className}>
      {order.map((id, index) => {
        const item = byId.get(id);
        if (!item) return null;
        return (
          <Cell
            key={id}
            item={item}
            index={index}
            total={order.length}
            onDragOver={onDragOver}
            onDrop={save}
            onMove={onMove}
            registerRef={registerRef}
            show={show}
          />
        );
      })}
    </div>
  );
}
