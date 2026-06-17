"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, schedule } from "@/lib/anim";
import { breakdownToTarget } from "@/lib/countdown";

type Props = {
  /** Target moment in UTC ms (epoch). Counts down to this. */
  targetMs: number;
  /** SSR-computed initial breakdown so the first paint shows real values
   *  (crawlers + no-JS readers see an accurate snapshot). */
  initial: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  /** Small uppercase label above the d/h/m/s grid (e.g. "Time until the
   *  next leap day", "Time until your next birthday"). */
  heading: string;
  /** Static fallback line shown for past-target + reduced-motion. Also
   *  rendered into an sr-only summary so the visible aria-hidden ticker
   *  doesn't flood screen readers. */
  staticLabel: string;
};

const PAD2 = (n: number) => String(n).padStart(2, "0");

/**
 * Generic live countdown — the shared docs/08 element across the site.
 * Pattern:
 *   - SSR renders the `initial` d/h/m/s in HTML, so the first paint is
 *     accurate for crawlers + no-JS users.
 *   - On hydration, useEffect checks for past-target + reduced-motion. If
 *     either, the static label takes over and no rAF runs.
 *   - Otherwise, register a 1Hz tick with the shared schedule() driver —
 *     one rAF loop per page across however many Countdown instances mount.
 *   - IntersectionObserver pauses the tick when the section is offscreen.
 *   - Visible spans are aria-hidden + tabular-nums; a parallel sr-only
 *     paragraph carries the static label so screen readers never hear the
 *     per-second updates.
 */
export default function Countdown({
  targetMs,
  initial,
  heading,
  staticLabel,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const daysRef = useRef<HTMLSpanElement>(null);
  const hoursRef = useRef<HTMLSpanElement>(null);
  const minsRef = useRef<HTMLSpanElement>(null);
  const secsRef = useRef<HTMLSpanElement>(null);
  const fallbackRef = useRef<HTMLParagraphElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (targetMs <= Date.now()) {
      // Past target — hide the ticker, show the static line. Honest
      // about the snapshot rather than rendering a negative count.
      if (tickerRef.current) tickerRef.current.style.display = "none";
      if (fallbackRef.current) fallbackRef.current.style.display = "block";
      return;
    }

    if (prefersReducedMotion()) {
      if (fallbackRef.current) fallbackRef.current.style.display = "block";
      return;
    }

    function paint(now: number) {
      const b = breakdownToTarget(now, targetMs);
      if (b.deltaMs <= 0) {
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
      paint(Date.now());
      unregister = schedule(() => paint(Date.now()));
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
  }, [targetMs]);

  return (
    <div
      ref={containerRef}
      className="mt-6 rounded-xl border border-accent-300/60 bg-accent-100/30 p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        {heading}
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
        {staticLabel}
      </p>
      <p className="sr-only">
        {staticLabel} The on-screen counter ticks down once per second; this
        static line carries the same date for screen readers without
        per-second updates.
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
