import { siteConfig } from "@/content/site-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const facts = [
  { label: "Approach", value: "Ship first, polish fast" },
  { label: "Superpower", value: "AI-in-the-loop building" },
  { label: "Looking for", value: "A co-founder to build with" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="01 / About">Who I am</SectionHeading>

        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <RevealOnScroll>
            <div className="space-y-4 text-base leading-relaxed text-foreground/75">
              {/* TODO: replace with real bio. 2–3 short paragraphs, first person. */}
              <p>
                I'm a hands-on technical builder. Give me a rough idea and I'll
                turn it into a working, deployed product — fast. I write code
                across the stack, but what actually makes me quick is how I work:
                AI is in the loop for almost everything, from scaffolding to
                debugging to shipping.
              </p>
              <p>
                I care about the craft that makes software feel trustworthy —
                the loading states, the empty states, the details nobody asks
                for but everybody notices. And I care even more about shipping,
                because a live product beats a perfect plan every time.
              </p>
              <p>
                Right now I'm looking for the right person to build a company
                with. If you've got the market and the customers, I can be the
                technical half that makes it real.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={100}>
            <dl className="space-y-6">
              {siteConfig.location ? (
                <div>
                  <dt className="font-mono text-xs uppercase tracking-wider text-foreground/40">
                    Based in
                  </dt>
                  <dd className="mt-1 text-foreground">{siteConfig.location}</dd>
                </div>
              ) : null}
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-xs uppercase tracking-wider text-foreground/40">
                    {f.label}
                  </dt>
                  <dd className="mt-1 text-foreground">{f.value}</dd>
                </div>
              ))}
            </dl>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
