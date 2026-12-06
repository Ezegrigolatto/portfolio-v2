import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Award, Dumbbell, Gamepad2, GraduationCap, Languages, Telescope } from 'lucide-react';
import { AppWindow, Group, Row, Screen } from '@/components/os/app-window';
import { Reveal } from '@/components/apps/reveal';
import { ExperienceList } from '@/components/about/experience-list';
import { ProfileActions } from '@/components/about/profile-actions';
import { getProfile } from '@/data/profile';
import { getProjects } from '@/data/projects';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return {
    title: t('about'),
    alternates: {
      canonical: `https://jeg-dev.com/${locale}/about-me`,
      languages: { en: 'https://jeg-dev.com/en/about-me', es: 'https://jeg-dev.com/es/about-me' },
    },
  };
}

const BEYOND_ICONS = [GraduationCap, Gamepad2, Dumbbell, Telescope];
const BEYOND_TINTS = [
  'linear-gradient(145deg,#2f7bff,#0a3fd6)',
  'linear-gradient(145deg,#8b5cf6,#6d28d9)',
  'linear-gradient(145deg,#38d26b,#0e9f4a)',
  'linear-gradient(145deg,#1e1b4b,#4338ca)',
];

export default async function AboutMePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('About');
  const tn = await getTranslations('Nav');
  const profile = getProfile(locale);
  const projects = Object.fromEntries(
    getProjects(locale).map(({ slug, title, icon, gradient }) => [slug, { slug, title, icon, gradient }])
  );

  return (
    <Screen>
      <AppWindow title={t('title')} backLabel={tn('home')}>
        <header className="flex flex-col items-center pb-2 pt-2 text-center">
          <span className="relative">
            <span className="absolute -inset-6 rounded-full bg-[conic-gradient(from_90deg,#0a59f7,#ff2d87,#ffb300,#00d1ff,#0a59f7)] opacity-40 blur-2xl motion-safe:animate-[spin_14s_linear_infinite]" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avatar/my-avatar.png"
              alt="Ezequiel Grigolatto"
              width={112}
              height={112}
              className="relative size-28 rounded-full border-4 border-background object-cover shadow-xl"
            />
          </span>
          <h1 className="font-display mt-5 text-[32px] font-semibold leading-none tracking-[-0.025em] text-ink sm:text-[38px]">
            Ezequiel Grigolatto
          </h1>
          <p className="mt-2 text-[15px] text-ink-2">{t('modelValue')}</p>
          <ProfileActions />
        </header>

        <div className="grid gap-x-6 md:grid-cols-2">
          <Reveal>
            <Group title={t('device')}>
              <Row label={t('name')} value="Ezequiel Grigolatto" />
              <Row label={t('model')} value={t('modelValue')} />
              <Row label={t('version')} value={t('versionValue')} />
              <Row label={t('location')} value={t('locationValue')} />
              <Row
                label={t('status')}
                value={
                  <span className="inline-flex items-center gap-1.5 text-positive">
                    <span className="size-1.5 rounded-full bg-positive" />
                    {t('statusValue')}
                  </span>
                }
              />
            </Group>
          </Reveal>
          <Reveal delay={0.05}>
            <Group title={t('summary')}>
              <p className="px-4 py-4 text-[15px] leading-relaxed text-ink">{profile.summary}</p>
            </Group>
          </Reveal>
        </div>

        <Reveal>
          <section className="mt-6">
            <h2 className="mb-2 px-4 text-[13px] font-medium text-ink-3">{t('experience')}</h2>
            <ExperienceList items={profile.experience} projects={projects} />
          </section>
        </Reveal>

        <Reveal>
          <Group title={t('skills')}>
            {profile.skills.map((s) => (
              <div key={s.group} className="px-4 py-3.5">
                <p className="text-[13px] font-semibold text-ink">{s.group}</p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <li key={item} className="rounded-full bg-background/70 px-2.5 py-1 text-[12.5px] font-medium text-ink-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Group>
        </Reveal>

        <div className="grid gap-x-6 md:grid-cols-2">
          <Reveal>
            <Group title={t('education')}>
              {profile.education.map((e) => (
                <Row
                  key={e.title}
                  icon={
                    <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#ffb300] to-[#ff6b00] text-white">
                      <Award className="size-4" aria-hidden />
                    </span>
                  }
                  label={
                    <span className="block">
                      <span className="block text-[14.5px] font-medium leading-snug">{e.title}</span>
                      <span className="block text-[12.5px] text-ink-3">{e.org}</span>
                    </span>
                  }
                  value={e.year}
                />
              ))}
            </Group>
          </Reveal>
          <div>
            <Reveal>
              <Group title={t('languages')}>
                {profile.languages.map((l) => (
                  <Row
                    key={l.name}
                    icon={
                      <span className="grid size-8 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br from-[#00b386] to-[#00a3ff] text-white">
                        <Languages className="size-4" aria-hidden />
                      </span>
                    }
                    label={l.name}
                    value={l.level}
                  />
                ))}
              </Group>
            </Reveal>
            <Reveal>
              <Group title={t('beyond')}>
                {profile.beyond.map((b, i) => {
                  const Icon = BEYOND_ICONS[i % BEYOND_ICONS.length];
                  return (
                    <Row
                      key={b}
                      icon={
                        <span
                          className="grid size-8 shrink-0 place-items-center self-start rounded-[10px] text-white"
                          style={{ backgroundImage: BEYOND_TINTS[i % BEYOND_TINTS.length] }}
                        >
                          <Icon className="size-4" aria-hidden />
                        </span>
                      }
                      label={<span className="block text-[14px] leading-snug text-ink-2">{b}</span>}
                    />
                  );
                })}
              </Group>
            </Reveal>
          </div>
        </div>
      </AppWindow>
    </Screen>
  );
}
