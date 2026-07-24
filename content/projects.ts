import type { Project } from "./types";

// Real projects. `featured: true` cards render first, then by most recent year.
// Add a live demo or repo under `links` to show buttons; add an `image`
// (in /public/images/projects/) for a screenshot. Both optional.

export const projects: Project[] = [
  {
    slug: "banari",
    title: "BANARI",
    description:
      "A virtual try-on wardrobe app. Build a body profile from your measurements, browse real-store outfits with size charts, preview how a look fits you, and save it to your wardrobe. Uses TensorFlow.js pose detection to map clothing onto your body.",
    tags: ["React", "TensorFlow.js", "Pose Detection", "Vite"],
    role: "Solo — design, build, ship",
    links: {},
    featured: true,
    year: 2026,
  },
  {
    slug: "portfolio",
    title: "Portfolio — AI-agent-first finance",
    description:
      "A personal money manager where the AI does the data entry. Tell Claude what you spent in any session and a custom MCP server records it — transactions, budgets, recurring bills, even stock trades. The React app is just for looking: dashboard, charts, phone-friendly.",
    tags: ["MCP Server", "TypeScript", "React", "Recharts", "Zod"],
    role: "Solo builder",
    links: {},
    featured: true,
    year: 2025,
  },
  {
    slug: "tenk",
    title: "tenK — Mastery Tracker",
    description:
      "Track your journey to 10,000 hours of deliberate practice. Log Pomodoro sessions, attach photo diary memos, watch progress fill a GitHub-style heatmap, and compare weekly hours with friends on a leaderboard. Real-time sync across devices.",
    tags: ["React", "Supabase", "Zustand", "TypeScript"],
    role: "Solo builder",
    links: { demo: "https://ten-k-web.vercel.app", repo: "https://github.com/ucando09/tenK" },
    featured: true,
    year: 2025,
  },
  {
    slug: "sprout",
    title: "Sprout — Investing Education",
    description:
      "A mobile app that teaches investing, rebuilt from my earlier web version in React Native + Expo and structured as a monorepo (separate learner and content-admin apps) for App Store and Play Store release. Content lives in Supabase.",
    tags: ["React Native", "Expo", "Supabase", "NativeWind"],
    role: "Solo builder",
    links: {},
    featured: true,
    year: 2025,
  },
  {
    slug: "map-of-math-and-science",
    title: "Map of Math & Science",
    description:
      "An interactive atlas of ideas — a zoomable 3D graph of ~50 concepts across eight fields, plus a historical timeline from Aristotle to gravitational waves, all cross-linked. Every node opens a one-line explainer and a deeper dive that jumps you around the map.",
    tags: ["React", "Three.js", "KaTeX", "Data-viz"],
    role: "Solo builder",
    links: {},
    featured: true,
    year: 2025,
  },
];
