# CV / Portfolio Site

A single-page, static CV/portfolio site — built to the spec in [`BLUEPRINT.md`](./BLUEPRINT.md).
Next.js (App Router) · Tailwind CSS v4 · next-themes · Geist fonts · Vercel-ready.

Minimalist, neutral base + one teal accent, light/dark toggle (defaults to system),
subtle scroll-reveal animations (IntersectionObserver, no animation library),
`prefers-reduced-motion` respected, SEO + OG image + sitemap/robots out of the box.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content — this is the only place you touch

All copy lives in typed files under [`content/`](./content). No copy is hard-coded
in components, so the fields are type-checked at build time. Anything marked
`// TODO` is placeholder — replace it.

| File | What it holds |
| --- | --- |
| `content/site-config.ts` | Name, role, tagline, pitch, email, social links, `resumeUrl`, `siteUrl`, section toggles |
| `content/projects.ts` | Project cards (title, description, tags, links, year, `featured`, optional `image`) |
| `content/achievements.ts` | Awards / milestones |
| `content/skills.ts` | Skill groups |
| `content/experience.ts` | Work history (optional — toggle with `siteConfig.sections.experience`) |
| `content/types.ts` | The shapes everything above must satisfy |

Other swaps:
- **Résumé PDF** → replace `public/resume.pdf` (keep the filename; `resumeUrl` points at it).
- **Project images** → drop files in `public/images/projects/` and set `image: "/images/projects/foo.png"` on a project.
- **Accent color / theme** → the two `--accent` values in `app/globals.css`.
- **Favicon** → `app/icon.svg`. **OG card** → `app/opengraph-image.tsx` (generated, no binary asset).

Before launch, set `siteConfig.siteUrl` to the real deploy URL — SEO canonical, sitemap, robots, and OG tags all read from it.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import it in Vercel — zero config, the build command is `next build`.
3. Every push to `main` deploys to production; every PR gets a preview URL.
4. No environment variables required — this is a fully static site with no backend or database.
