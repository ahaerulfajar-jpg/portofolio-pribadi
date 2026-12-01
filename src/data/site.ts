import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export const site = {
  name: 'A. Haerul Fajar S.',
  initials: 'AH',
  role: {
    id: 'Web Developer',
    en: 'Web Developer',
  } as Localized,
  email: 'ahaerulfajar@gmail.com',
  phone: '+62 859-5649-7546',
  whatsapp: 'https://wa.me/6285956497546',
  location: {
    id: 'Sinjai Selatan, Sulawesi Selatan',
    en: 'South Sinjai, South Sulawesi, Indonesia',
  } as Localized,
  availability: {
    id: 'Terbuka untuk peluang baru',
    en: 'Open to new opportunities',
  } as Localized,
  cv: '/cv.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/ahaerulfajar-jpg',
      icon: 'simple-icons:github',
    },
  ],
  stats: {
    projects: 2,
    gpa: {
      id: '3,57',
      en: '3.57',
    } as Localized,
    tech: 8,
  },
};
