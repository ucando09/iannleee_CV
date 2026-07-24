import type { Project } from "./types";

// EDIT ME. These are placeholder projects to show the layout. Replace with real
// ones. `featured: true` projects render first. Add an `image` (put the file in
// /public/images/projects/) for a richer card; it's optional.

export const projects: Project[] = [
  {
    slug: "shipfast-ai",
    title: "ShipFast AI", // TODO: real project name
    description:
      "An AI pair-builder that turns a plain-English spec into a deployed web app — scaffolds the repo, wires the database, and opens a preview URL. Built solo in a weekend to prove how far vibe coding can go.",
    tags: ["Next.js", "Anthropic API", "Vercel"],
    role: "Solo — design, build, deploy",
    links: { demo: "https://example.com", repo: "https://github.com/your-handle/shipfast-ai" }, // TODO
    featured: true,
    year: 2025,
  },
  {
    slug: "readme-radar",
    title: "Readme Radar", // TODO
    description:
      "A tool that scores and rewrites GitHub READMEs for clarity using an LLM, with a live diff view. Reached the front page of a dev community and 1k+ repos scanned in the first month.",
    tags: ["React", "Node.js", "OpenAI API", "Cloudflare Workers"],
    role: "Solo builder",
    links: { demo: "https://example.com", repo: "https://github.com/your-handle/readme-radar" }, // TODO
    featured: true,
    year: 2025,
  },
  {
    slug: "budget-loop",
    title: "BudgetLoop", // TODO
    description:
      "A personal-finance tracker with a natural-language input box — type 'lunch 12k' and it categorizes, stores, and charts the spend. Real users, real retention.",
    tags: ["Next.js", "PostgreSQL", "Prisma", "Recharts"],
    role: "Full-stack",
    links: { repo: "https://github.com/your-handle/budgetloop" }, // TODO
    featured: false,
    year: 2024,
  },
  {
    slug: "standup-bot",
    title: "Standup Bot", // TODO
    description:
      "A Slack bot that collects async standups, summarizes blockers with an LLM, and posts a digest. Used daily by a 12-person team.",
    tags: ["TypeScript", "Slack API", "Anthropic API", "Docker"],
    role: "Solo builder",
    links: { repo: "https://github.com/your-handle/standup-bot" }, // TODO
    featured: false,
    year: 2024,
  },
];
