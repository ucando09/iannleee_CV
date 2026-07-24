import type { Achievement } from "./types";

// EDIT ME. Awards, milestones, recognitions. Keep them concrete and dated.
// Delete any you can't back up — an empty-but-honest list beats a padded one.

export const achievements: Achievement[] = [
  {
    title: "1st place — AI Builders Hackathon", // TODO
    issuer: "Some Hackathon",
    date: "2025",
    description:
      "Built and demoed a working AI product in 24 hours; judged best overall out of 40 teams.",
    url: "https://example.com", // TODO or remove
  },
  {
    title: "10k+ users on a side project", // TODO
    date: "2025",
    description: "Grew a solo-built tool past 10,000 users with zero marketing spend.",
  },
  {
    title: "Open-source: 800+ GitHub stars", // TODO
    date: "2024",
    description: "Maintained a developer tool that crossed 800 stars and 30 contributors.",
    url: "https://github.com/your-handle",
  },
];
