"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, schedule } from "@/lib/anim";
import { breakdownToTarget, isCountdownExpired } from "@/lib/leap";
import { NEXT_LEAP_TARGET_MS } from "@/lib/constants";

type Props = {
  /** SSR-computed countdown at request time so the initial paint shows
   *  the real numbers (crawlers + no-JS users get an accurate snapshot). */
  initial: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  /** Static, full-prose date label — used by the sr-only summary AND by
   *  the visual fallback when the target has passed or motion is reduced. */
  targetLabel: string;
};

const PAD2 = (n: number) => String(n).padStart(2, "0");

/**
 * Live countdown to Feb 29, 2028 — the docs/08 signature element on
 * /leap-year. Apt because the data IS a time-to-event.
 *
 * Mirrors the SecondsAliveTicker pattern:
 *   - SSR computes initial d/h/m/s at request time → values in initial HTML
 *   - Hydration: useEffect checks prefers-reduced-motion → static fallback
 *     (renders the date label, no per-second updates) → otherwise registers
 *     a 1Hz tick with the shared schedule() driver
 *   - IntersectionObserver pauses the loop when offscreen
 *   - Visible digits are aria-hidden + tabular-nums with reserved height;
 *     a single sr-only paragraph carries the same date for screen readers
 *
 * Maintenance: when Feb 29 2028 passes, NEXT_LEAP_TARGET_MS in
 * lib/constants.ts must be bumped to 2032's target. isCountdownExpired()
 * is a runtime guard that swaps to the static label if the operator forgets,
 * so the page never silently renders a negative countdown.
 */
export default function LeapCountdown({ initial, targetLabel }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const daysRef = useRef<HTMLSpanElement>(null);
  const hoursRef = useRef<HTMLSpanElement>(null);
  const minsRef = useRef<HTMLSpanElement>(null);
  const secsRef = useRef<HTMLSpanElement>(null);
  const fallbackRef = useRef<HTMLParagraphElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCountdownExpired()) {
      // Hard fallback: target is in the past, the constant needs bumping.
      // Hide the ticker, show the static line. Page still ships honest info.
      if (tickerRef.current) tickerRef.current.style.display = "none";
      if (fallbackRef.current) fallbackRef.current.style.display = "block";
      return;
    }

    if (prefersReducedMotion()) {
      // Reduced motion: keep the SSR snapshot visible, no ticking. Add an
      // explicit "static" framing line so the fallback is honest about why
      // numbers aren't moving.
      if (fallbackRef.current) fallbackRef.current.style.display = "block";
      return;
    }

    function paint(now: number) {
      const b = breakdownToTarget(now, NEXT_LEAP_TARGET_MS);
      if (b.deltaMs <= 0) {
        // Target reached after mount — collapse to the static label.
        if (tickerRef.current) tickerRef.current.style.display = "none";
        if (fallbackRef.current) fallbackRef.current.style.display = "block";
        return false;
      }
      if (daysRef.current) daysRef.current.textContent = String(b.days);
      if (hoursRef.current) hoursRef.current.textContent = PAD2(b.hours);
      if (minsRef.current) minsRef.current.textContent = PAD2(b.minutes);
      if (secsRef.current) secsRef.current.textContent = PAD2(b.seconds);
      return true;
    }

    let unregister: (() => void) | null = null;
    function start() {
      if (unregister) return;
      // Sync immediately so the visible value matches the rAF-driven
      // value with no visible jump.
      paint(Date.now());
      unregister = schedule((now) => paint(Date.now()));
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
  }, []);

  return (
    <div ref={containerRef} className="mt-6 rounded-xl border border-accent-300/60 bg-accent-100/30 p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        Time until the next leap day
      </p>
      <div
        ref={tickerRef}
        className="mt-3 grid grid-cols-4 gap-3 sm:gap-6"
        aria-hidden="true"
      >
        <Unit valueRef={daysRef} label="Days" initial={String(initial.days)} />
        <Unit valueRef={hoursRef} label="Hours" initial={PAD2(initial.hours)} />
        <Unit valueRef={minsRef} label="Minutes" initial={PAD2(initial.minutes)} />
        <Unit valueRef={secsRef} label="Seconds" initial={PAD2(initial.seconds)} />
      </div>
      <p
        ref={fallbackRef}
        className="mt-3 text-sm text-ink-700"
        style={{ display: "none" }}
      >
        The next leap day is {targetLabel}.
      </p>
      <p className="sr-only">
        The next leap day is {targetLabel}. The on-screen counter ticks
        down once per second; this static line carries the same date for
        screen readers without per-second updates.
      </p>
    </div>
  );
}

function Unit({
  valueRef,
  label,
  initial,
}: {
  valueRef: React.RefObject<HTMLSpanElement | null>;
  label: string;
  initial: string;
}) {
  return (
    <div className="text-center">
      <p className="text-3xl sm:text-5xl font-semibold tabular-nums text-ink-950 leading-none min-h-[2.5rem] sm:min-h-[3.5rem]">
        <span ref={valueRef}>{initial}</span>
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-500">
        {label}
      </p>
    </div>
  );
}
