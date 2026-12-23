export type SkillCategory = 'Frontend' | '3D & Motion' | 'Backend' | 'Design' | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: number; // 0-100
  note: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  description: string;
  impact: string;
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
  accent: string;
}

export interface JourneyItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlight: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  detail: string;
  metric?: string;
}

export interface SocialLinks {
  linkedin: string;
  github: string;
  instagram: string;
  email: string;
  website?: string;
}

export interface PortfolioData {
  name: string;
  displayFirstName: string;
  role: string;
  tagline: string;
  location: string;
  availability: string;
  greetingBubble: string;
  introHeading: string;
  introParagraphs: string[];
  letterSignoff: string;
  quickFacts: { label: string; value: string }[];
  philosophyQuote: string;
  accentTheme: 'cyan' | 'emerald' | 'violet' | 'amber';
  characterPreset: 'coral' | 'teal' | 'sunset' | 'indigo';
  skills: SkillItem[];
  projects: ProjectItem[];
  journey: JourneyItem[];
  achievements: AchievementItem[];
  socials: SocialLinks;
}

export interface DepthLayerSpec {
  id: string;
  index: number;
  zoneName: string;
  scientificName: string;
  title: string;
  subtitle: string;
  depthStartFt: number;
  depthEndFt: number;
  tempF: string;
  pressureAtm: string;
  species: string[];
  bgHex: string;
  accentHex: string;
  lightLevel: number; // 1 = bright sunlit, 0 = pitch dark
}
