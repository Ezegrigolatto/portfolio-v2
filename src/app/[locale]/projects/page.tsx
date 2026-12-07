import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { AppWindow, Screen } from '@/components/os/app-window';
import { AppsBrowser } from '@/components/apps/apps-browser';
import { CATEGORIES, getProjects } from '@/data/projects';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('projects'),
    alternates: {
      canonical: `https://jeg-dev.com/${locale}/projects`,
      languages: { en: 'https://jeg-dev.com/en/projects', es: 'https://jeg-dev.com/es/projects' },
    },
  };
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Apps');
  const tn = await getTranslations('Nav');
  const projects = getProjects(locale).map(
    ({ slug, title, description, icon, gradient, category, technologies, status, company, year }) => ({
      slug,
      title,
      description,
      icon,
      gradient,
      category,
      technologies,
      status,
      company,
      year,
    })
  );

  return (
    <Screen>
      <AppWindow title={t('title')} backLabel={tn('home')} fill>
        <header className="shrink-0 pb-4 pt-1">
          <h1 className="font-display text-[40px] font-semibold leading-none tracking-[-0.03em] text-ink">{t('title')}</h1>
          <p className="mt-2 text-[15px] text-ink-2">{t('subtitle', { count: projects.length })}</p>
        </header>
        <AppsBrowser projects={projects} categories={CATEGORIES} />
      </AppWindow>
    </Screen>
  );
}
