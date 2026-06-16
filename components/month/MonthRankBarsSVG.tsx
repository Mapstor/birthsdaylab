"use client";

import { useMemo, useRef, useState } from "react";
import { RARITY, type MonthEntry } from "@/lib/rarity";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Mode = "perDay" | "totalShare";

/**
 * The signature chart for /birth-month.
 *
 * One SVG, two data modes. Bars *transform* between modes (translateY for the
 * re-sort, scaleX for the bar width, translate for the value-label follower).
 * Never double-rendered. The teaching moment is the Aug↔Sep highlight swap
 * when the toggle is flipped — that single visual makes the dual-sense
 * answer click.
 *
 * Animations (docs/08):
 *  - Scroll-into-view entrance: bars draw in (scaleX 0 → 1), value labels
 *    follow, staggered (~50ms). SSR-final-state pattern via useScrollReveal
 *    so crawlers + no-JS users see the final chart.
 *  - Mode toggle: 450ms cubic-bezier easing on translateY (sort) + scaleX
 *    (bar width) + translate (value label x-position).
 *  - prefers-reduced-motion: transitions are disabled — flips snap.
 *
 * Accessibility: `<fieldset>` + two `<input type="radio">` ("Per day" /
 * "Total share") — NOT role=tablist (the chart isn't a tabpanel; the radios
 * describe the interaction more honestly). 44px tap-target, native focus
 * rings via peer-focus-visible.
 */
export default function MonthRankBarsSVG() {
  const [mode, setMode] = useState<Mode>("perDay");

  const W = 1000;
  const H = 560;
  const PAD = { top: 56, right: 100, bottom: 28, left: 116 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const rowH = innerH / 12;
  const barH = rowH * 0.62;

  // Visible scale endpoints (zoomed, like /'s static MonthlyBarsSVG —
  // a 0-baseline would compress the ~10% per-day spread into invisibility).
  const PER_DAY_MIN = 10_500;
  const PER_DAY_MAX = 12_000;
  const SHARE_MIN_PCT = 7.0;
  const SHARE_MAX_PCT = 9.0;

  const months = RARITY.monthly;

  const { perDayRank, totalRank } = useMemo(() => {
    const perDay: Record<number, number> = {};
    const total: Record<number, number> = {};
    [...months]
      .sort((a, b) => b.avgPerDay - a.avgPerDay)
      .forEach((m, i) => (perDay[m.month] = i));
    [...months]
      .sort((a, b) => b.share - a.share)
      .forEach((m, i) => (total[m.month] = i));
    return { perDayRank: perDay, totalRank: total };
  }, [months]);

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  const perDayLabelTicks = [10_500, 11_000, 11_500, 12_000];
  const shareLabelTicks = [7.0, 7.5, 8.0, 8.5, 9.0];

  function xOf(value: number, lo: number, hi: number): number {
    return PAD.left + ((value - lo) / (hi - lo)) * innerW;
  }

  const perDayLeader = months.find((m) => m.month === 9)!;
  const totalLeader = months.find((m) => m.month === 8)!;

  return (
    <figure ref={containerRef} className="mt-6">
      <fieldset className="m-0 border-0 p-0">
        <legend className="sr-only">Rank months by</legend>
        <div
          className="inline-flex items-center gap-1 rounded-md border border-ink-100 bg-ink-50/60 p-1"
          role="group"
          aria-label="Show months ranked by"
        >
          <span
            className="px-2 text-xs font-semibold uppercase tracking-wider text-ink-500"
            aria-hidden
          >
            Show:
          </span>
          {(["perDay", "totalShare"] as const).map((m) => {
            const isActive = mode === m;
            return (
              <label
                key={m}
                className={`relative inline-flex h-11 min-w-[128px] cursor-pointer items-center justify-center rounded px-4 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-white text-ink-900 shadow-sm"
                    : "text-ink-600 hover:text-ink-900"
                }`}
              >
                <input
                  type="radio"
                  name="month-mode"
                  value={m}
                  checked={isActive}
                  onChange={() => setMode(m)}
                  className="peer absolute h-0 w-0 opacity-0"
                />
                <span className="rounded-sm px-1 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-500">
                  {m === "perDay" ? "Births per day" : "Total share"}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="mo-rank-title mo-rank-desc"
        className="mt-3 w-full h-auto"
      >
        <title id="mo-rank-title">
          U.S. births by month, ranked, 1994–2014
        </title>
        <desc id="mo-rank-desc">
          Horizontal bar chart of average U.S. births per day or total share
          by month. In per-day mode, September leads with about{" "}
          {Math.round(perDayLeader.avgPerDay).toLocaleString()} births;
          January is lowest at about{" "}
          {Math.round(months.find((m) => m.month === 1)!.avgPerDay).toLocaleString()}.
          In total-share mode, August leads at{" "}
          {(totalLeader.share * 100).toFixed(2)} percent because it has 31
          days. Currently showing {mode === "perDay" ? "per day" : "total share"}.
        </desc>

        {/* X-axis ticks + light gridlines, switched per mode. */}
        <g style={{ opacity: mode === "perDay" ? 1 : 0, transition: "opacity 250ms ease" }}>
          {perDayLabelTicks.map((v) => (
            <g key={v}>
              <line
                x1={xOf(v, PER_DAY_MIN, PER_DAY_MAX)}
                x2={xOf(v, PER_DAY_MIN, PER_DAY_MAX)}
                y1={PAD.top - 8}
                y2={H - PAD.bottom}
                stroke="#e6e8ec"
                strokeWidth={1}
              />
              <text
                x={xOf(v, PER_DAY_MIN, PER_DAY_MAX)}
                y={PAD.top - 14}
                textAnchor="middle"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {v.toLocaleString()}
              </text>
            </g>
          ))}
        </g>
        <g
          style={{
            opacity: mode === "totalShare" ? 1 : 0,
            transition: "opacity 250ms ease",
          }}
        >
          {shareLabelTicks.map((v) => (
            <g key={v}>
              <line
                x1={xOf(v, SHARE_MIN_PCT, SHARE_MAX_PCT)}
                x2={xOf(v, SHARE_MIN_PCT, SHARE_MAX_PCT)}
                y1={PAD.top - 8}
                y2={H - PAD.bottom}
                stroke="#e6e8ec"
                strokeWidth={1}
              />
              <text
                x={xOf(v, SHARE_MIN_PCT, SHARE_MAX_PCT)}
                y={PAD.top - 14}
                textAnchor="middle"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {v.toFixed(1)}%
              </text>
            </g>
          ))}
        </g>

        {/* X-axis baseline */}
        <line
          x1={PAD.left}
          x2={PAD.left}
          y1={PAD.top}
          y2={H - PAD.bottom}
          stroke="#1a2030"
          strokeWidth={1}
        />

        {months.map((m: MonthEntry, i) => {
          const rank =
            mode === "perDay" ? perDayRank[m.month] : totalRank[m.month];
          const targetY = PAD.top + rank * rowH + (rowH - barH) / 2;
          const targetBarW =
            mode === "perDay"
              ? xOf(m.avgPerDay, PER_DAY_MIN, PER_DAY_MAX) - PAD.left
              : xOf(m.share * 100, SHARE_MIN_PCT, SHARE_MAX_PCT) - PAD.left;
          const ratio = revealed ? Math.max(0, targetBarW) / innerW : 0;
          const isLeader =
            (mode === "perDay" && m.month === 9) ||
            (mode === "totalShare" && m.month === 8);
          const isLow =
            (mode === "perDay" && m.month === 1) ||
            (mode === "totalShare" && m.month === 2);
          const label =
            mode === "perDay"
              ? Math.round(m.avgPerDay).toLocaleString()
              : `${(m.share * 100).toFixed(2)}%`;

          // Stagger the initial reveal so bars don't all draw at once.
          const enterDelay = `${i * 45}ms`;

          return (
            <g
              key={m.month}
              style={{
                transform: `translate(0px, ${targetY}px)`,
                transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <text
                x={PAD.left - 14}
                y={barH / 2 + 5}
                textAnchor="end"
                fontSize={14}
                fontWeight={isLeader ? 800 : 600}
                fill={isLeader ? "#0b0f1a" : "#1a2030"}
                fontFamily="ui-sans-serif, system-ui"
              >
                {m.name}
              </text>
              <rect
                x={PAD.left}
                y={0}
                width={innerW}
                height={barH}
                rx={4}
                fill={isLeader ? "#e94a2c" : "#0e6b78"}
                opacity={isLeader ? 0.95 : 0.85}
                stroke={isLeader ? "#0b0f1a" : "none"}
                strokeWidth={isLeader ? 2.5 : 0}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "left center",
                  transform: `scaleX(${ratio})`,
                  transition: `transform 480ms cubic-bezier(0.22, 1, 0.36, 1) ${revealed ? enterDelay : "0ms"}`,
                }}
              />
              <text
                x={PAD.left}
                y={barH / 2 + 5}
                fontSize={13}
                fontFamily="ui-sans-serif, system-ui"
                fontWeight={isLeader ? 700 : 500}
                fill="#1a2030"
                style={{
                  transform: `translate(${revealed ? Math.max(0, targetBarW) + 8 : 0}px, 0px)`,
                  opacity: revealed ? 1 : 0,
                  transition: `transform 480ms cubic-bezier(0.22, 1, 0.36, 1) ${revealed ? enterDelay : "0ms"}, opacity 360ms ease ${revealed ? `calc(${enterDelay} + 100ms)` : "0ms"}`,
                }}
              >
                {label}
                {isLow ? "  (lowest)" : ""}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Toggle between "Births per day" (the fair measure: September leads)
        and "Total share" (August edges ahead because it has 31 days).
        1994–2014. Source: FiveThirtyEight (CDC/NCHS, SSA), CC BY 4.0.
      </figcaption>
    </figure>
  );
}
