# CV / Portfolio Site — Technical Blueprint

Handoff document for implementation. Produced via a planning session (interview → translation → frontend & infra architecture). This file is the spec — hand it to the coding agent as-is to start building.

---

## 1. Project Brief (translated from client intent)

**Goal:** A personal CV/portfolio site proving the owner is a hands-on technical builder — codes, uses AI heavily in his workflow ("vibe coding"), ships real projects — aimed at potential startup co-founders evaluating him as "the technical guy" on the team.

**Audience:** Non-technical-to-semi-technical potential business co-founders. First impression matters more than feature depth.

**Structure:** Single-page scrolling site (not multi-page). One long page, in-page nav that jump-scrolls to sections:
- Hero (name, tagline, short pitch)
- About / Bio
- Skills / Tech stack
- Projects (cards/grid — description, tech tags, links)
- Achievements / Awards
- Experience (optional/light — include if content exists, easy to omit otherwise)
- Contact (static links only — email, LinkedIn, GitHub — **no contact form**)
- Footer
- "Download Resume" button (PDF), linked from hero and/or nav

**Design direction:** Not flashy, minimalist, clean — but with enough personality/craft to signal technical taste. Subtle scroll-triggered reveal animations only (no particles, no heavy 3D/WebGL). Light/dark theme with manual toggle, defaults to system preference.

**Backend:** None. Fully static — no server, no database, no API routes, no form submission handling. Content lives in typed data files in the repo and updates via redeploy.

**Deployment:** Vercel, free `*.vercel.app` subdomain at launch; custom domain to be added later without downtime.

**Content status:** Client has rough notes, not final copy. Real content population happens in the next session — this blueprint defines the exact data shape so that step is mechanical, not exploratory.

---

## 2. Frontend Architecture

**Framework: Next.js (App Router) on Vercel.** Native Vercel integration (zero-config deploys, preview URLs per push), built-in `next/image`, `next/font`, and Metadata API cover SEO/perf with minimal setup. Chosen over Astro because the page needs client interactivity (theme toggle, scroll reveals, active-section nav highlighting) throughout a single page — React's model fits better than Astro islands. Chosen over plain Vite+React because meta tags, sitemap, and OG image generation would otherwise be hand-rolled. Static output only — no server actions/API routes.

**Styling: Tailwind CSS**, with "not flashy but has taste" translated into concrete tokens:
- Neutral base (zinc/stone grayscale) + **one** accent color used sparingly (links, CTA, active nav state). No gradients, no glassmorphism.
- Type scale: modular 1.25 ratio. A distinct display/mono font for headings (signals technical taste) + clean sans (Inter/Geist) for body, via `next/font` (self-hosted, no layout shift).
- Spacing: 4px base unit, generous section padding (96–160px vertical), content capped ~720–960px wide, lots of whitespace.

**Theme toggle:** `next-themes` (`attribute="class"`, `defaultTheme="system"`) + Tailwind `darkMode: 'class'`. Color tokens as CSS variables in `globals.css` (`:root` / `.dark`). Handles no-flash-on-load + localStorage persistence automatically.

**Scroll animations:** Custom `useInView` hook (native `IntersectionObserver`, fire once, `rootMargin: "-10% 0px"`) driving CSS transitions (`opacity` + `translateY(12px)→0`, ~400ms ease-out, slight stagger per item). Deliberately skips Framer Motion to keep the bundle light. Animate only `transform`/`opacity` (GPU-cheap). Respect `prefers-reduced-motion`.

**Folder structure:**
```
app/
  layout.tsx          # theme provider, fonts, metadata
  page.tsx             # composes all sections in order
  globals.css
  sitemap.ts
  robots.ts
components/
  sections/ (Hero, About, Skills, Projects, Achievements, Experience, Contact, Footer)
  ui/ (ThemeToggle, RevealOnScroll, ProjectCard, NavBar, SectionHeading)
content/
  projects.ts
  achievements.ts
  skills.ts
  site-config.ts       # name, tagline, socials, resumeUrl
  types.ts
lib/
  use-in-view.ts
public/
  resume.pdf
  og-image.png
  favicon.ico
  images/ (profile.jpg, projects/*.png)
```

**Content data layer** — typed TS, not raw JSON, so missing fields fail at compile time instead of silently rendering blank:
```ts
// content/types.ts
export interface Project {
  slug: string; title: string; description: string;
  tags: string[]; role?: string;
  links: { demo?: string; repo?: string };
  image?: string; featured?: boolean; year: number;
}
export interface Achievement {
  title: string; issuer?: string; date: string;
  description?: string; url?: string;
}
```
The next session's job is mostly: turn raw notes into entries in `content/projects.ts` / `content/achievements.ts` / `content/site-config.ts`, flagging any missing field as `// TODO`.

**Resume PDF:** static file at `public/resume.pdf`, linked via `<a href="/resume.pdf" download>`; path referenced from `content/site-config.ts` (`resumeUrl`) so it's swappable without touching components.

**SEO & accessibility:** `metadata` export in `app/layout.tsx` (title, description, canonical URL, OG/Twitter card image, `Person` JSON-LD). Semantic landmarks, skip-to-content link, visible focus rings, AA contrast in both themes, keyboard-operable nav, reduced-motion support.

---

## 3. Content, Infra & Deployment Architecture

**Content management:** Typed content files in-repo, no CMS — matches the "no backend" decision and the small content volume of a one-page site. `content/site.ts` exports `bio`, `skills[]`, `projects[]`, `achievements[]`, `experience[]`, `links`, `resumeUrl`, validated against `types.ts`. When the client hands over raw notes, the coding agent maps them into this schema and flags gaps inline (`// TODO: confirm dates`) rather than guessing.

**Asset pipeline:**
- `public/images/profile.jpg` (source ≥1200px) + `public/images/projects/*` (source ≤1600px wide) — served via `next/image` for automatic resize/WebP/AVIF, no manual CDN needed (Vercel's Image Optimization covers it on the free tier).
- `public/favicon.ico` + `public/icons/` (apple-touch-icon, favicon-32/16, `site.webmanifest`) generated once from a single logo/initial mark.
- `public/resume.pdf` under ~1–2MB; consider a versioned filename (`resume-2026.pdf`) if it'll be swapped often, kept consistent so links don't break.

**Deployment & CI:** GitHub repo connected to Vercel's native Git integration — push to `main` deploys to production, every PR/branch gets a preview URL automatically. No custom CI config needed (`next build` is the build step). **No environment variables required** — static site, no secrets; leave the Vercel env panel empty. Solo project, so direct-to-main is fine; rollback is one click via Vercel's deployment history.

**Domain plan:** Launch on the free `*.vercel.app` subdomain. Later, for a custom domain: buy it (Namecheap/Cloudflare) → add it in Vercel project settings → Vercel issues DNS records → add those at the registrar → Vercel auto-provisions SSL. Zero downtime; the old `vercel.app` URL keeps working in parallel.

**SEO & social sharing:** One static Open Graph image (`public/og-image.png`, 1200×630) referenced in `openGraph`/`twitter` metadata (`summary_large_image`) — this is what makes the link look good when shared with a co-founder over Slack/email/text. `app/robots.ts` and `app/sitemap.ts` generate both trivially for a one-URL site.

**Analytics:** `@vercel/analytics` (free tier) — one-line integration, cookie-free, gives page views and referrers in the Vercel dashboard. Enough to answer "did they actually open the link." Skip Google Analytics — heavier and unnecessary here.

**Performance targets:** Lighthouse (mobile) ≥ 95 across Performance/Accessibility/Best Practices/SEO; LCP < 1.5s, CLS < 0.05, minimal JS payload.

**Future upgrade path (do not build now, just noted for later):**
- *Contact form:* one Vercel Serverless/Edge Function (`/api/contact`) + Resend for email delivery (or Formspree as a zero-code alternative) — adds a single `RESEND_API_KEY` env var, no database.
- *Non-developer content editing:* swap the typed content files for Notion-as-CMS (client edits a Notion page, site fetches via the Notion API at build time) — same content schema, so migration is low-effort.

---

## 4. Open Items for the Next Session

- Raw notes → structured content: bio text, project list (with links), achievements/awards list, skills list, resume PDF file, profile photo.
- Confirm accent color and heading font (or let the coding agent propose one against the "neutral + one accent, technical-but-clean" brief above).
- Decide whether "Experience" section is included or dropped based on what content actually exists.

## 5. Critical Files to Scaffold First
- `app/layout.tsx` — theme provider, fonts, metadata
- `app/page.tsx` — section composition
- `content/types.ts`, `content/projects.ts`, `content/achievements.ts`, `content/site-config.ts`
- `components/ui/RevealOnScroll.tsx`, `lib/use-in-view.ts`
- `app/sitemap.ts`, `app/robots.ts`
- `public/resume.pdf`, `public/og-image.png`, `public/favicon.ico`
