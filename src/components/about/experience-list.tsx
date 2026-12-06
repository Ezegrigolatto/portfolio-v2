'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { AppIcon } from '@/components/os/app-icon';
import { cn } from '@/utils/twMerge';
import type { Experience } from '@/data/profile';
import type { Project } from '@/types';

type MiniProject = Pick<Project, 'slug' | 'title' | 'icon' | 'gradient'>;

/** Expandable experience timeline, styled as a HarmonyOS grouped list. */
export function ExperienceList({
  items,
  projects,
}: {
  items: Experience[];
  projects: Record<string, MiniProject>;
}) {
  const t = useTranslations('About');
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);

  return (
    <ol className="divide-y divide-border overflow-hidden rounded-[24px] bg-card shadow-[inset_0_0_0_0.5px_var(--border)] md:bg-muted md:shadow-none">
      {items.map((exp) => {
        const expanded = open === exp.id;
        const related = (exp.projects ?? []).map((s) => projects[s]).filter(Boolean);
        return (
          <li key={exp.id}>
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setOpen(expanded ? null : exp.id)}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-ink/[0.03]"
            >
              <span className="relative flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-gradient-to-br from-brand to-[#5b2bff] text-[15px] font-bold text-white">
                {exp.company.charAt(0)}
                {exp.current && (
                  <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-background bg-positive" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-[15px] font-semibold text-ink">{exp.company}</span>
                  {exp.current && (
                    <span className="shrink-0 rounded-full bg-positive/15 px-2 py-0.5 text-[10.5px] font-semibold text-positive">
                      {t('current')}
                    </span>
                  )}
                </span>
                <span className="block truncate text-[13px] text-ink-2">
                  {exp.roles[0].title} · {exp.roles[0].period}
                </span>
              </span>
              <ChevronDown
                className={cn('size-4 shrink-0 text-ink-3 transition-transform duration-300', expanded && 'rotate-180')}
                aria-hidden
              />
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: 'spring', bounce: 0, duration: 0.45 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-5 pl-[68px]">
                    {exp.roles.length > 1 && (
                      <ol className="mb-3 space-y-1 border-l-2 border-brand/40 pl-3">
                        {exp.roles.map((r) => (
                          <li key={r.title} className="text-[13px]">
                            <span className="font-semibold text-ink">{r.title}</span>
                            <span className="text-ink-3"> · {r.period}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                    <ul className="space-y-2">
                      {exp.bullets.map((b) => (
                        <li key={b} className="relative pl-4 text-[14px] leading-relaxed text-ink-2">
                          <span className="absolute left-0 top-[9px] size-1.5 rounded-full bg-brand/70" />
                          {b}
                        </li>
                      ))}
                    </ul>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {exp.tech.map((tech) => (
                        <li key={tech} className="rounded-full bg-background/70 px-2.5 py-1 text-[12px] font-medium text-ink-2">
                          {tech}
                        </li>
                      ))}
                    </ul>
                    {related.length > 0 && (
                      <>
                        <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-ink-3">
                          {t('relatedApps')}
                        </p>
                        <ul className="no-scrollbar mt-2 flex gap-3 overflow-x-auto pb-1">
                          {related.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`/projects/${p.slug}`}
                                transitionTypes={['app-open']}
                                className="group flex w-16 flex-col items-center gap-1"
                              >
                                <span className="transition-transform group-hover:-translate-y-0.5 group-active:scale-90">
                                  <AppIcon icon={p.icon} gradient={p.gradient} size="sm" className="size-12 rounded-[14px] [&_svg]:size-6" />
                                </span>
                                <span className="line-clamp-1 w-full text-center text-[11px] font-medium text-ink-2">
                                  {p.title}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
