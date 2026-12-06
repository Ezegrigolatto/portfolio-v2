'use client';

import { motion } from 'motion/react';

/** HarmonyOS-style centered system dialog card (used for error / not-found states). */
export function SystemDialog({
  icon,
  title,
  body,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <main className="grid min-h-dvh place-items-center px-6 pb-28 pt-12">
      <motion.div
        role="alertdialog"
        aria-labelledby="sys-title"
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', bounce: 0.25, duration: 0.6 }}
        className="glass-strong w-full max-w-sm rounded-[32px] p-6 text-center"
      >
        <div className="mx-auto grid size-16 place-items-center rounded-[20px] bg-muted text-ink-2">{icon}</div>
        <h1 id="sys-title" className="mt-4 text-xl font-semibold text-ink">
          {title}
        </h1>
        <p className="mt-1.5 text-[14.5px] text-ink-2">{body}</p>
        <div className="mt-6 flex gap-2">{children}</div>
      </motion.div>
    </main>
  );
}
