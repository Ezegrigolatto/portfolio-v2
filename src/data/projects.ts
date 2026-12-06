import projectsEn from './projects.en.json';
import projectsEs from './projects.es.json';
import type { Locale, Project, ProjectCategory, ProjectMeta } from '@/types';

/**
 * Presentation metadata for each project, keyed by slug.
 * Texts live in the per-locale JSON files; everything visual lives here.
 */
const META: Record<string, Omit<ProjectMeta, 'slug'>> = {
  'transport-ai-suite': {
    company: 'Megafy',
    category: 'ai',
    status: 'live',
    featured: true,
    icon: 'truck',
    gradient: ['#0a59f7', '#5b2bff'],
    year: 2026,
  },
  'real-vision': {
    company: 'Real Visión',
    category: 'ai',
    status: 'live',
    featured: true,
    icon: 'scan-face',
    gradient: ['#ff5f3d', '#ff2d87'],
    year: 2026,
  },
  'rrhh-compliance': {
    company: 'Inteligencia Artificial Chile',
    category: 'ai',
    status: 'shipped',
    featured: true,
    icon: 'bot',
    gradient: ['#00b386', '#00d1ff'],
    year: 2026,
  },
  'innova-fam': {
    company: 'Inteligencia Artificial Chile',
    category: 'platform',
    status: 'shipped',
    featured: true,
    icon: 'hard-hat',
    gradient: ['#f7a400', '#ff6b00'],
    year: 2026,
  },
  'feelix-ai': {
    company: 'FeelixAI',
    category: 'ai',
    status: 'shipped',
    featured: true,
    icon: 'message-circle',
    gradient: ['#25d366', '#0a9f6c'],
    year: 2026,
  },
  regitech: {
    company: 'Regitech',
    category: 'platform',
    status: 'live',
    featured: true,
    icon: 'store',
    gradient: ['#1f2937', '#4b5563'],
    year: 2025,
  },
  nicer: {
    company: 'Sinapsis',
    category: 'platform',
    status: 'shipped',
    featured: true,
    icon: 'plane',
    gradient: ['#00a3ff', '#0057ff'],
    year: 2025,
  },
  'take-a-leap': {
    company: 'Take a Leap',
    category: 'content',
    status: 'shipped',
    featured: false,
    icon: 'rocket',
    gradient: ['#8b5cf6', '#ec4899'],
    year: 2025,
  },
  sismo: {
    company: 'Sinapsis',
    category: 'content',
    status: 'shipped',
    featured: false,
    icon: 'audio-waveform',
    gradient: ['#111111', '#7c3aed'],
    year: 2025,
  },
  'sinapsis-news': {
    company: 'Sinapsis',
    category: 'content',
    status: 'shipped',
    featured: false,
    icon: 'newspaper',
    gradient: ['#ef4444', '#b91c1c'],
    year: 2025,
  },
  'sinapsis-site': {
    company: 'Sinapsis',
    category: 'content',
    status: 'shipped',
    featured: false,
    icon: 'globe',
    gradient: ['#14b8a6', '#0e7490'],
    year: 2025,
  },
  'srf-youth-services': {
    company: 'Sinapsis',
    category: 'platform',
    status: 'shipped',
    featured: false,
    icon: 'users',
    gradient: ['#f59e0b', '#d97706'],
    year: 2024,
  },
  'srf-convocation': {
    company: 'Sinapsis',
    category: 'platform',
    status: 'shipped',
    featured: false,
    icon: 'qr-code',
    gradient: ['#6366f1', '#4338ca'],
    year: 2024,
  },
  reedy: {
    company: 'Sinapsis',
    category: 'platform',
    status: 'shipped',
    featured: false,
    icon: 'factory',
    gradient: ['#0ea5e9', '#2563eb'],
    year: 2023,
  },
  '1816': {
    company: 'Sinapsis',
    category: 'data',
    status: 'shipped',
    featured: false,
    icon: 'line-chart',
    gradient: ['#334155', '#0f172a'],
    year: 2023,
  },
  trac: {
    company: 'Sinapsis',
    category: 'platform',
    status: 'shipped',
    featured: false,
    icon: 'music',
    gradient: ['#ff3d71', '#ff9f43'],
    year: 2023,
  },
  junglytics: {
    company: 'Sinapsis',
    category: 'data',
    status: 'shipped',
    featured: false,
    icon: 'bar-chart-3',
    gradient: ['#22c55e', '#15803d'],
    year: 2022,
  },
  other: {
    company: '—',
    category: 'more',
    status: 'shipped',
    featured: false,
    icon: 'sparkles',
    gradient: ['#64748b', '#94a3b8'],
    year: 2022,
  },
};

const FALLBACK_META: Omit<ProjectMeta, 'slug'> = {
  company: '—',
  category: 'platform',
  status: 'shipped',
  featured: false,
  icon: 'app-window',
  gradient: ['#64748b', '#334155'],
  year: 2022,
};

type RawProject = Omit<Project, keyof ProjectMeta | 'slug'> & { slug: string };

const RAW: Record<Locale, RawProject[]> = {
  en: projectsEn as RawProject[],
  es: projectsEs as RawProject[],
};

export const CATEGORIES: ProjectCategory[] = ['ai', 'platform', 'content', 'data', 'more'];

export function getProjects(locale: string): Project[] {
  const list = RAW[(locale as Locale) in RAW ? (locale as Locale) : 'en'];
  return list
    .map((p) => ({ ...FALLBACK_META, ...META[p.slug], ...p }))
    .sort(
      (a, b) =>
        Number(a.slug === 'other') - Number(b.slug === 'other') || b.year - a.year
    );
}

export function getProject(locale: string, slug: string) {
  const list = getProjects(locale);
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return {
    project: list[index],
    prev: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}

export function getAllSlugs() {
  return RAW.en.map((p) => p.slug);
}
