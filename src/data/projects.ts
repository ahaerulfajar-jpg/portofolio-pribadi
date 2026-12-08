import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type Project = {
  slug: string;
  title: Localized;
  org: Localized;
  description: Localized;
  tags: string[];
  year: string;
  demo?: string;
  repo?: string;
  cover: string;
};

export const projects: Project[] = [
  {
    slug: 'rental-mobil-simpati-trans',
    title: {
      id: 'Website Rental Mobil',
      en: 'Car Rental Website',
    },
    org: {
      id: 'CV. Simpati Trans Makassar',
      en: 'CV. Simpati Trans Makassar',
    },
    description: {
      id: 'Website profil perusahaan dan sistem operasional rental mobil dengan katalog armada yang responsif, serta backend untuk pengelolaan data kendaraan, administrasi layanan, dan monitoring operasional harian.',
      en: 'A corporate profile and car rental operations website with a responsive fleet catalog, plus a backend for vehicle data, service administration, and daily operational monitoring.',
    },
    tags: ['PHP 8', 'MySQL', 'Responsive UI'],
    year: '2025–2026',
    demo: 'https://simpatitransmakassar.com/',
    repo: 'https://github.com/ahaerulfajar-jpg/rental_mobil2',
    cover: '/images/projects/rental-mobil.webp',
  },
  {
    slug: 'modul-pembelajaran-pjok',
    title: {
      id: 'Website Modul Pembelajaran',
      en: 'Learning Module Website',
    },
    org: {
      id: 'UPT SPF SMP Negeri 47 Makassar',
      en: 'UPT SPF SMP Negeri 47 Makassar',
    },
    description: {
      id: 'Platform perpustakaan digital materi PJOK yang menyatukan modul ajar PDF dan video pembelajaran YouTube untuk siswa kelas VII–IX, dilengkapi panel admin dan guru.',
      en: 'A digital library platform for PE learning materials that combines PDF teaching modules and YouTube videos for grades VII–IX, complete with admin and teacher panels.',
    },
    tags: ['PHP', 'MySQL', 'PDF', 'YouTube'],
    year: '2025–2026',
    demo: 'https://dsportlib.page.gd/',
    repo: 'https://github.com/ahaerulfajar-jpg/d-sport-lib',
    cover: '/images/projects/modul-pembelajaran.webp',
  },
];
