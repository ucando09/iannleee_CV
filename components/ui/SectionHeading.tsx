import type { ReactNode } from "react";
import { RevealOnScroll } from "./RevealOnScroll";

interface SectionHeadingProps {
  /** Small mono label above the title, e.g. "01 / Projects". */
  eyebrow: string;
  /** The heading text. */
  children: ReactNode;
  /** Optional lead paragraph rendered under the title. */
  lead?: ReactNode;
}

export function SectionHeading({ eyebrow, children, lead }: SectionHeadingProps) {
  return (
    <RevealOnScroll>
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
        <h2 className="font-mono text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {children}
        </h2>
        {lead ? (
          <p className="mt-4 text-base leading-relaxed text-foreground/70">
            {lead}
          </p>
        ) : null}
      </div>
    </RevealOnScroll>
  );
}
