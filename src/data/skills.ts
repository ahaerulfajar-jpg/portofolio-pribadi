import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export type Skill = {
  name: string;
  icon: string;
};

export type SkillGroup = {
  title: Localized;
  items: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: { id: 'Frontend & UI', en: 'Frontend & UI' },
    items: [
      { name: 'HTML5', icon: 'simple-icons:html5' },
      { name: 'CSS3', icon: 'simple-icons:css3' },
      { name: 'JavaScript', icon: 'simple-icons:javascript' },
      { name: 'Figma', icon: 'simple-icons:figma' },
    ],
  },
  {
    title: { id: 'Backend & Database', en: 'Backend & Database' },
    items: [
      { name: 'PHP 8', icon: 'simple-icons:php' },
      { name: 'MySQL', icon: 'simple-icons:mysql' },
    ],
  },
  {
    title: { id: 'Tools', en: 'Tools' },
    items: [
      { name: 'VS Code', icon: 'simple-icons:visualstudiocode' },
      { name: 'Microsoft Office', icon: 'simple-icons:microsoftoffice' },
    ],
  },
];
