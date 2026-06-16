"use client";

import { useEffect, useRef } from "react";
import { easeOutCubic, prefersReducedMotion, schedule } from "@/lib/anim";

type Props = {
  to: number;
  durationMs?: number;
  format?: (n: number) => string;
  /** When true, the count-up starts. Toggles from false → true. */
  trigger: boolean;
  className?: string;
};

/**
 * Count-up primitive. Renders the final value in SSR HTML (correct for
 * crawlers and no-JS readers); on hydration, when `trigger` flips true
 * it resets the displayed value to 0 and eases up to `to` using the
 * shared rAF driver. Reduced-motion skips the animation entirely.
 *
 * Writes directly to the DOM via ref to avoid React state churn on
 * every frame.
 */
export default function CountUp({
  to,
  durationMs = 900,
  format = (n) => Math.round(n).toLocaleString(),
  trigger,
  className,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const playedRef = useRef(false);

  useEffect(() => {
    if (!trigger || playedRef.current) return;
    playedRef.current = true;
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = format(to);
      return;
    }
    const startTime = performance.now();
    const cancel = schedule((now) => {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = easeOutCubic(t);
      el.textContent = format(eased * to);
      if (t >= 1) {
        el.textContent = format(to);
        return false;
      }
      return true;
    });
    return cancel;
  }, [trigger, to, durationMs, format]);

  // SSR / pre-hydration: render the final value so crawlers and the
  // no-JS view see correct text. Hydration only changes the displayed
  // value if motion isn't reduced.
  return (
    <span ref={ref} className={className}>
      {format(to)}
    </span>
  );
}
