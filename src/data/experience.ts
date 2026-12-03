import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type TimelineType = 'work' | 'education' | 'certification';

export type TimelineItem = {
  type: TimelineType;
  period: Localized;
  title: Localized;
  org: Localized;
  description: Localized;
  credentialId?: string;
  result?: Localized;
  file?: string;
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
    period: { id: '31 Agustus 2026', en: 'August 31, 2026' },
    title: {
      id: 'GEEPT (Golden English English Proficiency Test)',
      en: 'GEEPT (Golden English English Proficiency Test)',
    },
    org: {
      id: 'Golden English',
      en: 'Golden English',
    },
    description: {
      id: 'Sertifikasi kemampuan bahasa Inggris sebagai bukti komunikasi profesional. Total skor 520 (Section 1: 35, Section 2: 58, Section 3: 63) dan berlaku hingga 31 Agustus 2027.',
      en: 'English proficiency certification demonstrating professional communication. Total score 520 (Section 1: 35, Section 2: 58, Section 3: 63), valid until August 31, 2027.',
    },
    credentialId: 'GE.EPT.02B.80641',
    result: {
      id: 'Total 520 · S1 35 · S2 58 · S3 63',
      en: 'Total 520 · S1 35 · S2 58 · S3 63',
    },
    file: '/certificates/GEEPT_Certificate.pdf',
  },
];
