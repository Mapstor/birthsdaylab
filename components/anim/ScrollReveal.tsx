"use client";

import {
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type Props = {
  children: (visible: boolean) => ReactNode;
  /** Threshold: how much of the element must be in view to fire. */
  threshold?: number;
  /** Margin (rootMargin) — negative values fire earlier. */
  rootMargin?: string;
  className?: string;
};

/**
 * IntersectionObserver-driven scroll-into-view trigger. Fires once when
 * the element first becomes visible (per the threshold). Renders the
 * children with `visible: boolean` so they can use it as a trigger for
 * count-ups, CSS-animation classes, or anything else.
 *
 * On servers / pre-hydration `visible` is false; children should still
 * render their final-state SSR HTML (the entrance animation is a pure
 * enhancement on top of working HTML).
 */
export default function ScrollReveal({
  children,
  threshold = 0.2,
  rootMargin = "0px",
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // If IntersectionObserver isn't available (older browsers, prerender),
    // mark visible immediately so nothing's stuck offscreen.
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);

  return (
    <div ref={ref} className={className}>
      {children(visible)}
    </div>
  );
}
