import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export const site = {
  name: 'Nama Anda',
  initials: 'NA',
  role: {
    id: 'Frontend Developer',
    en: 'Frontend Developer',
  } as Localized,
  email: 'hello@example.com',
  location: {
    id: 'Jakarta, Indonesia',
    en: 'Jakarta, Indonesia',
  } as Localized,
  availability: {
    id: 'Terbuka untuk peluang baru',
    en: 'Open to new opportunities',
  } as Localized,
  cv: '/cv.pdf',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/username',
      icon: 'simple-icons:github',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/username',
      icon: 'simple-icons:linkedin',
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com/username',
      icon: 'simple-icons:instagram',
    },
  ],
  stats: {
    projects: 12,
    years: 3,
    tech: 15,
  },
};
