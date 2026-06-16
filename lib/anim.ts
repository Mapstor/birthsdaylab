/**
 * Single shared requestAnimationFrame loop for the whole page.
 *
 * Per docs/08: "at most one requestAnimationFrame loop per page". Every
 * component that needs frame-by-frame animation (the live births ticker,
 * count-up reveals, any easing curve) registers a tick function with this
 * driver. The driver runs one rAF until the active list is empty, then
 * stops.
 *
 * Each tick function returns:
 *   true  → keep running next frame
 *   false → finished, unregister automatically
 *
 * Callers can also unregister early via the returned disposer.
 */

type Tick = (now: number) => boolean;

const active: Tick[] = [];
let rafId: number | null = null;

function pump(now: number) {
  // Iterate backwards so splice is safe.
  for (let i = active.length - 1; i >= 0; i--) {
    let keep = false;
    try {
      keep = active[i](now);
    } catch (e) {
      keep = false;
    }
    if (!keep) active.splice(i, 1);
  }
  if (active.length > 0) {
    rafId = requestAnimationFrame(pump);
  } else {
    rafId = null;
  }
}

export function schedule(fn: Tick): () => void {
  active.push(fn);
  if (rafId === null && typeof window !== "undefined") {
    rafId = requestAnimationFrame(pump);
  }
  return () => {
    const i = active.indexOf(fn);
    if (i >= 0) active.splice(i, 1);
  };
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** easeOutCubic — fast at the start, gentle landing. */
export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
