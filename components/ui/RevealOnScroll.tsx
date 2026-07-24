"use client";

import type { ReactNode } from "react";
import { useInView } from "@/lib/use-in-view";

interface RevealOnScrollProps {
  children: ReactNode;
  /** Stagger delay in ms — pass an index * step for lists. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}

/**
 * Wraps children in a container that fades + slides up when scrolled into view.
 * Animates only transform/opacity (GPU-cheap). Reduced-motion users see content
 * immediately with no transition (handled inside useInView).
 */
export function RevealOnScroll({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: RevealOnScrollProps) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: `${delay}ms` }}
      className={[
        "motion-safe:transition-all motion-safe:duration-500 motion-safe:ease-out will-change-[transform,opacity]",
        inView
          ? "opacity-100 translate-y-0"
          : "motion-safe:opacity-0 motion-safe:translate-y-3",
        className,
      ].join(" ")}
    >
      {children}
    </Tag>
  );
}
