"use client";

import {
  BIRTH_STATS,
  usPerDay,
  usPerHour,
  usPerMinute,
  usSecondsPerBirth,
  worldDayMidpoint,
  worldYearMidpoint,
} from "@/lib/birthStats";
import CountUp from "@/components/anim/CountUp";
import ScrollReveal from "@/components/anim/ScrollReveal";

/**
 * Per-unit-of-time births: US vs World, year/day/hour/minute/second.
 *
 * Design change (docs/08): the previous "five identical World bars with
 * a tiny US dot" encoding told no story — the US share is roughly the
 * same fraction (~2.7%) at every time unit, so five identical bars added
 * no information. Replaced with:
 *
 *   1. A proportional inset (a single donut) showing US ≈ 2.7 % of World
 *      — the one meaningful ratio that runs through every row.
 *   2. A clean numeric grid where each unit row shows the US and World
 *      figures as count-up animated numbers, no false-comparison bars.
 *
 * Animation on scroll-into-view, reduced-motion goes straight to final
 * state (CountUp + ScrollReveal both honour the media query).
 */

type Row = {
  unit: string;
  us: number;
  usLabel?: string;
  world: number;
  worldLabel?: string;
};

export default function PerUnitTimeChart() {
  const us = BIRTH_STATS.us;
  const w = BIRTH_STATS.world;

  const rows: Row[] = [
    {
      unit: "Per year",
      us: us.final2024,
      usLabel: `${(us.final2024 / 1_000_000).toFixed(2)}M (2024 final)`,
      world: worldYearMidpoint(),
      worldLabel: `≈ ${(worldYearMidpoint() / 1_000_000).toFixed(0)}M`,
    },
    {
      unit: "Per day",
      us: usPerDay(),
      world: worldDayMidpoint(),
    },
    {
      unit: "Per hour",
      us: usPerHour(),
      world: w.perHourApprox,
    },
    {
      unit: "Per minute",
      us: usPerMinute(),
      usLabel: `≈ ${usPerMinute().toFixed(1)}`,
      world: w.perMinuteApprox,
    },
    {
      unit: "Per second",
      us: 0, // sentinel — special row
      usLabel: `1 every ${usSecondsPerBirth().toFixed(1)} sec`,
      world: w.perSecondApprox,
      worldLabel: `≈ ${w.perSecondApprox} every sec`,
    },
  ];

  return (
    <ScrollReveal threshold={0.15}>
      {(visible) => (
        <div className="grid gap-6 sm:grid-cols-[260px_1fr] sm:items-center">
          <DonutInset visible={visible} />
          <div className="overflow-hidden">
            <div className="grid grid-cols-[110px_1fr_1fr] gap-x-4 text-sm">
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                Unit
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent-600">
                United States
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-sea-700">
                World
              </div>
              {rows.map((r, i) => (
                <Row key={r.unit} r={r} visible={visible} isLast={i === rows.length - 1} />
              ))}
            </div>
          </div>
        </div>
      )}
    </ScrollReveal>
  );
}

function Row({
  r,
  visible,
  isLast,
}: {
  r: Row;
  visible: boolean;
  isLast: boolean;
}) {
  const border = isLast ? "" : "border-b border-ink-100";
  return (
    <>
      <div className={`${border} py-3 text-ink-700 font-medium`}>
        {r.unit}
      </div>
      <div
        className={`${border} py-3 text-ink-950 font-semibold tabular-nums`}
      >
        {r.usLabel ? (
          <span>{r.usLabel}</span>
        ) : (
          <CountUp to={r.us} trigger={visible} />
        )}
      </div>
      <div
        className={`${border} py-3 text-ink-950 font-semibold tabular-nums`}
      >
        {r.worldLabel ? (
          <span>{r.worldLabel}</span>
        ) : (
          <CountUp to={r.world} trigger={visible} />
        )}
      </div>
    </>
  );
}

/**
 * Proportional donut: World as the outer ring, US as a 2.7% slice
 * highlighted in accent. Sweeps in on visibility.
 */
function DonutInset({ visible }: { visible: boolean }) {
  const R = 70;
  const STROKE = 18;
  const C = 2 * Math.PI * R;
  const usPct = 0.027; // matches BIRTH_STATS.us.pctOfWorld
  const usArc = C * usPct;
  return (
    <figure className="mx-auto">
      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-labelledby="donut-title donut-desc"
        className="w-44 h-44 sm:w-52 sm:h-52 mx-auto"
        style={{ display: "block" }}
      >
        <title id="donut-title">US share of global births</title>
        <desc id="donut-desc">
          The United States contributes about 2.7 percent of all births
          worldwide — a small slice of the global total — and the rates
          per year, day, hour, minute, and second below all reflect that
          same proportion.
        </desc>
        {/* World ring */}
        <circle
          cx={100}
          cy={100}
          r={R}
          fill="none"
          stroke="#0e6b78"
          strokeWidth={STROKE}
          opacity={0.95}
        />
        {/* US slice — draws in from the top */}
        <circle
          cx={100}
          cy={100}
          r={R}
          fill="none"
          stroke="#ff5a3c"
          strokeWidth={STROKE}
          strokeLinecap="butt"
          strokeDasharray={`${usArc} ${C - usArc}`}
          strokeDashoffset={visible ? C / 4 : C}
          transform="rotate(-90 100 100)"
          style={{
            transition: "stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        {/* Center labels */}
        <text
          x={100}
          y={92}
          textAnchor="middle"
          fontSize={22}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          2.7%
        </text>
        <text
          x={100}
          y={114}
          textAnchor="middle"
          fontSize={11}
          fill="#4a5366"
          fontFamily="ui-sans-serif, system-ui"
        >
          US share of
        </text>
        <text
          x={100}
          y={128}
          textAnchor="middle"
          fontSize={11}
          fill="#4a5366"
          fontFamily="ui-sans-serif, system-ui"
        >
          world births
        </text>
      </svg>
      <figcaption className="mt-2 text-center text-xs text-ink-500">
        Same ratio at every time unit
      </figcaption>
    </figure>
  );
}
