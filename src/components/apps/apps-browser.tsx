'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { useDeferredValue, useMemo, useState } from 'react';
import { ChevronRight, LayoutGrid, List, Search, X } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { AppIcon } from '@/components/os/app-icon';
import { cn } from '@/utils/twMerge';
import type { Project, ProjectCategory } from '@/types';

export type BrowserProject = Pick<
  Project,
  'slug' | 'title' | 'description' | 'icon' | 'gradient' | 'category' | 'technologies' | 'status' | 'company' | 'year'
>;

const spring = { type: 'spring' as const, bounce: 0.2, duration: 0.5 };

export function AppsBrowser({ projects, categories }: { projects: BrowserProject[]; categories: ProjectCategory[] }) {
  const t = useTranslations('Apps');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ProjectCategory | 'all'>('all');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const deferred = useDeferredValue(query);

  const filtered = useMemo(() => {
    const q = deferred.trim().toLowerCase();
    return projects.filter(
      (p) =>
        (category === 'all' || p.category === category) &&
        (!q ||
          p.title.toLowerCase().includes(q) ||
          p.company.toLowerCase().includes(q) ||
          p.technologies.some((tech) => tech.toLowerCase().includes(q)))
    );
  }, [projects, deferred, category]);

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* toolbar stays put; only the app list below scrolls */}
      <div className="shrink-0 pb-1">
        <div className="glass flex h-12 items-center gap-2 rounded-full pl-4 pr-1.5">
          <Search className="size-[18px] shrink-0 text-ink-3" aria-hidden />
          <label htmlFor="app-search" className="sr-only">
            {t('search')}
          </label>
          <input
            id="app-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search')}
            className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-3 [&::-webkit-search-cancel-button]:hidden"
          />
          <AnimatePresence>
            {query && (
              <motion.button
                type="button"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                onClick={() => setQuery('')}
                aria-label="Clear"
                className="grid size-7 place-items-center rounded-full bg-muted text-ink-2"
              >
                <X className="size-3.5" aria-hidden />
              </motion.button>
            )}
          </AnimatePresence>
          <div className="flex rounded-full bg-muted p-0.5" role="radiogroup" aria-label="View">
            {(['grid', 'list'] as const).map((v) => (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={view === v}
                aria-label={t(v)}
                onClick={() => setView(v)}
                className="relative grid size-9 place-items-center rounded-full text-ink-2"
              >
                {view === v && (
                  <motion.span
                    layoutId="view-pill"
                    transition={spring}
                    className="absolute inset-0 rounded-full bg-background shadow-sm"
                  />
                )}
                {v === 'grid' ? (
                  <LayoutGrid className="relative size-4" aria-hidden />
                ) : (
                  <List className="relative size-4" aria-hidden />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 md:mx-0 md:px-0" role="tablist">
          {(['all', ...categories] as const).map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c)}
                className={cn(
                  'press relative h-9 shrink-0 rounded-full px-4 text-[13.5px] font-medium transition-colors',
                  active ? 'text-white' : 'bg-muted text-ink-2 hover:text-ink'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="cat-pill"
                    transition={spring}
                    className="absolute inset-0 rounded-full bg-brand"
                  />
                )}
                <span className="relative">{c === 'all' ? t('all') : t(`categories.${c}`)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="no-scrollbar -mx-4 min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-32 [mask-image:linear-gradient(to_bottom,transparent,black_14px)] md:-mx-8 md:px-8 md:pb-6">
        <AnimatePresence mode="wait" initial={false}>
          {filtered.length === 0 ? (
            <motion.p
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="py-20 text-center text-ink-3"
            >
              {t('empty', { query })}
            </motion.p>
          ) : view === 'grid' ? (
            <motion.ul
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-4 gap-y-6 pt-4 sm:grid-cols-5 md:grid-cols-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      transition: {
                        ...spring,
                        delay: Math.min(i * 0.025, 0.3),
                      },
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.5,
                      transition: { duration: 0.15 },
                    }}
                    className="flex justify-center"
                  >
                    <Link
                      href={`/projects/${p.slug}`}
                      transitionTypes={['app-open']}
                      className="group flex w-[78px] flex-col items-center gap-1.5 rounded-[20px] p-1 sm:w-[96px]"
                    >
                      <span className="relative transition-transform duration-200 group-hover:-translate-y-1 group-active:scale-90">
                        <AppIcon icon={p.icon} gradient={p.gradient} transitionName={`app-${p.slug}`} />
                      </span>
                      <span className="line-clamp-1 w-full text-center text-[12px] font-medium text-ink">
                        {p.title}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <motion.ul
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mt-4 divide-y divide-border overflow-hidden rounded-[24px] bg-card shadow-[inset_0_0_0_0.5px_var(--border)] md:bg-muted md:shadow-none"
            >
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  <motion.li
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, x: -12 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      transition: {
                        ...spring,
                        delay: Math.min(i * 0.02, 0.25),
                      },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  >
                    <Link
                      href={`/projects/${p.slug}`}
                      transitionTypes={['app-open']}
                      className="flex items-center gap-3.5 px-4 py-3 transition-colors hover:bg-ink/[0.03] active:bg-ink/[0.06]"
                    >
                      <AppIcon icon={p.icon} gradient={p.gradient} size="sm" transitionName={`app-${p.slug}`} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="truncate text-[15px] font-semibold text-ink">{p.title}</span>
                          {p.status === 'live' && (
                            <span className="shrink-0 rounded-full bg-positive/15 px-2 py-0.5 text-[10.5px] font-semibold text-positive">
                              {t('live')}
                            </span>
                          )}
                        </span>
                        <span className="line-clamp-1 text-[13px] text-ink-2">{p.description}</span>
                      </span>
                      <span className="hidden text-[12px] text-ink-3 sm:block">{p.year}</span>
                      <ChevronRight className="size-4 shrink-0 text-ink-3" aria-hidden />
                    </Link>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
