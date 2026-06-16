"use client";

import { type ReactNode, useRef } from "react";
import { useScrollReveal } from "./useScrollReveal";

type Props = {
  children: (visible: boolean) => ReactNode;
  threshold?: number;
  className?: string;
};

/**
 * Render-prop wrapper around useScrollReveal. SSR-renders the final
 * state; on client mount, if the section is below the fold and motion
 * is not reduced, flips the children to "not visible" briefly and
 * animates back in when the user scrolls to it.
 *
 * See useScrollReveal.ts for the full pattern explanation.
 */
export default function ScrollReveal({
  children,
  threshold = 0.2,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useScrollReveal(ref, { threshold });
  return (
    <div ref={ref} className={className}>
      {children(visible)}
    </div>
  );
}
