import type { SkillGroup } from "./types";

// EDIT ME. Group the tech you actually reach for. Keep it honest and scannable —
// a co-founder skims this, they don't audit it.

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML/CSS"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Zustand", "Framer Motion"],
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "PostgreSQL", "Prisma", "REST", "Redis"],
  },
  {
    category: "AI in the loop",
    items: [
      "Claude Code",
      "Prompt engineering",
      "RAG",
      "OpenAI / Anthropic APIs",
      "Agentic workflows",
    ],
  },
  {
    category: "Infra & Tooling",
    items: ["Vercel", "Docker", "GitHub Actions", "Cloudflare", "Git"],
  },
];
