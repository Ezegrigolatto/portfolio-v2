'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { ArrowUpRight, ChevronRight, Layers, Mail, Target, Zap } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { useOS } from '@/components/os/os-provider';
import { AppIcon } from '@/components/os/app-icon';
import { AppTile, tileVariants } from '@/components/os/app-tile';
import type { Project } from '@/types';
import { ClockWidget } from './clock-widget';
import { ReorderableWidgets } from './reorderable-widgets';
import { Counter } from './counter';
import { StackMarquee } from './stack-widget';
import { Widget, WidgetLabel } from './widget';

type HomeProject = Pick<Project, 'slug' | 'title' | 'icon' | 'gradient' | 'status'>;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

function ProfileWidget() {
  const t = useTranslations('Home');
  const { openPanel } = useOS();
  return (
    <Widget className="col-span-4 flex flex-col justify-between gap-6 p-5 sm:p-7 md:col-span-8 lg:col-span-7 lg:row-span-2">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-brand/30 blur-3xl"
      />
      <div className="relative flex items-center gap-4">
        <span className="relative">
          <span className="block rounded-full bg-[conic-gradient(from_180deg,#0a59f7,#ff2d87,#ffb300,#00d1ff,#0a59f7)] p-[2.5px]">
            <Image
              src="/images/avatar/my-avatar.png"
              priority
              alt="Ezequiel Grigolatto"
              width={72}
              height={72}
              className="size-16 rounded-full border-[3px] border-background object-cover sm:size-[72px]"
            />
          </span>
          <span className="absolute bottom-1 right-0.5 grid size-3.5 place-items-center rounded-full border-2 border-background bg-positive">
            {/* transform/opacity ping instead of an animated box-shadow, so it stays on the compositor */}
            <span className="absolute inset-0 rounded-full bg-positive motion-safe:animate-ping" aria-hidden />
          </span>
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-medium text-ink-2">{t('greeting')} 👋</p>
          <p className="truncate text-[13px] text-ink-3">{t('role')}</p>
        </div>
      </div>

      <h1 className="font-display relative max-w-[22ch] text-balance text-[30px] font-medium leading-[1.05] tracking-[-0.025em] text-ink sm:text-[40px] lg:text-[46px]">
        {t('headline')}
      </h1>

      <div className="relative flex flex-wrap items-center gap-2.5">
        <Link
          href="/projects"
          transitionTypes={['app-open']}
          className="press sheen inline-flex h-11 items-center gap-2 rounded-full bg-brand px-5 text-[15px] font-semibold text-white shadow-[0_10px_26px_-12px_var(--brand)]"
        >
          {t('ctaApps')}
          <ArrowUpRight className="size-4" aria-hidden />
        </Link>
        <button
          type="button"
          onClick={() => openPanel('contact')}
          className="press inline-flex h-11 items-center gap-2 rounded-full bg-muted px-5 text-[15px] font-semibold text-ink hover:bg-ink/10"
        >
          <Mail className="size-4" aria-hidden />
          {t('ctaContact')}
        </button>
        <span className="ml-auto hidden items-center gap-2 rounded-full bg-positive/12 px-3 py-1.5 text-[12.5px] font-medium text-positive sm:inline-flex">
          <span className="size-1.5 rounded-full bg-positive" />
          {t('available')}
        </span>
      </div>
    </Widget>
  );
}

function NowWidget() {
  const t = useTranslations('Home');
  return (
    <Widget className="col-span-4 md:col-span-8 lg:col-span-5">
      <Link
        href="/projects/transport-ai-suite"
        transitionTypes={['app-open']}
        className="relative flex h-full items-center gap-4"
      >
        <AppIcon icon="truck" gradient={['#0a59f7', '#5b2bff']} size="lg" />
        <div className="min-w-0 flex-1">
          <WidgetLabel icon={<span className="size-1.5 rounded-full bg-[#ff3b30] motion-safe:animate-pulse" />}>
            {t('now')}
          </WidgetLabel>
          <p className="mt-1 text-[18px] font-semibold leading-tight text-ink">{t('nowTitle')}</p>
          <p className="mt-1 line-clamp-3 text-[13px] leading-snug text-ink-2">{t('nowBody')}</p>
        </div>
        <ArrowUpRight className="size-5 shrink-0 text-ink-3 transition-transform group-hover/widget:-translate-y-0.5 group-hover/widget:translate-x-0.5" aria-hidden />
      </Link>
    </Widget>
  );
}

function MetricsWidget() {
  const t = useTranslations('Home');
  const metrics = [
    { value: <Counter to={5} />, label: t('years'), tint: 'from-[#0a59f7] to-[#00d1ff]' },
    { value: <Counter to={5} suffix="x" delay={0.1} />, label: t('faster'), tint: 'from-[#ff5f3d] to-[#ff2d87]' },
    { value: <Counter to={10} prefix="+" delay={0.2} />, label: t('team'), tint: 'from-[#8b5cf6] to-[#ec4899]' },
    {
      value: <Counter to={15} prefix="+" delay={0.3} />,
      label: t('shipped'),
      tint: 'from-[#00b386] to-[#00d1ff]',
    },
  ];
  return (
    <Widget className="col-span-4 md:col-span-8 lg:col-span-5">
      <WidgetLabel icon={<Zap className="size-3.5" aria-hidden />}>{t('metrics')}</WidgetLabel>
      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4 lg:grid-cols-2">
        {metrics.map((m, i) => (
          <div key={i}>
            <dt className="sr-only">{m.label}</dt>
            <dd>
              <span
                className={`font-display block bg-gradient-to-br bg-clip-text text-[34px] font-semibold leading-none tracking-tight text-transparent ${m.tint}`}
              >
                {m.value}
              </span>
              <span className="mt-1 block text-[12.5px] leading-snug text-ink-2">{m.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Widget>
  );
}

function FocusWidget() {
  const t = useTranslations('Home');
  const items = t('focusItems').split(' · ');
  return (
    <Widget>
      <WidgetLabel icon={<Target className="size-3.5" aria-hidden />}>{t('focus')}</WidgetLabel>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map((item, i) => (
          <li
            key={item}
            className="rounded-full px-3 py-1.5 text-[13px] font-semibold text-white"
            style={{
              backgroundImage: [
                'linear-gradient(135deg,#0a59f7,#5b2bff)',
                'linear-gradient(135deg,#00b386,#00a3ff)',
                'linear-gradient(135deg,#ff5f3d,#ff2d87)',
                'linear-gradient(135deg,#ffb300,#ff6b00)',
                'linear-gradient(135deg,#3178c6,#1e4f8a)',
                'linear-gradient(135deg,#3f3f46,#18181b)',
              ][i % 6],
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </Widget>
  );
}

function AppsFolder({ projects }: { projects: HomeProject[] }) {
  const t = useTranslations('Home');
  return (
    <motion.li variants={tileVariants} className="flex justify-center">
      <Link
        href="/projects"
        transitionTypes={['app-open']}
        className="group flex w-[76px] flex-col items-center gap-1.5 rounded-[20px] p-1 sm:w-[88px]"
      >
        <span className="glass grid size-14 grid-cols-3 gap-[3px] rounded-[17px] p-[7px] transition-transform duration-200 group-hover:-translate-y-1 group-active:scale-90 sm:size-[60px] sm:rounded-[18px]">
          {projects.slice(0, 9).map((p) => (
            <span
              key={p.slug}
              className="rounded-[3px]"
              style={{ backgroundImage: `linear-gradient(145deg, ${p.gradient[0]}, ${p.gradient[1]})` }}
            />
          ))}
        </span>
        <span className="text-center text-[12px] font-medium text-ink">{t('allApps')}</span>
      </Link>
    </motion.li>
  );
}

export function HomeScreen({ featured, all }: { featured: HomeProject[]; all: HomeProject[] }) {
  const t = useTranslations('Home');
  const { unlocked, openPanel } = useOS();

  return (
    <main className="mx-auto w-full max-w-[1240px] px-3 pb-36 pt-12 sm:px-6 sm:pt-16">
      <motion.div
        variants={container}
        initial="hidden"
        animate={unlocked ? 'show' : 'hidden'}
        className="grid grid-cols-4 gap-3 md:grid-cols-8 md:gap-4 lg:grid-cols-12"
      >
        <ProfileWidget />
        <NowWidget />
        <MetricsWidget />
      </motion.div>

      <section aria-labelledby="featured-apps" className="mt-8">
        <h2 id="featured-apps" className="sr-only">
          {t('featured')}
        </h2>
        <motion.ul
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.35 } } }}
          initial="hidden"
          animate={unlocked ? 'show' : 'hidden'}
          className="grid grid-cols-4 gap-y-5 sm:grid-cols-6 lg:grid-cols-9"
        >
          {featured.map((p) => (
            <AppTile key={p.slug} project={p} badge />
          ))}
          <AppsFolder projects={all} />
        </motion.ul>
      </section>

      <div className="mt-8">
        <ReorderableWidgets
          show={unlocked}
          className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3"
          items={[
            { id: 'clock', node: <ClockWidget /> },
            { id: 'focus', node: <FocusWidget /> },
            {
              id: 'stack',
              node: (
                <Widget>
                  <button type="button" onClick={() => openPanel('stack')} className="relative block w-full text-left">
                    <span className="flex items-center justify-between">
                      <WidgetLabel icon={<Layers className="size-3.5" aria-hidden />}>{t('stack')}</WidgetLabel>
                      <span className="flex items-center gap-0.5 text-[12.5px] font-semibold text-brand">
                        {t('viewAll')}
                        <ChevronRight
                          className="size-4 transition-transform group-hover/widget:translate-x-0.5"
                          aria-hidden
                        />
                      </span>
                    </span>
                    <span className="mt-3 block">
                      <StackMarquee />
                    </span>
                  </button>
                </Widget>
              ),
            },
          ]}
        />
      </div>
    </main>
  );
}
