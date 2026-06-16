"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, schedule } from "@/lib/anim";
import {
  BIRTH_STATS,
  usSecondsPerBirth,
  worldYearMidpoint,
} from "@/lib/birthStats";

/**
 * Signature element per docs/08. Two count-up tickers — US and World —
 * showing estimated births since the page loaded. Honest: this is an
 * illustration of average rates, not real-time data. The on-screen
 * ticker is aria-hidden; an sr-only summary carries the same information
 * for screen readers without flooding them. Reduced-motion users see a
 * static "/sec" framing instead of ticking.
 */

// Rates derived from the same constants the rest of the page uses.
const US_PER_SEC =
  BIRTH_STATS.us.final2024 / 366 / 86_400; // ≈ 0.1147
const WORLD_PER_SEC =
  (BIRTH_STATS.world.yearLow + BIRTH_STATS.world.yearHigh) /
  2 /
  365 /
  86_400; // ≈ 4.31

export default function LiveBirthsCounter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const usRef = useRef<HTMLSpanElement>(null);
  const worldRef = useRef<HTMLSpanElement>(null);
  const startedAtRef = useRef<number | null>(null);

  useEffect(() => {
    const usEl = usRef.current;
    const worldEl = worldRef.current;
    const container = containerRef.current;
    if (!usEl || !worldEl || !container) return;

    if (prefersReducedMotion()) {
      // Show the static rate framing instead of ticking. Keep markup
      // shape stable so layout is identical.
      usEl.textContent = "≈ 1 every 8.7 sec";
      worldEl.textContent = "≈ 4 every sec";
      usEl.style.fontSize = "1.25rem";
      worldEl.style.fontSize = "1.25rem";
      return;
    }

    startedAtRef.current = performance.now();
    let unregister: (() => void) | null = null;

    function tick(now: number) {
      if (startedAtRef.current === null) return false;
      const elapsedSec = (now - startedAtRef.current) / 1000;
      const us = Math.floor(elapsedSec * US_PER_SEC);
      const world = Math.floor(elapsedSec * WORLD_PER_SEC);
      if (usEl) usEl.textContent = us.toLocaleString();
      if (worldEl) worldEl.textContent = world.toLocaleString();
      return true;
    }

    function start() {
      if (unregister) return;
      unregister = schedule(tick);
    }
    function stop() {
      if (unregister) {
        unregister();
        unregister = null;
      }
    }

    // Pause when offscreen. The startedAt reference stays fixed in real
    // time so when the user scrolls back, the displayed value reflects
    // the full elapsed time — honest framing of "since you loaded this
    // page".
    if (typeof IntersectionObserver === "undefined") {
      start();
    } else {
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
    }

    return () => {
      stop();
    };
  }, []);

  return (
    <section
      aria-labelledby="counter-heading"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div ref={containerRef} className="card p-6 sm:p-8">
          <h2 id="counter-heading" className="sr-only">
            Live estimated births since you loaded this page
          </h2>
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-accent-600">
              Estimated births since you loaded this page
            </p>
            <p className="text-xs text-ink-500 hidden sm:block">
              illustration, not live data
            </p>
          </div>

          <div
            className="mt-3 grid gap-3 sm:grid-cols-2"
            aria-hidden="true"
          >
            <div className="rounded-xl border border-accent-300/60 bg-accent-100/30 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                United States
              </p>
              <p className="mt-1 text-4xl sm:text-5xl font-semibold tabular-nums text-ink-950 leading-none min-h-[3rem]">
                <span ref={usRef}>0</span>
              </p>
              <p className="mt-2 text-xs text-ink-500">
                ≈ 1 every {usSecondsPerBirth().toFixed(1)} seconds
              </p>
            </div>
            <div className="rounded-xl border border-sea-300/60 bg-sea-100/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-sea-700">
                Worldwide
              </p>
              <p className="mt-1 text-4xl sm:text-5xl font-semibold tabular-nums text-ink-950 leading-none min-h-[3rem]">
                <span ref={worldRef}>0</span>
              </p>
              <p className="mt-2 text-xs text-ink-500">
                ≈ {BIRTH_STATS.world.perSecondApprox} every second
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs text-ink-500 sm:hidden">
            Illustration, not live data.
          </p>

          {/* Static accessible summary for screen readers; the visual
              ticker above is aria-hidden so it doesn't flood with
              every-frame updates. */}
          <p className="sr-only">
            About 9,900 babies are born in the United States per day — roughly
            one every {usSecondsPerBirth().toFixed(1)} seconds — and about
            370,000 worldwide, roughly{" "}
            {BIRTH_STATS.world.perSecondApprox} every second. The on-screen
            ticker is an illustration of those average rates and not live
            data.
          </p>
        </div>
      </div>
    </section>
  );
}
