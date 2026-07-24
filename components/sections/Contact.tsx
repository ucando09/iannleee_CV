import { siteConfig } from "@/content/site-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

function iconFor(key: string) {
  const cls = "h-4 w-4";
  switch (key) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden>
          <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.79 1.2 1.79 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.28 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden>
          <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.73v20.53C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.73C24 .78 23.2 0 22.22 0z" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={cls} aria-hidden>
          <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.22-6.82-5.97 6.82H1.66l7.73-8.84L1.24 2.25h6.83l4.72 6.24 5.45-6.24zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64z" />
        </svg>
      );
    default:
      return null;
  }
}

export function Contact() {
  const socials = Object.entries(siteConfig.socials).filter(
    ([, v]) => v && v.href
  );

  return (
    <section id="contact" className="scroll-mt-20 border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="06 / Contact">
          Let&apos;s build something
        </SectionHeading>

        <RevealOnScroll>
          <p className="max-w-xl text-base leading-relaxed text-foreground/70">
            If you&apos;re looking for a technical co-founder — or just want to
            talk shop — the fastest way to reach me is email. I read everything.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="mt-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex items-baseline gap-2 font-mono text-xl font-medium text-foreground transition-colors hover:text-accent sm:text-2xl"
            >
              {siteConfig.email}
              <span className="text-accent transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={150}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {socials.map(([key, link]) => (
              <a
                key={key}
                href={link!.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-accent/50 hover:text-foreground"
              >
                {iconFor(key)}
                {link!.label}
              </a>
            ))}
            <a
              href={siteConfig.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm text-foreground/80 transition-colors hover:border-accent/50 hover:text-foreground"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden
              >
                <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
              </svg>
              Résumé
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
