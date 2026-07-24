import { achievements } from "@/content/achievements";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

function ExternalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3.5 w-3.5"
      aria-hidden
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-t border-border px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="04 / Signals">
          Achievements &amp; recognition
        </SectionHeading>

        <ol className="space-y-px">
          {achievements.map((a, i) => (
            <RevealOnScroll as="li" key={`${a.title}-${i}`} delay={i * 50}>
              <div className="group grid grid-cols-[auto_1fr] gap-x-6 border-t border-border py-6 first:border-t-0 sm:grid-cols-[7rem_1fr]">
                <div className="pt-0.5 font-mono text-sm text-foreground/40">
                  {a.date}
                </div>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h3 className="text-base font-semibold text-foreground">
                      {a.url ? (
                        <a
                          href={a.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                        >
                          {a.title}
                          <ExternalIcon />
                        </a>
                      ) : (
                        a.title
                      )}
                    </h3>
                    {a.issuer ? (
                      <span className="text-sm text-foreground/50">
                        · {a.issuer}
                      </span>
                    ) : null}
                  </div>
                  {a.description ? (
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground/65">
                      {a.description}
                    </p>
                  ) : null}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </ol>
      </div>
    </section>
  );
}
