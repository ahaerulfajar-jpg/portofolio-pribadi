import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type Project = {
  slug: string;
  title: Localized;
  description: Localized;
  tags: string[];
  year: string;
  demo: string;
  repo: string;
  cover: string;
};

export const projects: Project[] = [
  {
    slug: 'neon-dashboard',
    title: {
      id: 'Neon Dashboard',
      en: 'Neon Dashboard',
    },
    description: {
      id: 'Dashboard analitik real-time dengan grafik interaktif, mode gelap, dan tata letak yang sepenuhnya responsif.',
      en: 'A real-time analytics dashboard with interactive charts, dark mode, and a fully responsive layout.',
    },
    tags: ['Astro', 'TypeScript', 'Chart.js'],
    year: '2025',
    demo: '#',
    repo: '#',
    cover: '/images/projects/neon-dashboard.svg',
  },
  {
    slug: 'aurora-commerce',
    title: {
      id: 'Aurora Commerce',
      en: 'Aurora Commerce',
    },
    description: {
      id: 'Storefront e-commerce modern dengan checkout mulus, pencarian instan, dan skor performa Lighthouse 100.',
      en: 'A modern e-commerce storefront with a seamless checkout, instant search, and a perfect Lighthouse performance score.',
    },
    tags: ['Next.js', 'Tailwind', 'Stripe'],
    year: '2024',
    demo: '#',
    repo: '#',
    cover: '/images/projects/aurora-commerce.svg',
  },
  {
    slug: 'pulse-notes',
    title: {
      id: 'Pulse Notes',
      en: 'Pulse Notes',
    },
    description: {
      id: 'Aplikasi catatan markdown offline-first dengan pencarian cepat, tag, dan sinkronisasi lokal.',
      en: 'An offline-first markdown note-taking app with fast search, tags, and local sync.',
    },
    tags: ['React', 'Vite', 'IndexedDB'],
    year: '2024',
    demo: '#',
    repo: '#',
    cover: '/images/projects/pulse-notes.svg',
  },
  {
    slug: 'orbit-ui',
    title: {
      id: 'Orbit UI',
      en: 'Orbit UI',
    },
    description: {
      id: 'Design system dan pustaka komponen aksesibel dengan dokumentasi interaktif serta tema yang bisa dikustomisasi.',
      en: 'An accessible design system and component library with interactive docs and customizable theming.',
    },
    tags: ['TypeScript', 'CSS', 'Storybook'],
    year: '2023',
    demo: '#',
    repo: '#',
    cover: '/images/projects/orbit-ui.svg',
  },
];
