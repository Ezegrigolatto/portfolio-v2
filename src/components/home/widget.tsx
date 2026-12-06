'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { cn } from '@/utils/twMerge';

export const widgetVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.94, filter: 'blur(8px)' },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { type: 'spring' as const, bounce: 0.22, duration: 0.8 },
  },
};

/**
 * HarmonyOS service-card. Glass tile with a cursor spotlight and a gentle 3D tilt (pointer devices only).
 */
export function Widget({
  children,
  className,
  as = 'div',
  spotlight = true,
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article';
  spotlight?: boolean;
}) {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [3, -3]), { stiffness: 220, damping: 22 });
  const ry = useSpring(useTransform(mx, [0, 1], [-3, 3]), { stiffness: 220, damping: 22 });
  const bg = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(420px circle at ${x * 100}% ${y * 100}%, rgb(255 255 255 / 0.12), transparent 60%)`
  );
  const Comp = motion[as];

  return (
    <Comp
      variants={widgetVariants}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
      }}
      onPointerLeave={() => {
        mx.set(0.5);
        my.set(0.5);
      }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className={cn('tile group/widget relative overflow-hidden p-4 sm:p-5', className)}
    >
      {spotlight && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/widget:opacity-100"
          style={{ background: bg }}
        />
      )}
      {children}
    </Comp>
  );
}

export function WidgetLabel({ icon, children, className }: { icon?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-3', className)}>
      {icon}
      {children}
    </p>
  );
}
