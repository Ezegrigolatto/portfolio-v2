import { MetadataRoute } from 'next';
import { getAllSlugs } from '@/data/projects';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://jeg-dev.com';
  const locales = ['en', 'es'] as const;
  const paths = ['', '/projects', '/about-me', ...getAllSlugs().map((s) => `/projects/${s}`)];

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'monthly', priority: 1 },
    ...locales.flatMap((locale) =>
      paths.map((path) => ({
        url: `${baseUrl}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: path === '' ? 0.9 : path.startsWith('/projects/') ? 0.6 : 0.8,
      }))
    ),
  ];
}
