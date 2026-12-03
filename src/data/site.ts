import type { Lang } from '../i18n/ui';
import { skillGroups } from './skills';

type Localized = Record<Lang, string>;

export const site = {
  name: 'A. Haerul Fajar S.',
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
  learning: ['TypeScript', 'Next.js', 'Laravel'],
  timezone: 'WITA (UTC+8)',
  now: {
    building: {
      id: 'Portfolio pribadi & D-SPORT LIB',
      en: 'Personal portfolio & D-SPORT LIB',
    } as Localized,
    lookingFor: {
      id: 'Web Developer — full-time / remote',
      en: 'Web Developer — full-time / remote',
    } as Localized,
  },
  languages: [
    {
      name: { id: 'Indonesia', en: 'Indonesian' } as Localized,
      level: { id: 'Native', en: 'Native' } as Localized,
    },
    {
      name: { id: 'Inggris', en: 'English' } as Localized,
      level: { id: 'Profesional · GEEPT 520', en: 'Professional · GEEPT 520' } as Localized,
    },
  ],
  photo: {
    src: '/images/profile/portrait.webp',
    srcset: '/images/profile/portrait-600.webp 600w, /images/profile/portrait.webp 900w',
  },
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/ahaerulfajar-jpg',
      icon: 'simple-icons:github',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/andhrlfjr/',
      icon: 'simple-icons:instagram',
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/6285956497546',
      icon: 'simple-icons:whatsapp',
    },
    {
      label: 'Gmail',
      href: 'mailto:ahaerulfajar@gmail.com',
      icon: 'simple-icons:gmail',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/haerul-fajar-897002413/',
      icon: 'simple-icons:linkedin',
    },
  ],
  stats: {
    projects: 2,
    gpa: {
      id: '3,57',
      en: '3.57',
    } as Localized,
    tech: skillGroups.reduce((total, group) => total + group.items.length, 0),
  },
};
