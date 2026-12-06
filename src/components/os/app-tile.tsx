'use client';

import { motion } from 'motion/react';
import { Link } from '@/i18n/navigation';
import type { Project } from '@/types';
import { AppIcon } from './app-icon';

export const tileVariants = {
  hidden: { opacity: 0, scale: 0.6, y: 12 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: 'spring' as const, bounce: 0.35, duration: 0.6 } },
};

/** Home-screen app: squircle icon + label. Opening it morphs the icon into the app's header. */
export function AppTile({
  project,
  badge,
}: {
  project: Pick<Project, 'slug' | 'title' | 'icon' | 'gradient' | 'status'>;
  badge?: boolean;
}) {
  return (
    <motion.li variants={tileVariants} className="flex justify-center">
      <Link
        href={`/projects/${project.slug}`}
        transitionTypes={['app-open']}
        className="group flex w-[76px] flex-col items-center gap-1.5 rounded-[20px] p-1 outline-offset-4 sm:w-[88px]"
      >
        <span className="relative transition-transform duration-200 ease-[var(--ease-os)] group-hover:-translate-y-1 group-active:scale-90">
          <AppIcon icon={project.icon} gradient={project.gradient} transitionName={`app-${project.slug}`} />
          {badge && project.status === 'live' && (
            <span className="absolute -right-1 -top-1 size-3.5 rounded-full border-2 border-background bg-[#ff3b30]" />
          )}
        </span>
        <span className="line-clamp-1 w-full text-center text-[12px] font-medium text-ink [text-shadow:0_1px_2px_rgb(0_0_0/0.08)]">
          {project.title}
        </span>
      </Link>
    </motion.li>
  );
}
