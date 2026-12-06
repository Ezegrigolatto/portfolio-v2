'use client';

import { useTranslations } from 'next-intl';
import { Download, Mail } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import { SiGithub } from '@icons-pack/react-simple-icons';
import { LINKS } from '@/data/profile';
import { useOS } from '@/components/os/os-provider';

export function ProfileActions() {
  const t = useTranslations('About');
  const tn = useTranslations('Nav');
  const { openPanel } = useOS();
  const round =
    'press grid size-11 place-items-center rounded-full bg-muted text-ink transition-colors hover:bg-ink/10';

  return (
    <div className="mt-5 flex items-center justify-center gap-2">
      <a
        href={LINKS.cv}
        target="_blank"
        rel="noopener noreferrer"
        className="press sheen inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-brand px-4 text-[15px] font-semibold text-white shadow-[0_10px_26px_-12px_var(--brand)]"
      >
        <Download className="size-4" aria-hidden />
        {t('downloadCv')}
      </a>
      <button type="button" onClick={() => openPanel('contact')} className={round} aria-label={tn('contact')}>
        <Mail className="size-[18px]" aria-hidden />
      </button>
      <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={round} aria-label="LinkedIn">
        <FaLinkedinIn className="size-[18px]" />
      </a>
      <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={round} aria-label="GitHub">
        <SiGithub className="size-[18px]" />
      </a>
    </div>
  );
}
