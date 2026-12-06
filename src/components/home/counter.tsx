'use client';

import { animate, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

/** Number that counts up the first time it scrolls into view. */
export function Counter({
  to,
  prefix = '',
  suffix = '',
  format,
  delay = 0,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  format?: (n: number) => string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) return setValue(to);
    const controls = animate(0, to, {
      duration: 1.6,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, reduce, to, delay]);

  const shown = format ? format(value) : Math.round(value).toString();
  return (
    <span ref={ref} className="tabular">
      {prefix}
      {shown}
      {suffix}
    </span>
  );
}
