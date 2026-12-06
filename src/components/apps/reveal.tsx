'use client';

import { motion } from 'motion/react';

/** Content block that rises into place the first time it scrolls into view. */
export function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', bounce: 0.15, duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}
