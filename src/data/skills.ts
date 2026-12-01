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
    title: { id: 'Frontend', en: 'Frontend' },
    items: [
      { name: 'HTML5', icon: 'simple-icons:html5' },
      { name: 'CSS3', icon: 'simple-icons:css3' },
      { name: 'JavaScript', icon: 'simple-icons:javascript' },
      { name: 'TypeScript', icon: 'simple-icons:typescript' },
      { name: 'React', icon: 'simple-icons:react' },
      { name: 'Astro', icon: 'simple-icons:astro' },
      { name: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
      { name: 'Next.js', icon: 'simple-icons:nextdotjs' },
    ],
  },
  {
    title: { id: 'Tools & Platform', en: 'Tools & Platform' },
    items: [
      { name: 'Git', icon: 'simple-icons:git' },
      { name: 'GitHub', icon: 'simple-icons:github' },
      { name: 'Vite', icon: 'simple-icons:vite' },
      { name: 'Node.js', icon: 'simple-icons:nodedotjs' },
      { name: 'npm', icon: 'simple-icons:npm' },
      { name: 'Docker', icon: 'simple-icons:docker' },
      { name: 'VS Code', icon: 'simple-icons:visualstudiocode' },
    ],
  },
  {
    title: { id: 'Desain & Kolaborasi', en: 'Design & Collaboration' },
    items: [
      { name: 'Figma', icon: 'simple-icons:figma' },
      { name: 'Framer', icon: 'simple-icons:framer' },
      { name: 'Notion', icon: 'simple-icons:notion' },
      { name: 'Slack', icon: 'simple-icons:slack' },
    ],
  },
];
