'use client';

import { motion } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Accessibility, Check, FileText, Languages, Link2, Mail, MapPin, Moon, Share2, Sun } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { usePathname } from '@/i18n/navigation';
import { LINKS } from '@/data/profile';
import { cn } from '@/utils/twMerge';
import { formatDate, formatTime, useNow } from './clock';
import { useOS } from './os-provider';
import { PanelShell } from './panel-shell';
import { signalNavigationStart } from './nav-progress';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: -10, scale: 0.94 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, bounce: 0.25, duration: 0.5 } },
};

function BigToggle({
  icon,
  label,
  value,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <motion.button
      variants={item}
      type="button"
      role="switch"
      aria-checked={active}
      onClick={onClick}
      className={cn(
        'press flex items-center gap-3 rounded-[22px] p-3 text-left transition-colors duration-300',
        active ? 'bg-brand text-white shadow-[0_8px_24px_-10px_var(--brand)]' : 'glass-strong text-ink'
      )}
    >
      <span
        className={cn(
          'grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300',
          active ? 'bg-white/20' : 'bg-muted'
        )}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[13px] font-semibold">{label}</span>
        <span className={cn('block truncate text-[12px]', active ? 'text-white/75' : 'text-ink-3')}>{value}</span>
      </span>
    </motion.button>
  );
}

function RoundAction({
  icon,
  label,
  href,
  onClick,
  tint,
}: {
  icon: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
  tint: string;
}) {
  const inner = (
    <>
      <span
        className="grid size-14 place-items-center rounded-full text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_8px_18px_-10px_rgb(0_0_0/0.6)] transition-transform duration-200 group-active:scale-90"
        style={{ backgroundImage: tint }}
      >
        {icon}
      </span>
      <span className="text-[11.5px] font-medium text-ink-2">{label}</span>
    </>
  );
  const cls = 'group flex flex-col items-center gap-1.5 rounded-2xl py-1';
  return (
    <motion.div variants={item}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {inner}
        </a>
      ) : (
        <button type="button" onClick={onClick} className={cn(cls, 'w-full')}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}

function Equalizer() {
  return (
    <span className="flex h-4 items-end gap-[3px]" aria-hidden>
      {[0.9, 0.5, 1, 0.65].map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] rounded-full bg-brand"
          animate={{ scaleY: [h, 0.3, 1, 0.5, h] }}
          transition={{ duration: 1.4 + i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ height: '100%', originY: 1 }}
        />
      ))}
    </span>
  );
}

export function ControlCenter() {
  const t = useTranslations('Control');
  const tn = useTranslations('Nav');
  const locale = useLocale();
  const pathname = usePathname();
  const now = useNow();
  const { resolvedTheme, setTheme } = useTheme();
  const { panel, closePanel, openPanel, reducedMotion, setReducedMotion } = useOS();
  const [copied, setCopied] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const dark = resolvedTheme === 'dark';

  useEffect(() => setCanShare(typeof navigator !== 'undefined' && !!navigator.share), []);

  const switchLocale = () => {
    const next = locale === 'en' ? 'es' : 'en';
    signalNavigationStart();
    // Full document load on purpose: the locale segment owns <html>, so a client-side switch would
    // re-mount the root layout and React would re-create its inline <head> scripts (dev warning,
    // and the scripts would not run). A real load keeps the pre-paint theme/lock guards working.
    window.location.assign(`/${next}${pathname === '/' ? '' : pathname}${window.location.search}${window.location.hash}`);
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: nothing to do */
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title: document.title, url: window.location.href });
    } catch {
      /* user cancelled */
    }
  };

  return (
    <PanelShell open={panel === 'control'} onClose={closePanel} side="right" label={t('title')}>
      <motion.div variants={stagger} initial="hidden" animate="show" className="flex flex-col gap-2.5 px-3 pb-1 pt-4 sm:px-2">
        <motion.div variants={item} className="flex items-end justify-between px-3 pb-3 text-ink">
          <div>
            <p className="font-display tabular text-[40px] font-extralight leading-none tracking-tight">
              {formatTime(now, locale)}
            </p>
            <p className="mt-1.5 text-[13px] font-medium first-letter:uppercase text-ink-2">{formatDate(now, locale)}</p>
          </div>
          <p className="flex items-center gap-1 text-[12px] text-ink-3">
            <MapPin className="size-3.5" aria-hidden />
            {t('location')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-2.5">
          <BigToggle
            icon={dark ? <Moon className="size-5" aria-hidden /> : <Sun className="size-5" aria-hidden />}
            label={t('dark')}
            value={dark ? t('on') : t('off')}
            active={dark}
            onClick={() => setTheme(dark ? 'light' : 'dark')}
          />
          <BigToggle
            icon={<Languages className="size-5" aria-hidden />}
            label={t('language')}
            value={locale === 'en' ? 'English' : 'Español'}
            active={locale === 'es'}
            onClick={switchLocale}
          />
        </div>

        <motion.a
          variants={item}
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-strong press flex items-center gap-3 rounded-[22px] p-3"
        >
          <span className="relative size-12 shrink-0 overflow-hidden rounded-[14px] bg-gradient-to-br from-brand to-[#5b2bff]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/avatar/my-avatar.png" alt="" className="size-full object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] text-ink-3">{t('nowWorking')}</span>
            <span className="block truncate text-[14px] font-semibold text-ink">{t('nowWorkingValue')}</span>
          </span>
          <Equalizer />
        </motion.a>

        <motion.div variants={item} className="glass-strong grid grid-cols-4 gap-1 rounded-[22px] px-2 py-3">
          <RoundAction
            icon={<FaLinkedinIn className="size-5" />}
            label={t('linkedin')}
            href={LINKS.linkedin}
            tint="linear-gradient(145deg,#0a66c2,#004182)"
          />
          <RoundAction
            icon={<SiGithub className="size-5" />}
            label={t('github')}
            href={LINKS.github}
            tint="linear-gradient(145deg,#3f3f46,#18181b)"
          />
          <RoundAction
            icon={<FileText className="size-5" aria-hidden />}
            label={t('cv')}
            href={LINKS.cv}
            tint="linear-gradient(145deg,#f43f5e,#be123c)"
          />
          <RoundAction
            icon={<Mail className="size-5" aria-hidden />}
            label={tn('contact')}
            onClick={() => openPanel('contact')}
            tint="linear-gradient(145deg,#38d26b,#0e9f4a)"
          />
        </motion.div>

        <div className="grid grid-cols-2 gap-2.5">
          <BigToggle
            icon={<Accessibility className="size-5" aria-hidden />}
            label={t('motion')}
            value={reducedMotion ? t('on') : t('off')}
            active={reducedMotion}
            onClick={() => setReducedMotion(!reducedMotion)}
          />
          <BigToggle
            icon={
              copied ? (
                <Check className="size-5" aria-hidden />
              ) : canShare ? (
                <Share2 className="size-5" aria-hidden />
              ) : (
                <Link2 className="size-5" aria-hidden />
              )
            }
            label={canShare ? t('share') : t('copy')}
            value={copied ? t('copied') : 'jeg-dev.com'}
            active={copied}
            onClick={canShare ? share : copyLink}
          />
        </div>
      </motion.div>
    </PanelShell>
  );
}
