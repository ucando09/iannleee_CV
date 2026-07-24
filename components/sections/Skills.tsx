import { skills } from "@/content/skills";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="02 / Stack">
          Tools I build with
        </SectionHeading>

        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, i) => (
            <RevealOnScroll key={group.category} delay={i * 60}>
              <div>
                <h3 className="mb-4 font-mono text-sm font-semibold text-foreground">
                  <span className="text-accent">/</span> {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border bg-card px-2.5 py-1 text-sm text-foreground/75 transition-colors hover:border-accent/40 hover:text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
