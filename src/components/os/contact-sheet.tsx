'use client';

import { useForm, ValidationError } from '@formspree/react';
import { AnimatePresence, motion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { ArrowUp, Check, Loader2, X } from 'lucide-react';
import { cn } from '@/utils/twMerge';
import { useOS } from './os-provider';
import { PanelShell } from './panel-shell';

const field =
  'w-full rounded-[16px] border-0 bg-muted px-4 py-3 text-[15px] text-ink placeholder:text-ink-3 outline-none ring-1 ring-transparent transition focus:bg-background/60 focus:ring-brand/60';

function ContactForm() {
  const t = useTranslations('Contact');
  const [state, handleSubmit] = useForm('xrbglkla');

  if (state.succeeded) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', bounce: 0.35 }}
        className="flex flex-col items-center gap-4 px-6 py-12 text-center"
      >
        <motion.span
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5, delay: 0.1 }}
          className="grid size-16 place-items-center rounded-full bg-positive text-white shadow-[0_10px_30px_-10px_var(--positive)]"
        >
          <Check className="size-8" strokeWidth={2.5} aria-hidden />
        </motion.span>
        <p className="text-lg font-semibold text-ink">{t('sent')}</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 px-5 pb-5">
      <div className="grid gap-2.5 sm:grid-cols-2">
        <label className="sr-only" htmlFor="c-name">
          {t('name')}
        </label>
        <input id="c-name" name="name" required autoComplete="name" placeholder={t('name')} className={field} />
        <label className="sr-only" htmlFor="c-email">
          {t('email')}
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t('email')}
          className={field}
        />
      </div>
      <ValidationError prefix="Email" field="email" errors={state.errors} className="px-2 text-xs text-destructive" />
      <label className="sr-only" htmlFor="c-message">
        {t('message')}
      </label>
      <textarea
        id="c-message"
        name="message"
        required
        rows={5}
        placeholder={t('placeholder')}
        className={cn(field, 'resize-none')}
      />
      <ValidationError prefix="Message" field="message" errors={state.errors} className="px-2 text-xs text-destructive" />
      <AnimatePresence>
        {state.errors && !state.submitting && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="px-2 text-xs text-destructive"
          >
            {t('error')}
          </motion.p>
        )}
      </AnimatePresence>
      <button
        type="submit"
        disabled={state.submitting}
        className="press mt-1 flex h-12 items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white shadow-[0_10px_24px_-12px_var(--brand)] transition-opacity disabled:opacity-70"
      >
        {state.submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            {t('sending')}
          </>
        ) : (
          <>
            {t('send')}
            <ArrowUp className="size-4" aria-hidden />
          </>
        )}
      </button>
    </form>
  );
}

export function ContactSheet() {
  const t = useTranslations('Contact');
  const { panel, closePanel } = useOS();

  return (
    <PanelShell open={panel === 'contact'} onClose={closePanel} side="bottom" label={t('title')}>
      <div className="glass-strong rounded-t-[32px] pt-5 sm:rounded-[32px]">
        <div className="flex items-start justify-between gap-4 px-5 pb-4 pt-3">
          <div>
            <h2 className="text-xl font-semibold text-ink">{t('title')}</h2>
            <p className="mt-1 text-sm text-ink-2">{t('subtitle')}</p>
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
        <ContactForm />
        <div className="h-[env(safe-area-inset-bottom)]" />
      </div>
    </PanelShell>
  );
}
