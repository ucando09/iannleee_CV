import { siteConfig } from "@/content/site-config";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

const facts = [
  { label: "Approach", value: "Ship first, polish fast" },
  { label: "Superpower", value: "AI-in-the-loop building" },
  { label: "Into", value: "EEE, physics, math" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="01 / About">Who I am</SectionHeading>

        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <RevealOnScroll>
            <div className="space-y-4 text-base leading-relaxed text-foreground/75">
              <p>
                I&apos;m a builder at heart. Give me a rough idea and I&apos;ll
                turn it into a working, deployed product — fast. I write code
                across the stack, but what actually makes me quick is how I
                work: AI is in the loop for almost everything, from scaffolding
                to debugging to shipping.
              </p>
              <p>
                I care about the craft that makes software feel right — the
                loading states, the empty states, the details nobody asks for
                but everybody notices.
              </p>
              <p>
                Building isn&apos;t the whole story, though. I switched into
                Electrical &amp; Electronic Engineering because I love the
                underlying ideas, and I spend a lot of my time researching the
                things I find genuinely fun: electronics, physics, and math.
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
