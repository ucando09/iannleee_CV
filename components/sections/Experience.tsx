import { experience } from "@/content/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 border-t border-border px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="05 / Path">Experience</SectionHeading>

        <ol className="relative space-y-10 border-l border-border pl-8">
          {experience.map((item, i) => (
            <RevealOnScroll as="li" key={`${item.org}-${i}`} delay={i * 60}>
              <div className="relative">
                <span className="absolute -left-[2.6rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.role}{" "}
                    <span className="text-foreground/50">· {item.org}</span>
                  </h3>
                  <span className="font-mono text-xs text-foreground/40">
                    {item.start} — {item.end}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {item.summary}
                </p>
                {item.highlights?.length ? (
                  <ul className="mt-3 space-y-1.5">
                    {item.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex gap-2 text-sm leading-relaxed text-foreground/65"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {h}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </RevealOnScroll>
          ))}
        </ol>
      </div>
    </section>
  );
}
