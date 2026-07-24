import type { ExperienceItem } from "./types";

// EDIT ME. Optional section (toggle via siteConfig.sections.experience). Keep it
// light — this is a founder-facing CV, not a corporate resume.

export const experience: ExperienceItem[] = [
  {
    role: "Independent Builder", // TODO
    org: "Self-directed",
    start: "2023",
    end: "Present",
    summary:
      "Design, build, and ship web products end-to-end — using AI to move at the pace of a small team.",
    highlights: [
      "Shipped 6+ products from idea to live URL, several with real users.",
      "Adopted an AI-first workflow (agentic coding, prompt-driven scaffolding) to cut build time dramatically.",
    ],
  },
  {
    role: "Software Engineer", // TODO
    org: "A Startup",
    start: "2021",
    end: "2023",
    summary:
      "Full-stack engineer on a small product team; owned features from spec to production.",
    highlights: [
      "Built and maintained core product features used by thousands of users.",
      "Set up CI/CD and cut deploy time from hours to minutes.",
    ],
  },
];
