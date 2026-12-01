import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type TimelineType = 'work' | 'education';

export type TimelineItem = {
  type: TimelineType;
  period: Localized;
  title: Localized;
  org: Localized;
  description: Localized;
};

export const timeline: TimelineItem[] = [
  {
    type: 'work',
    period: { id: '2023 — Sekarang', en: '2023 — Present' },
    title: { id: 'Frontend Developer', en: 'Frontend Developer' },
    org: { id: 'Freelance & Remote', en: 'Freelance & Remote' },
    description: {
      id: 'Membangun landing page, dashboard, dan aplikasi web untuk klien di berbagai industri dengan fokus pada performa dan aksesibilitas.',
      en: 'Building landing pages, dashboards, and web apps for clients across industries with a focus on performance and accessibility.',
    },
  },
  {
    type: 'work',
    period: { id: '2022 — 2023', en: '2022 — 2023' },
    title: { id: 'Frontend Developer', en: 'Frontend Developer' },
    org: { id: 'Studio Digital Nusantara', en: 'Nusantara Digital Studio' },
    description: {
      id: 'Mengembangkan antarmuka produk SaaS bersama tim desain dan backend, serta membangun komponen UI yang dapat digunakan ulang.',
      en: 'Developed SaaS product interfaces alongside design and backend teams, and built reusable UI components.',
    },
  },
  {
    type: 'work',
    period: { id: '2021 — 2022', en: '2021 — 2022' },
    title: { id: 'Web Developer Intern', en: 'Web Developer Intern' },
    org: { id: 'Kreasi Web Agency', en: 'Kreasi Web Agency' },
    description: {
      id: 'Membantu pembuatan website company profile dan toko online, mulai dari implementasi desain hingga optimasi SEO dasar.',
      en: 'Helped build company profile and online store websites, from design implementation to basic SEO optimization.',
    },
  },
  {
    type: 'education',
    period: { id: '2018 — 2022', en: '2018 — 2022' },
    title: { id: 'S1 Teknik Informatika', en: 'B.Sc. in Computer Science' },
    org: { id: 'Universitas Contoh', en: 'Example University' },
    description: {
      id: 'Mempelajari rekayasa perangkat lunak, basis data, dan interaksi manusia-komputer. Aktif di komunitas developer kampus.',
      en: 'Studied software engineering, databases, and human-computer interaction. Active in the campus developer community.',
    },
  },
];
