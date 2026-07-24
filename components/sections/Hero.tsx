import { siteConfig } from "@/content/site-config";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center px-6 pt-16"
    >
      <div className="mx-auto w-full max-w-5xl">
        <div className="max-w-3xl">
          {/* Availability pill */}
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 font-mono text-xs text-foreground/60 opacity-0 animate-[fade-up_0.5s_ease-out_0.05s_forwards]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Currently building and researching
          </p>

          <h1 className="font-mono text-4xl font-semibold leading-[1.05] tracking-tight text-foreground opacity-0 animate-[fade-up_0.5s_ease-out_0.15s_forwards] sm:text-6xl">
            {siteConfig.name}
          </h1>

          <p className="mt-4 text-xl font-medium text-foreground/80 opacity-0 animate-[fade-up_0.5s_ease-out_0.25s_forwards] sm:text-2xl">
            {siteConfig.role}
            <span className="text-accent"> — </span>
            {siteConfig.tagline}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground/65 opacity-0 animate-[fade-up_0.5s_ease-out_0.35s_forwards]">
            {siteConfig.pitch}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 opacity-0 animate-[fade-up_0.5s_ease-out_0.45s_forwards]">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              See what I've built
            </a>
            <a
              href={siteConfig.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/50"
            >
              Download résumé
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-foreground/30 transition-colors hover:text-accent sm:block"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5 animate-bounce"
          aria-hidden
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </a>
    </section>
  );
}
