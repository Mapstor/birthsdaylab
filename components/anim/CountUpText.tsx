"use client";

import { useEffect, useRef } from "react";
import { easeOutCubic, prefersReducedMotion, schedule } from "@/lib/anim";

type Props = {
  to: number;
  durationMs?: number;
  format?: (n: number) => string;
  trigger: boolean;
};

/**
 * Same logic as CountUp, but renders an SVG <tspan> so it can live
 * inside an SVG <text> element. Uses the shared rAF driver (no own
 * loop) and writes the textContent imperatively to avoid React state
 * churn each frame.
 */
export default function CountUpText({
  to,
  durationMs = 900,
  format = (n) => Math.round(n).toLocaleString(),
  trigger,
}: Props) {
  const ref = useRef<SVGTSpanElement>(null);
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

  return <tspan ref={ref}>{format(to)}</tspan>;
}
