'use client';

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type PanInfo,
} from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { AppGlyph } from '@/components/os/app-glyph';
import { cn } from '@/utils/twMerge';
import type { ProjectImage } from '@/types';

const GAP = 16;
const pageSpring = { type: 'spring' as const, bounce: 0, duration: 0.45 };

/** Apple's momentum projection: where a flick would come to rest. */
function project(velocity: number, decelerationRate = 0.998) {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}

function Shot({ image, priority, onOpen }: { image: ProjectImage; priority: boolean; onOpen: () => void }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="relative aspect-[16/10] w-[86%] shrink-0 snap-center overflow-hidden rounded-[22px] bg-muted shadow-[inset_0_0_0_0.5px_var(--border)] transition-transform duration-200 active:scale-[0.98] sm:w-[72%] md:w-[64%]"
    >
      {!loaded && <span className="skeleton absolute inset-0" aria-hidden />}
      <Image
        src={image.url}
        alt={image.alt}
        fill
        draggable={false}
        sizes="(min-width: 768px) 600px, 86vw"
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={cn(
          'object-cover object-top transition-[opacity,transform,filter] duration-700',
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-[1.03] opacity-0 blur-md'
        )}
      />
    </button>
  );
}

/**
 * Full-screen viewer that behaves like a native photo gallery: the strip follows the finger 1:1,
 * a release projects the flick's momentum to pick the next/previous photo, edges rubber-band,
 * a vertical swipe dismisses, and a tap toggles the chrome.
 */
function Lightbox({
  images,
  start,
  onClose,
}: {
  images: ProjectImage[];
  start: number;
  onClose: () => void;
}) {
  const t = useTranslations('Project');
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(start);
  const [width, setWidth] = useState(0);
  const [chrome, setChrome] = useState(true);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const axis = useRef<'x' | 'y' | null>(null);
  const indexAtDragStart = useRef(start);
  const dragged = useRef(false);
  const backdrop = useTransform(y, [-320, 0, 320], [0.15, 1, 0.15]);
  const slideScale = useTransform(y, [-320, 0, 320], [0.86, 1, 0.86]);
  const step = width + GAP;
  const last = images.length - 1;

  // measure before paint so the first frame is already on the right photo
  useLayoutEffect(() => {
    const measure = () => setWidth(window.innerWidth);
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useLayoutEffect(() => {
    if (width) x.set(-index * (width + GAP));
    // only re-sync on resize; index changes animate below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width]);

  const goTo = useCallback(
    (next: number, velocity = 0) => {
      const target = Math.max(0, Math.min(last, next));
      setIndex(target);
      animate(x, -target * step, reduce ? { duration: 0 } : { ...pageSpring, velocity });
    },
    [last, reduce, step, x]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goTo(index + 1);
      if (e.key === 'ArrowLeft') goTo(index - 1);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [goTo, index, onClose]);

  const onDragStart = () => {
    dragged.current = true;
    axis.current = null;
    indexAtDragStart.current = index;
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    // a very fast flick can end before the direction lock resolves: fall back to the dominant axis
    const dir = axis.current ?? (Math.abs(info.offset.y) > Math.abs(info.offset.x) ? 'y' : 'x');
    if (dir === 'y') {
      if (Math.abs(info.offset.y) > 110 || Math.abs(info.velocity.y) > 650) onClose();
      else animate(y, 0, { type: 'spring', bounce: 0.25, duration: 0.4 });
      return;
    }
    // horizontal: project where the flick is heading, then move at most one photo
    const projected = x.get() + project(info.velocity.x);
    const from = indexAtDragStart.current;
    const target = Math.max(from - 1, Math.min(from + 1, Math.round(-projected / step)));
    goTo(target, info.velocity.x);
  };

  const slide = images[index];

  return (
    <motion.div
      className="fixed inset-0 z-[90] select-none overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label={slide?.alt}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <motion.div className="absolute inset-0 bg-black" style={{ opacity: backdrop }} aria-hidden />

      <motion.div
        className="absolute inset-0 flex touch-none items-center"
        style={{ x, y, gap: GAP }}
        initial={reduce ? false : { scale: 0.92 }}
        animate={{ scale: 1 }}
        exit={reduce ? undefined : { scale: 0.92 }}
        transition={{ type: 'spring', bounce: 0.15, duration: 0.45 }}
        drag
        dragDirectionLock
        onDirectionLock={(a) => (axis.current = a)}
        dragMomentum={false}
        dragConstraints={{ left: -last * step, right: 0, top: 0, bottom: 0 }}
        dragElastic={{ left: 0.25, right: 0.25, top: 0.9, bottom: 0.9 }}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onPointerDown={() => (dragged.current = false)}
        onTap={() => !dragged.current && setChrome((c) => !c)}
      >
        {images.map((img, i) => (
          <motion.div
            key={img.url}
            className="relative h-full shrink-0 px-2 py-16 sm:px-16"
            style={{ width: width || '100vw', scale: i === index ? slideScale : 1 }}
            aria-hidden={i !== index}
          >
            {Math.abs(i - index) <= 1 && (
              <Image
                src={img.url}
                alt={img.alt}
                fill
                draggable={false}
                sizes="100vw"
                priority={i === start}
                className="pointer-events-none object-contain"
              />
            )}
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {chrome && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-gradient-to-b from-black/60 to-transparent p-4 text-white">
              <p className="tabular rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
                {index + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('close')}
                className="pointer-events-auto grid size-10 place-items-center rounded-full bg-white/15 backdrop-blur transition-transform active:scale-90"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => goTo(index - 1)}
                  disabled={index === 0}
                  aria-label={t('prev')}
                  className="pointer-events-auto absolute left-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-opacity disabled:opacity-0 sm:grid"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => goTo(index + 1)}
                  disabled={index === last}
                  aria-label={t('next')}
                  className="pointer-events-auto absolute right-4 top-1/2 hidden size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-opacity disabled:opacity-0 sm:grid"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
                <div className="absolute inset-x-0 bottom-0 flex justify-center gap-1.5 bg-gradient-to-t from-black/60 to-transparent pb-[max(env(safe-area-inset-bottom),24px)] pt-10">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`${i + 1}`}
                      onClick={() => goTo(i)}
                      className={cn(
                        'pointer-events-auto h-1.5 rounded-full transition-all duration-300',
                        i === index ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
                      )}
                    />
                  ))}
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Gallery({
  images,
  icon,
  gradient,
}: {
  images: ProjectImage[];
  icon: string;
  gradient: [string, string];
}) {
  const t = useTranslations('Project');
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  const onScroll = () => {
    const el = track.current;
    const child = el?.children[0] as HTMLElement | undefined;
    if (!el || !child) return;
    setActive(Math.round(el.scrollLeft / (child.offsetWidth + 12)));
  };

  const scrollTo = (i: number) => {
    const el = track.current;
    const child = el?.children[i] as HTMLElement | undefined;
    if (el && child) el.scrollTo({ left: child.offsetLeft - el.offsetLeft - (el.clientWidth - child.offsetWidth) / 2, behavior: 'smooth' });
  };

  if (images.length === 0) {
    return (
      <div
        className="relative flex aspect-[16/9] flex-col items-center justify-center gap-3 overflow-hidden rounded-[24px] text-center text-white md:aspect-[21/9]"
        style={{ backgroundImage: `linear-gradient(135deg, ${gradient[0]}, ${gradient[1]})` }}
      >
        <AppGlyph name={icon} className="absolute -right-8 -bottom-10 size-64 opacity-15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(255_255_255/0.25),transparent_55%)]" />
        <ImageOff className="relative size-7 opacity-90" aria-hidden />
        <p className="relative text-lg font-semibold">{t('noScreens')}</p>
        <p className="relative max-w-xs px-6 text-sm text-white/80">{t('noScreensBody')}</p>
      </div>
    );
  }

  return (
    <div className="group/gallery relative">
      <div
        ref={track}
        onScroll={onScroll}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-4 md:-mx-8 md:px-8"
      >
        {images.map((img, i) => (
          <Shot key={img.url} image={img} priority={i === 0} onOpen={() => setOpen(i)} />
        ))}
        <span className="w-px shrink-0" aria-hidden />
      </div>

      {images.length > 1 && (
        <>
          <div className="mt-3 flex justify-center gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`${i + 1}`}
                onClick={() => scrollTo(i)}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-300',
                  i === active ? 'w-5 bg-ink/70' : 'w-1.5 bg-ink/20'
                )}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={t('prev')}
            onClick={() => scrollTo(Math.max(0, active - 1))}
            className="glass-strong press absolute left-0 top-[calc(50%-12px)] hidden size-10 -translate-y-1/2 place-items-center rounded-full text-ink opacity-0 transition-opacity group-hover/gallery:opacity-100 md:grid"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={t('next')}
            onClick={() => scrollTo(Math.min(images.length - 1, active + 1))}
            className="glass-strong press absolute right-0 top-[calc(50%-12px)] hidden size-10 -translate-y-1/2 place-items-center rounded-full text-ink opacity-0 transition-opacity group-hover/gallery:opacity-100 md:grid"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </>
      )}

      {/* portalled: an animated (transformed) ancestor would otherwise trap position:fixed */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open !== null && <Lightbox key="lightbox" images={images} start={open} onClose={() => setOpen(null)} />}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
