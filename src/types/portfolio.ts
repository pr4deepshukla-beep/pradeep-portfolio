export interface NavItem {
  id: string;
  label: string;
}

export interface SocialLink {
  name: string;
  href: string;
  kind: "linkedin" | "email" | "resume";
  ariaLabel: string;
}

export interface AboutSegment {
  text: string;
  highlight?: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  location?: string;
  summary?: string;
  bullets?: string[];
  tags: string[];
}

export type ProjectVisualization =
  | {
      type: "before-after";
      metricLabel: string;
      unit: string;
      before: number;
      after: number;
      deltaLabel: string;
      subNote?: string;
    }
  | {
      type: "indexed-bars";
      baselineLabel: string;
      series: {
        name: string;
        value: number;
        deltaLabel: string;
      }[];
    }
  | {
      type: "manpower-split";
      items: {
        company: string;
        headline: string;
        detail: string;
        before?: number;
        after?: number;
      }[];
    }
  | {
      type: "hood-optimization";
      unit: string;
      before: number;
      after: number;
      deltaLabel: string;
      projectsCompleted: number;
    }
  | {
      type: "greenfield-flow";
      stages: string[];
      models: string[];
    };

export interface ProjectItem {
  id: string;
  title: string;
  company: string;
  description: string;
  highlights: string[];
  tags: string[];
  visualization: ProjectVisualization;
}

export interface ExpertiseCategory {
  id: string;
  category: string;
  items: string[];
}

export interface AwardItem {
  id: string;
  year: string;
  title: string;
  detail: string;
  kind: "gold" | "kaizen";
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    tagline: string;
    location?: string;
    email?: string;
    linkedinUrl: string;
    resumeUrl?: string | null;
  };
  navigation: NavItem[];
  about: AboutSegment[][];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  expertise: ExpertiseCategory[];
  awards: AwardItem[];
  education: string;
  languages: LanguageItem[];
  trainingAttended: string[];
  contact: {
    heading: string;
    description: string;
  };
  footer: {
    attributionPrefix: string;
    inspiredByName: string;
    inspiredByUrl: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}
