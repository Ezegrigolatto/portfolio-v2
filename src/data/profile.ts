import type { Locale } from '@/types';

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/ezequiel-grigolatto/',
  github: 'https://github.com/Ezegrigolatto',
  site: 'https://jeg-dev.com',
  cv: '/cv/Ezequiel-Grigolatto-AI-Engineer-CV.pdf',
};

export interface Role {
  title: string;
  period: string;
}

export interface Experience {
  id: string;
  company: string;
  roles: Role[];
  location: string;
  bullets: string[];
  tech: string[];
  /** project slugs that belong to this experience */
  projects?: string[];
  current?: boolean;
}

export interface Profile {
  summary: string;
  experience: Experience[];
  skills: { group: string; items: string[] }[];
  education: { title: string; org: string; year: string }[];
  languages: { name: string; level: string }[];
  beyond: string[];
}

const en: Profile = {
  summary:
    'AI Engineer and Full-Stack Developer with nearly 5 years of professional experience building web and mobile products with React, TypeScript and Next.js, now focused on production AI systems: LLM agents, RAG, document analysis and computer vision pipelines on AWS. Currently AI Adoption Leader at Megafy, guiding a team of 10–12 developers through AI-assisted workflows (Claude, Codex, MCP) that increased delivery speed by at least 5x.',
  experience: [
    {
      id: 'megafy',
      company: 'Megafy (Chile)',
      roles: [
        { title: 'AI Adoption Leader / AI Engineer', period: 'Jul 2026 – Present' },
        { title: 'BPM Developer / AI Engineer', period: 'May 2026 – Jul 2026' },
      ],
      location: 'Remote',
      current: true,
      bullets: [
        'Promoted to AI Adoption Leader after 2 months to drive AI-assisted development across a team of 10–12 Mendix developers in a compliance-driven environment.',
        'Led the rollout of an AI-assisted workflow (Claude, Codex, MCP servers, custom agent skills) that replaced manual drag-and-drop development, increasing delivery speed by at least 5x.',
        'Replaced native Mendix UI with custom React/TypeScript widgets and migrated business logic from microflows to Java Actions.',
        'Building AI-powered automation for one of Argentina’s largest transport companies, with event-driven integrations handling millions of parcel transactions per month.',
        'Developed AI document-analysis pipelines and RAG assistants for querying historical data.',
      ],
      tech: ['TypeScript', 'React', 'Python', 'Java', 'AWS', 'PostgreSQL', 'Mendix', 'Claude', 'Codex', 'MCP'],
      projects: ['transport-ai-suite'],
    },
    {
      id: 'real-vision',
      company: 'Real Visión',
      roles: [{ title: 'Freelance AI & Cloud Engineer', period: 'Sep 2026 – Nov 2026' }],
      location: 'Remote',
      bullets: [
        'Shipped to production, in 2 months, a cloud platform that sorts sports event photos by bib number and facial recognition.',
        'Designed an AWS pipeline (S3, GPU-backed EC2, Lambda) that handles 30,000-photo events in 2:40 hours with ~95% accuracy, replacing ~8 hours of manual sorting.',
        'Developed a React/TypeScript storefront on AWS Amplify where runners search for and buy their photos.',
      ],
      tech: ['Python', 'TypeScript', 'React', 'AWS', 'Computer vision'],
      projects: ['real-vision'],
    },
    {
      id: 'ia-chile',
      company: 'Inteligencia Artificial Chile',
      roles: [{ title: 'Contract Full-Stack Developer', period: 'Feb 2026 – Apr 2026' }],
      location: 'Remote',
      bullets: [
        'Built the frontend of an AI-powered HR assistant in under 10 days with Next.js, TypeScript, Tailwind and Shadcn.',
        'Integrated an OpenAI agent that answers HR questions from company documents, configurable by the product owner.',
        'Turned designs into a people-management platform and led stress testing and refactoring for stable performance.',
      ],
      tech: ['Next.js', 'TypeScript', 'React', 'Tailwind', 'Shadcn', 'OpenAI API'],
      projects: ['rrhh-compliance', 'innova-fam'],
    },
    {
      id: 'feelix',
      company: 'FeelixAI',
      roles: [{ title: 'Contract Frontend Developer', period: 'Jan 2026 – Mar 2026' }],
      location: 'Remote',
      bullets: [
        'Refactored a legacy codebase to current standards and modernized the UI for consistency across pages.',
        'Built new authentication screens and WhatsApp template forms using Meta’s API.',
      ],
      tech: ['React', 'JavaScript', 'Tailwind', 'Meta API'],
      projects: ['feelix-ai'],
    },
    {
      id: 'take-a-leap',
      company: 'Take a Leap',
      roles: [{ title: 'Freelance Software Engineer', period: '2025' }],
      location: 'Remote',
      bullets: [
        'Built a content-driven website, refining usability with the owner in live sessions.',
        'Reached Google Lighthouse scores of 100 in SEO and 94 in Accessibility.',
      ],
      tech: ['Next.js', 'Sanity', 'Tailwind'],
      projects: ['take-a-leap'],
    },
    {
      id: 'sinapsis',
      company: 'Sinapsis',
      roles: [{ title: 'Software Engineer', period: 'Feb 2022 – 2025' }],
      location: 'Remote',
      bullets: [
        'Built and optimized web and mobile products for travel, news, finance, music and marketing clients.',
        'Worked directly with clients, designers and backend teams on requirements and architecture; led onboarding and pair programming.',
        'Grew from junior tasks to leading frontend development on financial dashboards and multi-site platforms.',
      ],
      tech: ['React', 'TypeScript', 'Next.js', 'React Native', 'Sanity', 'Contentful', 'Auth0'],
      projects: ['nicer', 'sinapsis-news', 'sismo', 'srf-convocation', 'srf-youth-services', 'reedy', '1816', 'junglytics', 'trac', 'sinapsis-site'],
    },
  ],
  skills: [
    { group: 'AI & LLMs', items: ['LLM agents', 'RAG', 'MCP', 'Agent skills', 'OpenAI API', 'Claude', 'Codex', 'Document analysis', 'Computer vision'] },
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'HTML', 'CSS'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'React Native', 'Tailwind', 'Shadcn', 'Material UI', 'Sass'] },
    { group: 'Backend & Cloud', items: ['Node.js', 'Express', 'GraphQL', 'REST', 'Webhooks', 'AWS', 'Firebase', 'Auth0', 'Vercel', 'Railway'] },
    { group: 'Data', items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Supabase', 'Neon'] },
    { group: 'Testing', items: ['Jest', 'Vitest', 'React Testing Library', 'Playwright'] },
    { group: 'Low-code & CMS', items: ['Mendix', 'Retool', 'Sanity', 'Contentful'] },
  ],
  education: [
    { title: 'Teaching Degree in Mathematics', org: 'Instituto Superior de Profesorado I-28, Corrientes', year: '2016' },
    { title: 'AWS Certified Cloud Practitioner', org: 'Amazon Web Services', year: '2022' },
    { title: 'AWS Partner Accreditation', org: 'Amazon Web Services', year: '2022' },
    { title: 'Full-Stack Development Bootcamp', org: 'Henry', year: '2021' },
    { title: 'Python Developer', org: 'SoloLearn', year: '2026' },
    { title: 'Ethical AI Foundations', org: 'SoloLearn', year: '2026' },
  ],
  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'B2 · Cambridge FCE' },
    { name: 'Portuguese', level: 'Elementary' },
  ],
  beyond: [
    'Math teacher at heart: falling in love with problem-solving is what led me to programming. I enjoy teaching and sharing knowledge.',
    'Chess, strategy games, FPS and sports games.',
    'Football, running, cycling and the gym.',
    'Astronomy lover — one of my goals is to become an astrophotographer.',
  ],
};

const es: Profile = {
  summary:
    'AI Engineer y Full-Stack Developer con casi 5 años de experiencia profesional construyendo productos web y mobile con React, TypeScript y Next.js, hoy enfocado en sistemas de IA en producción: agentes LLM, RAG, análisis de documentos y pipelines de visión por computadora en AWS. Actualmente AI Adoption Leader en Megafy, guiando a un equipo de 10–12 desarrolladores con flujos asistidos por IA (Claude, Codex, MCP) que multiplicaron la velocidad de entrega al menos por 5.',
  experience: [
    {
      id: 'megafy',
      company: 'Megafy (Chile)',
      roles: [
        { title: 'AI Adoption Leader / AI Engineer', period: 'Jul 2026 – Actualidad' },
        { title: 'BPM Developer / AI Engineer', period: 'May 2026 – Jul 2026' },
      ],
      location: 'Remoto',
      current: true,
      bullets: [
        'Ascendido a AI Adoption Leader a los 2 meses para impulsar el desarrollo asistido por IA en un equipo de 10–12 desarrolladores Mendix, en un entorno regulado.',
        'Lideré la adopción de un flujo asistido por IA (Claude, Codex, servidores MCP, skills de agentes propias) que reemplazó el desarrollo drag-and-drop y multiplicó la velocidad de entrega al menos por 5.',
        'Reemplacé la UI nativa de Mendix por widgets propios en React/TypeScript y migré la lógica de microflows a Java Actions.',
        'Construyo automatización con IA para una de las mayores empresas de transporte de Argentina, con integraciones orientadas a eventos que procesan millones de transacciones de encomiendas por mes.',
        'Desarrollé pipelines de análisis de documentos con IA y asistentes RAG para consultar datos históricos.',
      ],
      tech: ['TypeScript', 'React', 'Python', 'Java', 'AWS', 'PostgreSQL', 'Mendix', 'Claude', 'Codex', 'MCP'],
      projects: ['transport-ai-suite'],
    },
    {
      id: 'real-vision',
      company: 'Real Visión',
      roles: [{ title: 'AI & Cloud Engineer freelance', period: 'Sep 2026 – Nov 2026' }],
      location: 'Remoto',
      bullets: [
        'Llevé a producción en 2 meses una plataforma cloud que clasifica fotos de eventos deportivos por dorsal y reconocimiento facial.',
        'Diseñé un pipeline en AWS (S3, EC2 con GPU, Lambda) que procesa eventos de 30.000 fotos en 2:40 horas con ~95% de precisión, frente a ~8 horas de clasificación manual.',
        'Desarrollé una tienda en React/TypeScript sobre AWS Amplify donde los corredores buscan y compran sus fotos.',
      ],
      tech: ['Python', 'TypeScript', 'React', 'AWS', 'Visión por computadora'],
      projects: ['real-vision'],
    },
    {
      id: 'ia-chile',
      company: 'Inteligencia Artificial Chile',
      roles: [{ title: 'Full-Stack Developer (contrato)', period: 'Feb 2026 – Abr 2026' }],
      location: 'Remoto',
      bullets: [
        'Construí el frontend de un asistente de RR. HH. con IA en menos de 10 días con Next.js, TypeScript, Tailwind y Shadcn.',
        'Integré un agente de OpenAI que responde consultas laborales a partir de documentos de la empresa, configurable por el product owner.',
        'Convertí diseños en una plataforma de gestión de personas y lideré pruebas de estrés y refactors para mantener el rendimiento.',
      ],
      tech: ['Next.js', 'TypeScript', 'React', 'Tailwind', 'Shadcn', 'OpenAI API'],
      projects: ['rrhh-compliance', 'innova-fam'],
    },
    {
      id: 'feelix',
      company: 'FeelixAI',
      roles: [{ title: 'Frontend Developer (contrato)', period: 'Ene 2026 – Mar 2026' }],
      location: 'Remoto',
      bullets: [
        'Refactoricé un código legacy a estándares actuales y modernicé la UI para dar consistencia entre páginas.',
        'Construí nuevas pantallas de autenticación y formularios de plantillas de WhatsApp con la API de Meta.',
      ],
      tech: ['React', 'JavaScript', 'Tailwind', 'Meta API'],
      projects: ['feelix-ai'],
    },
    {
      id: 'take-a-leap',
      company: 'Take a Leap',
      roles: [{ title: 'Software Engineer freelance', period: '2025' }],
      location: 'Remoto',
      bullets: [
        'Construí un sitio orientado a contenido, refinando la usabilidad con el dueño en sesiones en vivo.',
        'Alcancé puntajes de Google Lighthouse de 100 en SEO y 94 en Accesibilidad.',
      ],
      tech: ['Next.js', 'Sanity', 'Tailwind'],
      projects: ['take-a-leap'],
    },
    {
      id: 'sinapsis',
      company: 'Sinapsis',
      roles: [{ title: 'Software Engineer', period: 'Feb 2022 – 2025' }],
      location: 'Remoto',
      bullets: [
        'Construí y optimicé productos web y mobile para clientes de viajes, noticias, finanzas, música y marketing.',
        'Trabajé directamente con clientes, diseñadores y equipos de backend en requerimientos y arquitectura; lideré onboardings y pair programming.',
        'Pasé de tareas junior a liderar el desarrollo frontend de dashboards financieros y plataformas multi-sitio.',
      ],
      tech: ['React', 'TypeScript', 'Next.js', 'React Native', 'Sanity', 'Contentful', 'Auth0'],
      projects: ['nicer', 'sinapsis-news', 'sismo', 'srf-convocation', 'srf-youth-services', 'reedy', '1816', 'junglytics', 'trac', 'sinapsis-site'],
    },
  ],
  skills: [
    { group: 'IA y LLMs', items: ['Agentes LLM', 'RAG', 'MCP', 'Skills de agentes', 'OpenAI API', 'Claude', 'Codex', 'Análisis de documentos', 'Visión por computadora'] },
    { group: 'Lenguajes', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'HTML', 'CSS'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'React Native', 'Tailwind', 'Shadcn', 'Material UI', 'Sass'] },
    { group: 'Backend y Cloud', items: ['Node.js', 'Express', 'GraphQL', 'REST', 'Webhooks', 'AWS', 'Firebase', 'Auth0', 'Vercel', 'Railway'] },
    { group: 'Datos', items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Supabase', 'Neon'] },
    { group: 'Testing', items: ['Jest', 'Vitest', 'React Testing Library', 'Playwright'] },
    { group: 'Low-code y CMS', items: ['Mendix', 'Retool', 'Sanity', 'Contentful'] },
  ],
  education: [
    { title: 'Profesorado de Matemática', org: 'Instituto Superior de Profesorado I-28, Corrientes', year: '2016' },
    { title: 'AWS Certified Cloud Practitioner', org: 'Amazon Web Services', year: '2022' },
    { title: 'AWS Partner Accreditation', org: 'Amazon Web Services', year: '2022' },
    { title: 'Bootcamp Full-Stack Development', org: 'Henry', year: '2021' },
    { title: 'Python Developer', org: 'SoloLearn', year: '2026' },
    { title: 'Ethical AI Foundations', org: 'SoloLearn', year: '2026' },
  ],
  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2 · Cambridge FCE' },
    { name: 'Portugués', level: 'Básico' },
  ],
  beyond: [
    'Profesor de matemática: enamorarme de la resolución de problemas fue lo que me llevó a programar. Disfruto enseñar y compartir conocimiento.',
    'Ajedrez, juegos de estrategia, FPS y deportes.',
    'Fútbol, running, ciclismo y gimnasio.',
    'Fanático de la astronomía: uno de mis objetivos es convertirme en astrofotógrafo.',
  ],
};

const PROFILES: Record<Locale, Profile> = { en, es };

export function getProfile(locale: string): Profile {
  return PROFILES[(locale as Locale) in PROFILES ? (locale as Locale) : 'en'];
}
