export type Locale = 'en' | 'es';

export interface ProjectImage {
  url: string;
  alt: string;
}

export type ProjectCategory = 'ai' | 'platform' | 'content' | 'data' | 'more';
export type ProjectStatus = 'live' | 'shipped';

export interface ProjectMeta {
  slug: string;
  company: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  /** lucide icon name, resolved by <AppGlyph /> */
  icon: string;
  gradient: [string, string];
  year: number;
}

export interface Project extends ProjectMeta {
  title: string;
  description: string;
  full_description: string;
  images: ProjectImage[];
  start_date: string;
  end_date: string;
  challenges: string;
  long_role_explanation: string;
  technologies: string[];
}
