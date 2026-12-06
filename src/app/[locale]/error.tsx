'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { AppWindowMac } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SystemDialog } from '@/components/os/system-dialog';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations('ErrorPage');

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <SystemDialog icon={<AppWindowMac className="size-8" aria-hidden />} title={t('title')} body={t('body')}>
      <button
        type="button"
        onClick={reset}
        className="press h-11 flex-1 rounded-full bg-muted text-[15px] font-semibold text-ink"
      >
        {t('retry')}
      </button>
      <Link
        href="/"
        transitionTypes={['app-close']}
        className="press grid h-11 flex-1 place-items-center rounded-full bg-brand text-[15px] font-semibold text-white"
      >
        {t('cta-button')}
      </Link>
    </SystemDialog>
  );
}
