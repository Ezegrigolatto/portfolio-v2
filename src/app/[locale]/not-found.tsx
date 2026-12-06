'use client';

import { useTranslations } from 'next-intl';
import { PackageX } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SystemDialog } from '@/components/os/system-dialog';

export default function NotFound() {
  const t = useTranslations('NotFound');
  return (
    <SystemDialog icon={<PackageX className="size-8" aria-hidden />} title={t('title')} body={t('description')}>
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
