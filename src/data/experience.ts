import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type TimelineType = 'work' | 'education' | 'certification';

export type TimelineItem = {
  type: TimelineType;
  period: Localized;
  title: Localized;
  org: Localized;
  description: Localized;
};

export const timeline: TimelineItem[] = [
  {
    type: 'education',
    period: { id: '2021 — 2026', en: '2021 — 2026' },
    title: {
      id: 'S1 Teknik Informatika dan Komputer',
      en: 'B.Sc. in Informatics & Computer Engineering',
    },
    org: {
      id: 'Universitas Negeri Makassar',
      en: 'Universitas Negeri Makassar',
    },
    description: {
      id: 'Lulus dengan IPK 3,57 (Sangat Memuaskan). Fokus pada pengembangan web, perancangan antarmuka, dan pengelolaan basis data.',
      en: 'Graduated with a GPA of 3.57 (Very Satisfactory). Focused on web development, interface design, and database management.',
    },
  },
  {
    type: 'certification',
    period: { id: 'Agustus 2026', en: 'August 2026' },
    title: {
      id: 'TOEFL (Test of English as a Foreign Language)',
      en: 'TOEFL (Test of English as a Foreign Language)',
    },
    org: {
      id: 'Golden English',
      en: 'Golden English',
    },
    description: {
      id: 'Sertifikasi kemampuan bahasa Inggris untuk mendukung komunikasi profesional dan kerja tim lintas bahasa.',
      en: 'English proficiency certification supporting professional communication and cross-language teamwork.',
    },
  },
];
