"use client";

import { useEffect, useState } from "react";
import { TRENDS } from "@/lib/birthRateTrends";
import CountUp from "@/components/anim/CountUp";

/**
 * Three count-up stat cards above the lead chart. Headline figures
 * are derived from the JSON; the TFR figure is a sourced milestone
 * (TFR is not in the vendored CSV — see lib/birthRateTrends.ts).
 */
export default function TrendsHeadlineStats() {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(r);
  }, []);

  const pctBelow = Math.round(TRENDS.derived.peak2024PctBelow);

  return (
    <div className="grid gap-3 sm:grid-cols-3 mt-6">
      <div className="rounded-xl border border-ink-100 bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
          Total fertility rate (2023)
        </p>
        <p className="mt-1 text-3xl font-semibold tabular-nums text-ink-950">
          <CountUp
            to={1.62}
            trigger={revealed}
            format={(n) => n.toFixed(2)}
          />
        </p>
        <p className="mt-1 text-xs text-ink-500">
          record low; below replacement (2.1) since 1972
        </p>
      </div>
      <div className="rounded-xl border border-accent-300/60 bg-accent-100/30 p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
          U.S. births (2024 final)
        </p>
        <p className="mt-1 text-3xl font-semibold tabular-nums text-ink-950">
          <CountUp
            to={TRENDS.derived.currentBirths}
            trigger={revealed}
            format={(n) => Math.round(n).toLocaleString()}
          />
        </p>
        <p className="mt-1 text-xs text-ink-500">
          provisional 2025:{" "}
          {TRENDS.derived.provisionalBirths.toLocaleString()}*
        </p>
      </div>
      <div className="rounded-xl border border-ink-100 bg-white p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
          Below 2007 peak
        </p>
        <p className="mt-1 text-3xl font-semibold tabular-nums text-ink-950">
          <CountUp
            to={pctBelow}
            trigger={revealed}
            format={(n) => `${Math.round(n)}%`}
          />
        </p>
        <p className="mt-1 text-xs text-ink-500">
          2007 peak: {TRENDS.derived.peakBirths.toLocaleString()}
        </p>
      </div>
    </div>
  );
}
