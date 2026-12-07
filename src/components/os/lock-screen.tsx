'use client';

import Image from 'next/image';
import { animate, motion, useMotionValue, useTransform, type PanInfo } from 'motion/react';
import { useLocale, useTranslations } from 'next-intl';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronUp, Lock } from 'lucide-react';
import { formatDate, formatTime, useNow } from './clock';
import { useOS } from './os-provider';

/** Writes the current time/date into the server-rendered clock before first paint. */
const PREFILL_CLOCK = `(function(){try{var d=new Date(),l=document.documentElement.lang||'en',t=document.querySelector('[data-lock-time]'),a=document.querySelector('[data-lock-date]');if(t)t.textContent=new Intl.DateTimeFormat(l,{hour:'2-digit',minute:'2-digit',hour12:false}).format(d);if(a)a.textContent=new Intl.DateTimeFormat(l,{weekday:'long',day:'numeric',month:'long'}).format(d);}catch(e){}})();`;

/**
 * First-visit lock screen. Doubles as the initial loading state:
 * swipe up (with velocity hand-off), tap, or press a key to unlock.
 */
export function LockScreen() {
  const t = useTranslations('Lock');
  const locale = useLocale();
  const now = useNow('second');
  // Start from what the pre-paint script already wrote, so hydration matches the DOM and React
  // doesn't rewrite the (LCP) clock text until the minute actually changes.
  const [prefilled] = useState(() => ({
    time: typeof document === 'undefined' ? null : document.querySelector('[data-lock-time]')?.textContent,
    date: typeof document === 'undefined' ? null : document.querySelector('[data-lock-date]')?.textContent,
  }));
  const { unlocked, unlock } = useOS();
  const [leaving, setLeaving] = useState(false);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [-420, 0], [0, 1]);
  const scale = useTransform(y, [-420, 0], [0.92, 1]);
  // no filter at rest (even blur(0px) costs a compositing pass); blur only while swiping away
  const blur = useTransform(y, (v) => (v > -4 ? 'none' : `blur(${Math.min(12, (-v / 420) * 12).toFixed(1)}px)`));
  const leavingRef = useRef(false);

  const leave = useCallback(
    (velocity = 0) => {
      if (leavingRef.current) return;
      leavingRef.current = true;
      setLeaving(true);
      // let the page paint underneath while the lock screen slides away
      document.documentElement.setAttribute('data-revealing', '');
      animate(y, -window.innerHeight, {
        type: 'spring',
        bounce: 0,
        duration: 0.55,
        velocity: Math.min(velocity, -800),
        onComplete: unlock,
      });
    },
    [unlock, y]
  );

  useEffect(() => {
    if (unlocked) return;
    const onKey = (e: KeyboardEvent) => {
      if (['Enter', ' ', 'ArrowUp', 'Escape'].includes(e.key)) {
        e.preventDefault();
        leave();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [unlocked, leave]);

  if (unlocked) return null;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y < -110 || info.velocity.y < -450) leave(info.velocity.y);
    else animate(y, 0, { type: 'spring', bounce: 0.3, duration: 0.5 });
  };

  return (
    <motion.section
      aria-label={t('label')}
      className="lockscreen fixed inset-0 z-[80] cursor-grab touch-none select-none overflow-hidden text-white active:cursor-grabbing"
      style={{ y }}
      drag={leaving ? false : 'y'}
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.9, bottom: 0.08 }}
      onDragEnd={onDragEnd}
      onTap={() => leave()}
    >
      {/* own wallpaper so the home screen stays hidden underneath */}
      <div className="absolute inset-0 bg-[#070814]" aria-hidden>
        {/* soft radial gradients, no filter blur; they only drift on desktop pointers */}
        <div className="absolute -left-[20vmax] -top-[20vmax] size-[80vmax] rounded-full bg-[radial-gradient(circle,#1c3cff_0%,transparent_68%)] opacity-80 lg:motion-safe:animate-[drift-1_30s_ease-in-out_infinite_alternate]" />
        <div className="absolute -right-[25vmax] top-[10vmax] size-[70vmax] rounded-full bg-[radial-gradient(circle,#c0267f_0%,transparent_68%)] opacity-70 lg:motion-safe:animate-[drift-2_36s_ease-in-out_infinite_alternate]" />
        <div className="absolute -bottom-[35vmax] left-[5vmax] size-[75vmax] rounded-full bg-[radial-gradient(circle,#0b8f8a_0%,transparent_68%)] opacity-70 lg:motion-safe:animate-[drift-3_40s_ease-in-out_infinite_alternate]" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <motion.div
        className="relative flex h-dvh flex-col items-center px-6 pb-[max(env(safe-area-inset-bottom),20px)] pt-[12vh]"
        style={{ opacity, scale, filter: blur }}
      >
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6 grid size-8 place-items-center rounded-full bg-white/10 backdrop-blur"
        >
          <Lock className="size-4" aria-hidden />
        </motion.span>

        {/* Visible from the very first paint (it is the LCP element): the inline script below fills in
            the real time before React hydrates, and suppressHydrationWarning lets React adopt it. */}
        <p
          data-lock-time
          suppressHydrationWarning
          className="font-display tabular text-[clamp(88px,26vw,168px)] font-extralight leading-[0.9] tracking-[-0.04em]"
        >
          {now ? formatTime(now, locale) : (prefilled.time ?? formatTime(null, locale))}
        </p>
        <p data-lock-date suppressHydrationWarning className="mt-3 text-lg font-medium opacity-85 first-letter:uppercase">
          {now ? formatDate(now, locale) : (prefilled.date ?? formatDate(null, locale))}
        </p>
        <script dangerouslySetInnerHTML={{ __html: PREFILL_CLOCK }} />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.45, type: 'spring', bounce: 0.2, duration: 0.8 }}
          className="mt-[8vh] flex w-full max-w-sm items-center gap-3 rounded-[24px] border border-white/15 bg-white/10 p-3.5 backdrop-blur-2xl"
        >
          <Image
            src="/images/avatar/my-avatar.png"
            alt=""
            width={48}
            height={48}
            priority
            className="size-12 rounded-full object-cover ring-2 ring-white/30"
            draggable={false}
          />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold">{t('owner')}</p>
            <p className="truncate text-[13px] text-white/70">{t('role')}</p>
          </div>
        </motion.div>

        <div className="mt-auto flex flex-col items-center gap-3">
          <motion.span
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden
          >
            <ChevronUp className="size-5 opacity-80" />
          </motion.span>
          <p className="text-sm font-medium text-white/80">{leaving ? t('unlocking') : t('hint')}</p>
          <span aria-hidden className="mt-2 h-1 w-32 rounded-full bg-white/70" />
        </div>
      </motion.div>
    </motion.section>
  );
}
