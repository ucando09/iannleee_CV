"use client";

import { useEffect, useRef, useState } from "react";

interface Options {
  /** Fire only the first time the element enters the viewport. */
  once?: boolean;
  rootMargin?: string;
  threshold?: number;
}

/**
 * Minimal IntersectionObserver hook — no animation library. Returns a ref to
 * attach and a boolean that flips true when the element scrolls into view.
 * Respects `prefers-reduced-motion` by reporting `true` immediately, so content
 * is never hidden from users who opt out of motion.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  once = true,
  rootMargin = "-10% 0px",
  threshold = 0,
}: Options = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setInView(false);
          }
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref, inView };
}
