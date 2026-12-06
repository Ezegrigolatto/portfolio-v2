import { setRequestLocale } from 'next-intl/server';
import { HomeScreen } from '@/components/home/home-screen';
import { Screen } from '@/components/os/app-window';
import { getProjects } from '@/data/projects';

const pick = ({ slug, title, icon, gradient, status }: ReturnType<typeof getProjects>[number]) => ({
  slug,
  title,
  icon,
  gradient,
  status,
});

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const projects = getProjects(locale);

  return (
    <Screen>
      <HomeScreen featured={projects.filter((p) => p.featured).map(pick)} all={projects.map(pick)} />
    </Screen>
  );
}
