"use client";

import { type RefObject, useEffect, useState } from "react";
import { prefersReducedMotion } from "@/lib/anim";

type Opts = {
  /** Skip animation entirely — stay at final state. Used when the chart
   *  is already meaningful at mount (e.g. inside a calculated result). */
  skip?: boolean;
  /** IO threshold (0–1). */
  threshold?: number;
};

/**
 * Scroll-into-view reveal that **defaults to the final state in SSR**.
 *
 * The pattern: render at final state from the server (so crawlers, no-JS
 * users, and screenshot tools all see the real chart). On the client,
 * check at mount:
 *   - reduced motion: stay revealed (final state, no animation);
 *   - element already in viewport: stay revealed (no animation);
 *   - element below the fold: flip to NOT-revealed, observe with IO,
 *     reveal when it scrolls into view.
 *
 * The brief "true → false" flip for below-fold elements is invisible to
 * the user (they aren't looking at the section yet) and produces no
 * layout shift (only transform/opacity properties change).
 */
export function useScrollReveal(
  ref: RefObject<HTMLElement | null>,
  opts: Opts = {}
): boolean {
  const { skip = false, threshold = 0.2 } = opts;
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    if (skip) return;
    if (prefersReducedMotion()) return;
    if (typeof IntersectionObserver === "undefined") return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (inView) return;

    setRevealed(false);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, skip, threshold]);

  return revealed;
}
