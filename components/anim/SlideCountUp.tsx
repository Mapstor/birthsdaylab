"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, schedule } from "@/lib/anim";

type Props = {
  to: number;
  /** Smoothing factor 0–1; higher = snappier follow. ~0.18 reads well
   *  for a slider-driven figure (visible easing but never lagging). */
  responsiveness?: number;
  /** Snap-to-target threshold (in the value's own units). */
  epsilon?: number;
  format?: (n: number) => string;
  className?: string;
};

/**
 * Chase-target count display. Unlike CountUp (one-shot from 0 → to),
 * SlideCountUp continuously tracks the latest `to` prop. Each frame it
 * moves the displayed value a fraction of the way toward the target —
 * a low-pass filter. Dragging the slider doesn't queue competing
 * transitions; the displayed value just follows.
 *
 * One shared rAF tick per instance via lib/anim. reduced-motion: snap
 * to target instantly.
 */
export default function SlideCountUp({
  to,
  responsiveness = 0.18,
  epsilon = 0.005,
  format = (n) => n.toFixed(2),
  className,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const currentRef = useRef<number>(to);
  const targetRef = useRef<number>(to);
  const cancelRef = useRef<null | (() => void)>(null);

  // Update target whenever `to` changes.
  useEffect(() => {
    targetRef.current = to;
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      currentRef.current = to;
      el.textContent = format(to);
      return;
    }

    // If we're already chasing, the running rAF will pick up the new
    // target on its next frame. Start a new chase only if idle.
    if (cancelRef.current) return;

    cancelRef.current = schedule(() => {
      const target = targetRef.current;
      const current = currentRef.current;
      const diff = target - current;
      if (Math.abs(diff) < epsilon) {
        currentRef.current = target;
        if (el) el.textContent = format(target);
        cancelRef.current = null;
        return false;
      }
      const next = current + diff * responsiveness;
      currentRef.current = next;
      if (el) el.textContent = format(next);
      return true;
    });
  }, [to, responsiveness, epsilon, format]);

  // On unmount, stop the chase.
  useEffect(() => {
    return () => {
      if (cancelRef.current) {
        cancelRef.current();
        cancelRef.current = null;
      }
    };
  }, []);

  // SSR renders the target value so crawlers see the right number.
  return (
    <span ref={ref} className={className}>
      {format(to)}
    </span>
  );
}
