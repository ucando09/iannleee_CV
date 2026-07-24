// Content data model. Everything the page renders is typed here so a missing
// field fails at compile time instead of silently rendering blank. To populate
// real content, edit the *.ts files in this folder — the components read from
// them and never hard-code copy.

export interface Project {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  role?: string;
  links: { demo?: string; repo?: string };
  image?: string;
  featured?: boolean;
  year: number;
}

export interface Achievement {
  title: string;
  issuer?: string;
  date: string; // human-readable, e.g. "2025" or "Mar 2025"
  description?: string;
  url?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  start: string; // e.g. "2023"
  end: string; // e.g. "Present"
  summary: string;
  highlights?: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface SiteConfig {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  pitch: string;
  location?: string;
  email: string;
  resumeUrl: string;
  siteUrl: string;
  socials: {
    github?: SocialLink;
    linkedin?: SocialLink;
    x?: SocialLink;
  };
  /** Toggle whole sections on/off depending on whether content exists. */
  sections: {
    experience: boolean;
  };
}
