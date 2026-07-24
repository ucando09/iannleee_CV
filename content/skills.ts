import type { SkillGroup } from "./types";

// Grouped by what I actually reach for. Trim anything you wouldn't want to be
// asked about in an interview.

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS"],
  },
  {
    category: "Web",
    items: ["React", "Next.js", "Tailwind CSS", "Vite", "Zustand", "Framer Motion"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Expo", "NativeWind"],
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "Supabase", "PostgreSQL", "Express", "Zod"],
  },
  {
    category: "AI in the loop",
    items: ["Claude Code", "MCP servers", "Prompt engineering", "TensorFlow.js", "Agentic workflows"],
  },
  {
    category: "Data-viz & Research",
    items: ["Three.js", "KaTeX", "Empirical analysis", "Econometrics", "Big-data handling"],
  },
  {
    category: "Tooling",
    items: ["Vercel", "Git", "GitHub"],
  },
];
