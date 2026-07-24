import type { SiteConfig } from "./types";

// Single source of truth for identity, links, and the hero pitch.

export const siteConfig: SiteConfig = {
  name: "Ian Lee",
  initials: "IL",
  role: "Builder & Researcher",
  tagline:
    "I build products by coding with AI, and I build & research because I love it: EEE, physics, math.",
  pitch:
    "I'm an Electrical & Electronic Engineering undergrad at Chung-Ang University, and I like making things. I lean on AI to build fast — web and mobile apps, tools, little experiments — and I care about the craft that makes software feel right. Outside of shipping, I dig into the stuff I find genuinely fun: electronics, physics, and math. This site is a running snapshot of what I've built and what I'm exploring.",
  location: "Seoul, South Korea",
  email: "iannleee@naver.com",
  resumeUrl: "/resume.pdf",
  siteUrl: "https://iannleeecv.vercel.app",
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/ucando09",
      handle: "@ucando09",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/ian-lee-604b55351/",
      handle: "Ian Lee",
    },
    x: {
      label: "X",
      href: "https://x.com/1anleeee",
      handle: "@1anleeee",
    },
  },
  sections: {
    experience: true,
  },
};
