import type { ExperienceItem } from "./types";

// Experience timeline (most recent first). Education is included here per the
// single-timeline layout — there's no separate Education section.

export const experience: ExperienceItem[] = [
  {
    role: "Independent Builder / Vibe Coder",
    org: "Self-directed",
    start: "2025",
    end: "Present",
    summary:
      "Design, build, and ship web products end-to-end using an AI-first ('vibe coding') workflow.",
    highlights: [
      "Built 10+ web apps solo — from idea to deployed URL — with AI in the loop across the whole build.",
      "Currently building a curriculum-map tool to share with fellow students.",
    ],
  },
  {
    role: "B.S. Electrical & Electronic Engineering",
    org: "Chung-Ang University",
    start: "2026",
    end: "Present",
    summary:
      "Switched into EEE to go deeper on the technical and hardware side of building.",
  },
  {
    role: "Research Team Lead",
    org: "Undergraduate Economics Research Team, Chung-Ang University",
    start: "2025",
    end: "2025",
    summary:
      "Led an all-undergraduate team through an empirical research project end-to-end.",
    highlights: [
      "Directed the research and ran the data analysis on large housing/rent datasets.",
      "Presented the results at National Taiwan University (Dec 2025); 3rd place in the department forum.",
    ],
  },
  {
    role: "B.S. Economics",
    org: "Chung-Ang University",
    start: "2025",
    end: "2026",
    summary:
      "Started in Economics — foundation in statistics, econometrics, and empirical data analysis.",
  },
];
