'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { AppGlyph } from '@/components/os/app-glyph';
import { cn } from '@/utils/twMerge';
import type { ProjectImage } from '@/types';

function Shot({ image, priority, onOpen, index }: { image: ProjectImage; priority: boolean; onOpen: () => void; index: number }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <motion.button
      type="button"
      layoutId={`shot-${index}`}
      onClick={onOpen}
      className="relative aspect-[16/10] w-[86%] shrink-0 snap-center overflow-hidden rounded-[22px] bg-muted shadow-[inset_0_0_0_0.5px_var(--border)] sm:w-[72%] md:w-[64%]"
    >
      {!loaded && <span className="skeleton absolute inset-0" aria-hidden />}
      <Image
        src={image.url}
        alt={image.alt}
        fill
        sizes="(min-width: 768px) 600px, 86vw"
        priority={priority}
        onLoad={() => setLoaded(true)}
        className={cn(
          'object-cover object-top transition-[opacity,transform,filter] duration-700',
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-[1.03] opacity-0 blur-md'
        )}
      />
    </motion.button>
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
  const track = useRef<HTMLDivElement>(null);

  const go = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const child = el.children[0] as HTMLElement | undefined;
    if (!child) return;
    setActive(Math.round(el.scrollLeft / (child.offsetWidth + 12)));
  };

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    const child = el?.children[0] as HTMLElement | undefined;
    if (el && child) el.scrollBy({ left: dir * (child.offsetWidth + 12), behavior: 'smooth' });
  };

  if (images.length === 0) {
    return (
      <div
        className="relative flex aspect-[16/9] flex-col md:aspect-[21/9] items-center justify-center gap-3 overflow-hidden rounded-[24px] text-center text-white"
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
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 md:-mx-8 md:px-8"
      >
        {images.map((img, i) => (
          <Shot key={img.url} image={img} index={i} priority={i === 0} onOpen={() => setOpen(i)} />
        ))}
        <span className="w-px shrink-0" aria-hidden />
      </div>

      {images.length > 1 && (
        <>
          <div className="mt-3 flex justify-center gap-1.5" aria-hidden>
            {images.map((_, i) => (
              <span
                key={i}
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
            onClick={() => scrollBy(-1)}
            className="glass-strong press absolute left-0 top-[calc(50%-12px)] hidden size-10 -translate-y-1/2 place-items-center rounded-full text-ink opacity-0 transition-opacity group-hover/gallery:opacity-100 md:grid"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={t('next')}
            onClick={() => scrollBy(1)}
            className="glass-strong press absolute right-0 top-[calc(50%-12px)] hidden size-10 -translate-y-1/2 place-items-center rounded-full text-ink opacity-0 transition-opacity group-hover/gallery:opacity-100 md:grid"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </>
      )}

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-10"
            initial={{ opacity: 1 }}
            exit={{ opacity: 1 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
            />
            <motion.div
              layoutId={`shot-${open}`}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.6}
              onDragEnd={(_, info) => Math.abs(info.offset.y) > 120 && setOpen(null)}
              transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
              className="relative aspect-[16/10] w-full max-w-6xl overflow-hidden rounded-[22px] bg-black"
            >
              <Image src={images[open].url} alt={images[open].alt} fill sizes="100vw" className="object-contain" />
            </motion.div>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label={t('close')}
              className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur"
            >
              <X className="size-5" aria-hidden />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t('prev')}
                  className="absolute left-3 grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur sm:left-6"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t('next')}
                  className="absolute right-3 grid size-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur sm:right-6"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
                <p className="tabular absolute bottom-6 rounded-full bg-white/15 px-3 py-1 text-sm text-white backdrop-blur">
                  {open + 1} / {images.length}
                </p>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
