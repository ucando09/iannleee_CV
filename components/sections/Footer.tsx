import { siteConfig } from "@/content/site-config";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-foreground/40">
          © {year} {siteConfig.name}
        </p>
        <p className="font-mono text-xs text-foreground/40">
          Built with Next.js &amp; Tailwind · deployed on Vercel
        </p>
        <a
          href="#top"
          className="font-mono text-xs text-foreground/40 transition-colors hover:text-accent"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
