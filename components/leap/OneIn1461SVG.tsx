"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * The 1-in-1,461 rarity visual. A 4-band stack — three 365-day rows (years
 * Y, Y+1, Y+2) and one 366-day row (year Y+3, the leap year). All dots are
 * pale except the single Feb 29 dot in the leap-year row, accent-coloured.
 *
 * Why this idiom: it supports the "year by year, here's the one extra day"
 * prose framing. A 1,461-dot grid is visually striking but illegible at any
 * reasonable size — you can't see the "four years" structure. The stack
 * keeps the rhythm.
 *
 * Scroll-draw: bands fade in top-to-bottom, the highlighted dot scales in
 * last. Reduced-motion: bands and dot snap to final state.
 */
export default function OneIn1461SVG() {
  // 36 columns × 31 rows would be the cleanest "calendar block" feeling
  // (≈ a month's grid). 31 columns × ~12 rows per year is closer to a
  // year-as-month-strip read. We go with 31 columns: each row visually
  // resembles a month, and the bands stack cleanly.
  const COLS = 31;
  const ROW_HEIGHT_YEAR = Math.ceil(365 / COLS); // 12 rows for 365 (one short)
  const ROW_HEIGHT_LEAP = Math.ceil(366 / COLS); // 12 rows for 366

  const W = 1000;
  const PAD = { top: 36, right: 24, bottom: 32, left: 96 };
  const innerW = W - PAD.left - PAD.right;
  const dotSize = innerW / COLS;
  const bandGap = 22;

  // Each band's height is rows * dotSize, plus a small label gutter.
  function bandHeight(rows: number) {
    return rows * dotSize + 14; // 14px label gutter at top
  }
  const yearBandHeights = [
    bandHeight(ROW_HEIGHT_YEAR),
    bandHeight(ROW_HEIGHT_YEAR),
    bandHeight(ROW_HEIGHT_YEAR),
    bandHeight(ROW_HEIGHT_LEAP),
  ];
  const H =
    PAD.top +
    yearBandHeights.reduce((s, h) => s + h, 0) +
    bandGap * 3 +
    PAD.bottom;

  // Feb 29 = day 60 (1-indexed) of the leap year (31 Jan + 29 Feb = 60).
  const FEB29_INDEX = 60 - 1; // 0-indexed for grid

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  // Compute per-band starting Y.
  const bandYs: number[] = [];
  {
    let y = PAD.top;
    for (let i = 0; i < 4; i++) {
      bandYs.push(y);
      y += yearBandHeights[i] + (i < 3 ? bandGap : 0);
    }
  }

  return (
    <figure ref={containerRef} className="mt-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="rare-title rare-desc"
        className="w-full h-auto"
      >
        <title id="rare-title">
          One Feb 29 in every 1,461 days
        </title>
        <desc id="rare-desc">
          A stack of four rows representing 1,461 days of a four-year
          cycle. Three rows of 365 dots and one row of 366 — that fourth
          row is the leap year. A single dot is highlighted in accent
          colour: February 29, the one extra day in every 1,461.
        </desc>

        {/* Band labels and dot grids */}
        {[0, 1, 2, 3].map((bandIdx) => {
          const isLeap = bandIdx === 3;
          const dayCount = isLeap ? 366 : 365;
          const rows = Math.ceil(dayCount / COLS);
          const y0 = bandYs[bandIdx] + 14; // label gutter
          return (
            <g
              key={bandIdx}
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? "translateY(0)" : "translateY(6px)",
                transition: "opacity 500ms ease, transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
                transitionDelay: revealed ? `${bandIdx * 140}ms` : "0ms",
              }}
            >
              <text
                x={PAD.left - 12}
                y={bandYs[bandIdx] + 10}
                textAnchor="end"
                fontSize={12}
                fontWeight={isLeap ? 700 : 500}
                fill={isLeap ? "#0b0f1a" : "#4a5366"}
                fontFamily="ui-sans-serif, system-ui"
              >
                Year {bandIdx + 1}
                {isLeap ? " (leap)" : ""}
              </text>
              <text
                x={PAD.left - 12}
                y={bandYs[bandIdx] + 24}
                textAnchor="end"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {dayCount} days
              </text>

              {/* Dots */}
              {Array.from({ length: dayCount }).map((_, dayIdx) => {
                const col = dayIdx % COLS;
                const row = Math.floor(dayIdx / COLS);
                const cx = PAD.left + col * dotSize + dotSize / 2;
                const cy = y0 + row * dotSize + dotSize / 2;
                const isFeb29 = isLeap && dayIdx === FEB29_INDEX;
                return (
                  <circle
                    key={dayIdx}
                    cx={cx}
                    cy={cy}
                    r={isFeb29 ? dotSize * 0.42 : dotSize * 0.3}
                    fill={isFeb29 ? "#e94a2c" : "#cbd1da"}
                    style={
                      isFeb29
                        ? {
                            transformBox: "fill-box",
                            transformOrigin: "center",
                            transform: revealed ? "scale(1)" : "scale(0)",
                            transition:
                              "transform 600ms cubic-bezier(0.34, 1.4, 0.64, 1)",
                            transitionDelay: revealed ? "680ms" : "0ms",
                          }
                        : undefined
                    }
                  />
                );
              })}
            </g>
          );
        })}

        {/* Annotation pointing at Feb 29 — its target is the highlighted
            circle on band 3. Computed in same coords as the dot grid. */}
        {(() => {
          const col = FEB29_INDEX % COLS;
          const row = Math.floor(FEB29_INDEX / COLS);
          const y0 = bandYs[3] + 14;
          const cx = PAD.left + col * dotSize + dotSize / 2;
          const cy = y0 + row * dotSize + dotSize / 2;
          // The highlighted dot lands near the right edge of the row.
          // Float the annotation arrow + text TO THE LEFT so the label
          // doesn't get clipped at the viewBox boundary.
          return (
            <g
              style={{
                opacity: revealed ? 1 : 0,
                transition: "opacity 500ms ease 1100ms",
              }}
            >
              <line
                x1={cx - dotSize * 0.7}
                y1={cy}
                x2={cx - dotSize * 3.2}
                y2={cy}
                stroke="#0b0f1a"
                strokeWidth={1.5}
              />
              <text
                x={cx - dotSize * 3.5}
                y={cy + 4}
                textAnchor="end"
                fontSize={12}
                fontWeight={700}
                fill="#0b0f1a"
                fontFamily="ui-sans-serif, system-ui"
              >
                Feb 29 — the one extra day
              </text>
            </g>
          );
        })()}
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Four years = 1,461 days (3 × 365 + 366). One of those days is Feb
        29 — about 1 in 1,461, or roughly 0.068%. The observed share on
        the BirthdayLab rarity page is even lower (0.0613%) because
        scheduled deliveries avoid the date.
      </figcaption>
    </figure>
  );
}
