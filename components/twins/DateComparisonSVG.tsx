"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/components/anim/useScrollReveal";
import {
  comparisonBenchmarks,
  computeTwinsForDate,
  formatApprox,
  type TwinsResult,
} from "@/lib/twins";
import { formatLongDate } from "@/lib/rarity";

type Props = {
  /** When set, includes "Your date" as a fourth row (collapses to 3 if
   *  your date IS the peak or the low — no duplicate row). */
  userDate?: { month: number; day: number; result: TwinsResult };
};

const W = 1000;
const H = 280;
const PAD = { top: 56, right: 110, bottom: 28, left: 170 };

/**
 * Date-vs-average comparison chart. Default rows: Sep 9 (U.S. peak),
 * average date, Dec 25 (U.S. low). With a user date set, that row is
 * inserted at its rank — unless the user's date already IS the peak or
 * the low, in which case the chart collapses to three distinct rows
 * (relabeled "Your date (Sep 9 — the U.S. peak)").
 *
 * For Feb 29 the comparison chart is replaced upstream by a small note
 * linking /leap-year (the rarity multiplier doesn't apply to leaplings).
 */
export default function DateComparisonSVG({ userDate }: Props) {
  const { peak, low, average } = comparisonBenchmarks();

  type Row = {
    label: string;
    sub: string;
    worldwide: number;
    accent: boolean;
  };

  const peakRow: Row = {
    label: "September 9",
    sub: "U.S. peak",
    worldwide: peak.worldwide,
    accent: false,
  };
  const avgRow: Row = {
    label: "Average date",
    sub: "Typical day",
    worldwide: average.worldwide,
    accent: false,
  };
  const lowRow: Row = {
    label: "December 25",
    sub: "U.S. low",
    worldwide: low.worldwide,
    accent: false,
  };

  let rows: Row[];
  if (userDate) {
    const { month, day, result } = userDate;
    const isPeak = month === 9 && day === 9;
    const isLow = month === 12 && day === 25;
    const longLabel = formatLongDate(month, day);

    if (isPeak) {
      rows = [
        {
          label: longLabel,
          sub: "Your date — the U.S. peak",
          worldwide: result.worldwide,
          accent: true,
        },
        avgRow,
        lowRow,
      ];
    } else if (isLow) {
      rows = [
        peakRow,
        avgRow,
        {
          label: longLabel,
          sub: "Your date — the U.S. low",
          worldwide: result.worldwide,
          accent: true,
        },
      ];
    } else {
      // Insert the user row in rank order against the three benchmarks.
      const userRow: Row = {
        label: longLabel,
        sub: "Your date",
        worldwide: result.worldwide,
        accent: true,
      };
      const all = [peakRow, avgRow, lowRow, userRow];
      all.sort((a, b) => b.worldwide - a.worldwide);
      rows = all;
    }
  } else {
    rows = [peakRow, avgRow, lowRow];
  }

  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const maxVal = Math.max(...rows.map((r) => r.worldwide));
  const xOf = (v: number) => PAD.left + (v / maxVal) * innerW;
  const rowH = innerH / rows.length;
  const barH = rowH * 0.55;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef, { skip: userDate !== undefined });

  return (
    <figure ref={containerRef} className="mt-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="cmp-title cmp-desc"
        className="w-full h-auto"
      >
        <title id="cmp-title">How your date compares — birthday twins worldwide</title>
        <desc id="cmp-desc">
          A horizontal bar chart comparing the estimated number of people
          worldwide who share a given birthday. September 9 (the U.S.
          peak) has the most, December 25 (the U.S. low) has the fewest,
          and an average date sits between.
          {userDate
            ? ` Your date is highlighted with about ${formatApprox(userDate.result.worldwide)} twins worldwide.`
            : ""}
        </desc>

        <text
          x={PAD.left - 14}
          y={PAD.top - 18}
          textAnchor="start"
          fontSize={13}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          Birthday twins worldwide — by date
        </text>
        <text
          x={W - PAD.right}
          y={PAD.top - 18}
          textAnchor="end"
          fontSize={11}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          honest scale (zero baseline)
        </text>

        {/* X-axis baseline */}
        <line
          x1={PAD.left}
          x2={PAD.left}
          y1={PAD.top}
          y2={H - PAD.bottom}
          stroke="#1a2030"
          strokeWidth={1}
        />

        {rows.map((r, i) => {
          const y = PAD.top + i * rowH + (rowH - barH) / 2;
          const w = xOf(r.worldwide) - PAD.left;
          return (
            <g key={r.label}>
              <text
                x={PAD.left - 14}
                y={y + barH / 2 - 2}
                textAnchor="end"
                fontSize={14}
                fontWeight={r.accent ? 800 : 600}
                fill={r.accent ? "#0b0f1a" : "#1a2030"}
                fontFamily="ui-sans-serif, system-ui"
              >
                {r.label}
              </text>
              <text
                x={PAD.left - 14}
                y={y + barH / 2 + 13}
                textAnchor="end"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {r.sub}
              </text>
              <rect
                x={PAD.left}
                y={y}
                width={w}
                height={barH}
                rx={4}
                fill={r.accent ? "#e94a2c" : "#0e6b78"}
                opacity={r.accent ? 0.95 : 0.85}
                stroke={r.accent ? "#0b0f1a" : "none"}
                strokeWidth={r.accent ? 2 : 0}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: "left center",
                  transform: revealed ? "scaleX(1)" : "scaleX(0)",
                  transition: `transform 600ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 90}ms`,
                }}
              />
              <text
                x={PAD.left + w + 8}
                y={y + barH / 2 + 5}
                fontSize={13}
                fontWeight={r.accent ? 700 : 500}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: `opacity 400ms ease ${i * 90 + 400}ms`,
                }}
              >
                {formatApprox(r.worldwide)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Estimates scale by the date's actual U.S. birth frequency
        (1994–2014 records, reused from{" "}
        <span className="font-medium text-ink-700">the rarity tool</span>),
        applied to world population (~8.2B, U.N.). A typical date has
        about 22 million twins worldwide.
      </figcaption>
    </figure>
  );
}
