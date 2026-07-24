import type { SiteConfig } from "./types";

// ─────────────────────────────────────────────────────────────────────────────
// EDIT ME. This is the single source of truth for identity, links, and the
// hero pitch. Everything marked `// TODO` is placeholder copy — replace it with
// the real thing before launch.
// ─────────────────────────────────────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  name: "Ian Lee", // TODO: confirm full name / preferred display name
  initials: "IL",
  role: "Technical Builder & Vibe Coder",
  tagline: "I ship real products — with AI in the loop, end to end.",
  pitch:
    "I'm the technical half of a founding team: I take a rough idea and turn it into a shipped, working product fast. I code across the stack, lean heavily on AI to move quicker, and care about the details that make software feel trustworthy. Looking for a co-founder to build something people actually use.", // TODO: refine pitch
  location: "Seoul, South Korea", // TODO: confirm location (or remove)
  email: "iannleee@naver.com", // TODO: confirm contact email
  resumeUrl: "/resume.pdf", // swap the file in /public to update
  siteUrl: "https://iannleeecv.vercel.app", // live deploy URL — feeds SEO canonical, sitemap, robots, OG
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/your-handle", // TODO
      handle: "@your-handle",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/your-handle", // TODO
      handle: "in/your-handle",
    },
    x: {
      label: "X",
      href: "https://x.com/your-handle", // TODO — delete this block if unused
      handle: "@your-handle",
    },
  },
  sections: {
    // Flip to false to drop the Experience section entirely (blueprint §4).
    experience: true,
  },
};
