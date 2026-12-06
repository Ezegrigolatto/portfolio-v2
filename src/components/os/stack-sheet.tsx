'use client';

import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import {
  BrainCircuit,
  Braces,
  Cloud,
  Database,
  FlaskConical,
  LayoutTemplate,
  Blocks,
  Coffee,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  SiAmazondynamodb,
  SiAmazonwebservices,
  SiAnthropic,
  SiAuth0,
  SiContentful,
  SiCss,
  SiExpress,
  SiFirebase,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiPython,
  SiRailway,
  SiReact,
  SiRetool,
  SiSanity,
  SiSass,
  SiShadcnui,
  SiSupabase,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVercel,
  SiVitest,
} from '@icons-pack/react-simple-icons';
import { getProfile } from '@/data/profile';
import { useOS } from './os-provider';
import { PanelShell } from './panel-shell';

type IconType = React.ComponentType<{ className?: string }>;

/** Brand icon for a technology name, when one exists. */
const BRAND: Record<string, IconType> = {
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  Python: SiPython,
  Java: Coffee,
  HTML: SiHtml5,
  CSS: SiCss,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'React Native': SiReact,
  Tailwind: SiTailwindcss,
  Shadcn: SiShadcnui,
  'Material UI': SiMui,
  Sass: SiSass,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  GraphQL: SiGraphql,
  AWS: SiAmazonwebservices,
  Firebase: SiFirebase,
  Auth0: SiAuth0,
  Vercel: SiVercel,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  DynamoDB: SiAmazondynamodb,
  Supabase: SiSupabase,
  Railway: SiRailway,
  Jest: SiJest,
  Vitest: SiVitest,
  'React Testing Library': SiTestinglibrary,
  Sanity: SiSanity,
  Contentful: SiContentful,
  Retool: SiRetool,
  'OpenAI API': SiOpenai,
  Claude: SiAnthropic,
};

/** One icon + tint per area, in the order the CV lists them. */
const AREAS: { icon: LucideIcon; tint: string }[] = [
  { icon: BrainCircuit, tint: 'linear-gradient(145deg,#0a59f7,#5b2bff)' },
  { icon: Braces, tint: 'linear-gradient(145deg,#ffb300,#ff6b00)' },
  { icon: LayoutTemplate, tint: 'linear-gradient(145deg,#00a3ff,#0057ff)' },
  { icon: Cloud, tint: 'linear-gradient(145deg,#00b386,#00a3ff)' },
  { icon: Database, tint: 'linear-gradient(145deg,#6366f1,#4338ca)' },
  { icon: FlaskConical, tint: 'linear-gradient(145deg,#38d26b,#0e9f4a)' },
  { icon: Blocks, tint: 'linear-gradient(145deg,#ff5f3d,#ff2d87)' },
];

/** Full tech stack, grouped by area, opened from the "Daily stack" widget. */
export function StackSheet() {
  const t = useTranslations('Stack');
  const locale = useLocale();
  const { panel, closePanel } = useOS();
  const { skills } = getProfile(locale);
  const total = skills.reduce((n, s) => n + s.items.length, 0);

  return (
    <PanelShell open={panel === 'stack'} onClose={closePanel} side="bottom" label={t('title')} className="sm:w-[640px]">
      <div className="glass-strong rounded-t-[32px] pt-5 sm:rounded-[32px]">
        <div className="flex items-start justify-between gap-4 px-5 pb-3 pt-3">
          <div>
            <h2 className="text-xl font-semibold text-ink">{t('title')}</h2>
            <p className="mt-1 text-sm text-ink-2">
              {t('subtitle')} · {t('items', { count: total })}
            </p>
          </div>
          <button
            type="button"
            onClick={closePanel}
            aria-label={t('close')}
            className="press grid size-9 shrink-0 place-items-center rounded-full bg-muted text-ink-2"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <div
          data-no-drag
          style={{ touchAction: 'pan-y' }}
          className="no-scrollbar max-h-[70dvh] overflow-y-auto overscroll-contain px-3 pb-5 sm:max-h-[64dvh]"
        >
          <ul className="flex flex-col gap-2.5">
            {skills.map((area, i) => {
              const meta = AREAS[i % AREAS.length];
              const AreaIcon = meta.icon;
              return (
                <motion.li
                  key={area.group}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.5, delay: 0.06 + i * 0.04 }}
                  className="rounded-[22px] bg-muted p-3.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="grid size-8 shrink-0 place-items-center rounded-[10px] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]"
                      style={{ backgroundImage: meta.tint }}
                    >
                      <AreaIcon className="size-4" aria-hidden />
                    </span>
                    <h3 className="flex-1 text-[15px] font-semibold text-ink">{area.group}</h3>
                    <span className="tabular text-[12px] font-medium text-ink-3">{area.items.length}</span>
                  </div>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {area.items.map((item) => {
                      const Brand = BRAND[item];
                      return (
                        <li
                          key={item}
                          className="flex items-center gap-1.5 rounded-full bg-background/70 px-3 py-1.5 text-[13px] font-medium text-ink-2"
                        >
                          {Brand && <Brand className="size-3.5" aria-hidden />}
                          {item}
                        </li>
                      );
                    })}
                  </ul>
                </motion.li>
              );
            })}
          </ul>
        </div>
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </PanelShell>
  );
}
