"use client";

import { useState } from "react";
import { BIRTH_STATS, worldYearMidpoint } from "@/lib/birthStats";
import ScrollReveal from "@/components/anim/ScrollReveal";

/**
 * Births share by region (UN WPP 2024 Revision). Segments expand from
 * 0 width on scroll-into-view via CSS transform; hover/tap reveals the
 * region's absolute birth count tooltip. Caption explicitly says
 * "births share, not population share".
 */
export default function GlobalRegionsChart() {
  const w = BIRTH_STATS.world;
  const worldYearMid = worldYearMidpoint();
  const segments = [
    {
      key: "asia",
      label: "Asia",
      pct: w.asiaBirthsPct,
      color: "#e94a2c",
      desc: "led by India and China",
      abs: Math.round((worldYearMid * w.asiaBirthsPct) / 1_000_000),
    },
    {
      key: "africa",
      label: "Africa",
      pct: w.africaBirthsPct,
      color: "#0e6b78",
      desc: "large and rising share",
      abs: Math.round((worldYearMid * w.africaBirthsPct) / 1_000_000),
    },
    {
      key: "rest",
      label: "Rest of world",
      pct: w.restBirthsPct,
      color: "#4a5366",
      desc: "Europe, Americas, Oceania",
      abs: Math.round((worldYearMid * w.restBirthsPct) / 1_000_000),
    },
  ];

  const [active, setActive] = useState<string | null>(null);

  return (
    <ScrollReveal threshold={0.3}>
      {(visible) => (
        <figure>
          <div className="flex items-baseline justify-between mb-2">
            <p className="text-sm font-semibold text-ink-900">
              Share of global births, by region
            </p>
            <p className="text-xs text-ink-500">
              UN WPP 2024 Revision · births share
            </p>
          </div>

          <div
            role="img"
            aria-label={`Segmented bar: Asia ${Math.round(w.asiaBirthsPct * 100)}%, Africa ${Math.round(w.africaBirthsPct * 100)}%, Rest of world ${Math.round(w.restBirthsPct * 100)}%.`}
            className="relative"
          >
            <div className="flex h-14 sm:h-16 w-full overflow-hidden rounded-md">
              {segments.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onMouseEnter={() => setActive(s.key)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(s.key)}
                  onBlur={() => setActive(null)}
                  onClick={() =>
                    setActive(active === s.key ? null : s.key)
                  }
                  aria-label={`${s.label}: about ${Math.round(s.pct * 100)} percent of global births, roughly ${s.abs} million babies a year`}
                  className="relative flex items-center justify-center text-white font-semibold transition-[flex-grow,opacity] duration-700 ease-out cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ink-950 focus-visible:ring-offset-2 hover:opacity-95"
                  style={{
                    backgroundColor: s.color,
                    // grow to its share once visible; start at 0
                    flexGrow: visible ? s.pct : 0,
                    flexBasis: 0,
                    opacity: visible ? 1 : 0,
                    transitionProperty: "flex-grow, opacity",
                    minHeight: 44,
                  }}
                >
                  <span className="flex flex-col items-center leading-tight">
                    <span className="text-base sm:text-xl tabular-nums">
                      {Math.round(s.pct * 100)}%
                    </span>
                    <span className="text-[10px] sm:text-xs font-medium opacity-90">
                      {s.label}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            {/* Sub-labels under each segment */}
            <div
              className="mt-2 flex w-full text-xs text-ink-500 transition-opacity duration-700"
              style={{ opacity: visible ? 1 : 0 }}
            >
              {segments.map((s) => (
                <div
                  key={s.key}
                  style={{ flexGrow: s.pct, flexBasis: 0 }}
                  className="text-center px-1"
                >
                  {s.desc}
                </div>
              ))}
            </div>

            {/* Tooltip */}
            <div
              className="mt-3 min-h-[3rem] rounded-md border border-ink-100 bg-white px-3 py-2 text-sm text-ink-700"
              aria-live="polite"
            >
              {active ? (
                <>
                  <span className="font-semibold text-ink-950">
                    {segments.find((s) => s.key === active)!.label}
                  </span>{" "}
                  — about{" "}
                  <strong className="tabular-nums">
                    {Math.round(
                      segments.find((s) => s.key === active)!.pct * 100
                    )}
                    %
                  </strong>{" "}
                  of global births, roughly{" "}
                  <strong className="tabular-nums">
                    {segments.find((s) => s.key === active)!.abs}M
                  </strong>{" "}
                  babies a year (UN WPP 2024 Revision midpoint).
                </>
              ) : (
                <span className="text-ink-500">
                  Hover or tap a segment for the absolute count.
                </span>
              )}
            </div>
          </div>
        </figure>
      )}
    </ScrollReveal>
  );
}
