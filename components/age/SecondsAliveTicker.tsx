"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, schedule } from "@/lib/anim";
import { type DateParts, toUTCms } from "@/lib/age";

type Props = {
  dob: DateParts;
  /** SSR-computed seconds at request time. Pre-paint value so the
   *  ticker doesn't flicker during hydration. */
  initialSeconds: number;
};

/**
 * Exact-seconds-alive ticker. Unlike the births-per-second illustration
 * on /birth-statistics, this number is exact — it's computed from the
 * user's date of birth and the wall clock. Server computes
 * `initialSeconds` at request time so SSR HTML shows a real total; on
 * hydration the rAF picks up from there using `Date.now()`, and because
 * both the server and the client floor to whole seconds the visible
 * hand-off is invisible (sub-second drift never crosses a second
 * boundary in the time it takes the page to hydrate).
 *
 * Honest framing: no "estimated" qualifier — the figure is exact within
 * the resolution of "seconds since midnight on your birthday (UTC)".
 *
 * Accessibility: the ticker is aria-hidden; an sr-only static summary
 * carries the same number for screen readers without flooding them with
 * per-second updates.
 */
export default function SecondsAliveTicker({
  dob,
  initialSeconds,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = valueRef.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      // Static fallback — show the page-load total, no live ticking.
      el.textContent = initialSeconds.toLocaleString();
      return;
    }

    const dobMs = toUTCms(dob);
    let unregister: (() => void) | null = null;

    function tick() {
      if (!el) return false;
      const seconds = Math.floor((Date.now() - dobMs) / 1000);
      el.textContent = seconds.toLocaleString();
      return true;
    }

    function start() {
      if (unregister) return;
      // Sync the displayed value immediately so the rAF can take over
      // from the same number the SSR painted, without a visible jump.
      tick();
      unregister = schedule(tick);
    }
    function stop() {
      if (unregister) {
        unregister();
        unregister = null;
      }
    }

    const container = containerRef.current;
    if (!container || typeof IntersectionObserver === "undefined") {
      start();
      return () => stop();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(container);
    return () => {
      io.disconnect();
      stop();
    };
  }, [dob, initialSeconds]);

  return (
    <div
      ref={containerRef}
      className="rounded-xl border border-accent-300/60 bg-accent-100/30 p-4"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        Seconds you've been alive
      </p>
      <p
        className="mt-1 text-3xl sm:text-4xl font-semibold tabular-nums text-ink-950 leading-none min-h-[2.5rem]"
        aria-hidden="true"
      >
        <span ref={valueRef}>{initialSeconds.toLocaleString()}</span>
      </p>
      <p className="mt-2 text-xs text-ink-500">
        Exact count, updating live. From midnight (UTC) on your date of
        birth.
      </p>
      <p className="sr-only">
        You have been alive for approximately {initialSeconds.toLocaleString()}{" "}
        seconds at the moment this page loaded. The on-screen counter
        increments once per second.
      </p>
    </div>
  );
}
