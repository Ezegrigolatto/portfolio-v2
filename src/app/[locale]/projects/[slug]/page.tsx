import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { AppIcon } from '@/components/os/app-icon';
import { AppWindow, Group, Row, Screen } from '@/components/os/app-window';
import { Gallery } from '@/components/apps/gallery';
import { Reveal } from '@/components/apps/reveal';
import { getAllSlugs, getProject } from '@/data/projects';

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return ['en', 'es'].flatMap((locale) => getAllSlugs().map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  const found = getProject(locale, slug);
  if (!found) return {};
  const { project } = found;
  const url = `https://jeg-dev.com/${locale}/projects/${slug}`;
  return {
    title: `${project.title} — Ezequiel Grigolatto`,
    description: project.description,
    alternates: {
      canonical: url,
      languages: {
        en: `https://jeg-dev.com/en/projects/${slug}`,
        es: `https://jeg-dev.com/es/projects/${slug}`,
      },
    },
    openGraph: {
      title: project.title,
      description: project.description,
      url,
      images: project.images[0] ? [{ url: `https://jeg-dev.com${project.images[0].url}` }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const found = getProject(locale, slug);
  if (!found) notFound();
  const { project, prev, next } = found;
  const t = await getTranslations('Project');
  const ta = await getTranslations('Apps');
  const period = [project.start_date, project.end_date].filter(Boolean).join(' – ');

  return (
    <Screen>
      <AppWindow
        title={project.title}
        backHref="/projects"
        backLabel={ta('title')}
        leading={<AppIcon icon={project.icon} gradient={project.gradient} size="sm" className="size-7 rounded-[8px] [&_svg]:size-4" />}
      >
        <header className="flex items-center gap-4 pb-6 pt-1 sm:gap-5">
          <AppIcon icon={project.icon} gradient={project.gradient} size="xl" transitionName={`app-${project.slug}`} />
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-ink-3">
              {project.company !== '—' ? project.company : ta(`categories.${project.category}`)}
            </p>
            <h1 className="font-display mt-0.5 text-[30px] font-semibold leading-[1.05] tracking-[-0.025em] text-ink sm:text-[38px]">
              {project.title}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-[12.5px]">
              <span
                className={
                  project.status === 'live'
                    ? 'inline-flex items-center gap-1.5 rounded-full bg-positive/15 px-2.5 py-1 font-semibold text-positive'
                    : 'rounded-full bg-muted px-2.5 py-1 font-semibold text-ink-2'
                }
              >
                {project.status === 'live' && <span className="size-1.5 rounded-full bg-positive" />}
                {ta(project.status)}
              </span>
              {period && <span className="text-ink-3">{period}</span>}
            </div>
          </div>
        </header>

        <Reveal>
          <p className="text-balance pb-6 text-[17px] leading-relaxed text-ink-2">{project.description}</p>
          <Gallery images={project.images} icon={project.icon} gradient={project.gradient} />
        </Reveal>

        <div className="grid gap-x-6 md:grid-cols-[1fr_280px]">
          <div>
            <Reveal>
              <Group title={t('overview')}>
                <p className="px-4 py-4 text-[15px] leading-relaxed text-ink">{project.full_description}</p>
              </Group>
            </Reveal>
            {project.long_role_explanation && (
              <Reveal>
                <Group title={t('role')}>
                  <p
                    className="px-4 py-4 text-[15px] leading-relaxed text-ink"
                    dangerouslySetInnerHTML={{ __html: project.long_role_explanation }}
                  />
                </Group>
              </Reveal>
            )}
            {project.challenges && (
              <Reveal>
                <Group title={t('challenges')}>
                  <p className="px-4 py-4 text-[15px] leading-relaxed text-ink">{project.challenges}</p>
                </Group>
              </Reveal>
            )}
          </div>

          <aside>
            <Reveal>
              <Group title={t('info')}>
                {project.company !== '—' && <Row label={t('company')} value={project.company} />}
                {period && <Row label={t('period')} value={period} />}
                <Row label={t('category')} value={ta(`categories.${project.category}`)} />
                <Row label={t('status')} value={ta(project.status)} />
              </Group>
            </Reveal>
            <Reveal>
              <Group title={t('stack')}>
                <ul className="flex flex-wrap gap-1.5 p-3">
                  {project.technologies.map((tech) => (
                    <li key={tech} className="rounded-full bg-background/70 px-3 py-1.5 text-[12.5px] font-medium text-ink-2">
                      {tech}
                    </li>
                  ))}
                </ul>
              </Group>
            </Reveal>
          </aside>
        </div>

        <nav aria-label={ta('title')} className="mt-8 grid grid-cols-2 gap-3">
          <Link
            href={`/projects/${prev.slug}`}
            transitionTypes={['app-prev']}
            className="tile press flex items-center gap-3 rounded-[22px] p-3"
          >
            <ChevronLeft className="size-5 shrink-0 text-ink-3" aria-hidden />
            <AppIcon icon={prev.icon} gradient={prev.gradient} size="sm" />
            <span className="min-w-0">
              <span className="block text-[11.5px] text-ink-3">{t('prev')}</span>
              <span className="block truncate text-[14px] font-semibold text-ink">{prev.title}</span>
            </span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            transitionTypes={['app-next']}
            className="tile press flex items-center justify-end gap-3 rounded-[22px] p-3 text-right"
          >
            <span className="min-w-0">
              <span className="block text-[11.5px] text-ink-3">{t('next')}</span>
              <span className="block truncate text-[14px] font-semibold text-ink">{next.title}</span>
            </span>
            <AppIcon icon={next.icon} gradient={next.gradient} size="sm" />
            <ChevronRight className="size-5 shrink-0 text-ink-3" aria-hidden />
          </Link>
        </nav>
      </AppWindow>
    </Screen>
  );
}
