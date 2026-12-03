import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type Skill = {
  name: string;
  icon: string;
  color: string;
};

export type SkillGroup = {
  title: Localized;
  items: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: { id: 'Frontend & UI', en: 'Frontend & UI' },
    items: [
      { name: 'HTML5', icon: 'simple-icons:html5', color: '#E34F26' },
      { name: 'CSS3', icon: 'simple-icons:css3', color: '#1572B6' },
      { name: 'JavaScript', icon: 'simple-icons:javascript', color: '#F7DF1E' },
      { name: 'Astro', icon: 'simple-icons:astro', color: '#BC52EE' },
      { name: 'Bootstrap', icon: 'simple-icons:bootstrap', color: '#7952B3' },
      { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss', color: '#06B6D4' },
      { name: 'Figma', icon: 'simple-icons:figma', color: '#F24E1E' },
    ],
  },
  {
    title: { id: 'Backend & Database', en: 'Backend & Database' },
    items: [
      { name: 'PHP 8', icon: 'simple-icons:php', color: '#777BB4' },
      { name: 'MySQL', icon: 'simple-icons:mysql', color: '#4479A1' },
    ],
  },
  {
    title: { id: 'Tools', en: 'Tools' },
    items: [
      { name: 'VS Code', icon: 'simple-icons:visualstudiocode', color: '#007ACC' },
      { name: 'Apache', icon: 'simple-icons:apache', color: '#D22128' },
      { name: 'Linux', icon: 'simple-icons:linux', color: '#FCC624' },
      { name: 'OpenCode', icon: 'simple-icons:opencode', color: '#F8FAFC' },
      { name: 'Canva', icon: 'simple-icons:canva', color: '#00C4CC' },
      { name: 'Microsoft Office', icon: 'simple-icons:microsoftoffice', color: '#D83B01' },
    ],
  },
];
