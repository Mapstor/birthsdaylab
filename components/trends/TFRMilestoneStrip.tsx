"use client";

import { useRef } from "react";
import {
  REPLACEMENT_TFR,
  TFR_MILESTONES,
} from "@/lib/birthRateTrends";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * Light milestone strip for the TFR story. TFR is NOT a dense column
 * in the vendored CSV (it's a separate NCHS series), so this is a
 * sourced-prose visual — four annotated points and the 2.1 replacement
 * reference line — not a dense plotted curve.
 *
 * Scroll-into-view: the dots scale in (transform: scale 0→1) and the
 * 2.1 reference line fades in. Reduced-motion: final state immediately
 * (the useScrollReveal hook returns visible=true on reduced motion).
 */
export default function TFRMilestoneStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(ref);

  const W = 1000;
  const H = 220;
  const PAD = { top: 36, right: 60, bottom: 60, left: 80 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const yearMin = 1950;
  const yearMax = 2025;
  const tfrMin = 0;
  const tfrMax = 4;

  const xOf = (yr: number) =>
    PAD.left + ((yr - yearMin) / (yearMax - yearMin)) * innerW;
  const yOf = (v: number) =>
    PAD.top + innerH - ((v - tfrMin) / (tfrMax - tfrMin)) * innerH;

  // Below-replacement band runs from 1972 (first year < 2.1) to 2025.
  const bandX1 = xOf(1972);
  const bandX2 = xOf(2025);
  const bandY1 = yOf(REPLACEMENT_TFR);
  const bandY2 = yOf(0);

  return (
    <figure ref={ref}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="tfr-title tfr-desc"
        className="w-full h-auto"
      >
        <title id="tfr-title">
          U.S. total fertility rate — four sourced milestones
        </title>
        <desc id="tfr-desc">
          Four milestone points on a 1950–2025 timeline showing the U.S.
          total fertility rate (TFR): 3.77 at the 1957 Baby Boom peak;
          2.01 in 1972, the first year below the 2.1 replacement level;
          2.12 in 2007, a brief return to replacement; 1.62 in 2023, a
          record low. The 2.1 replacement line is shown as a dashed
          reference.
        </desc>

        {/* Y axis ticks at 0, 1, 2, 2.1, 3, 4 */}
        {[0, 1, 2, 3, 4].map((v) => (
          <line
            key={v}
            x1={PAD.left}
            x2={W - PAD.right}
            y1={yOf(v)}
            y2={yOf(v)}
            stroke="#f5f6f8"
          />
        ))}

        {/* X-axis baseline */}
        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={yOf(0)}
          y2={yOf(0)}
          stroke="#c4c9d2"
          strokeWidth={1}
        />

        {/* Below-replacement band */}
        <rect
          x={bandX1}
          y={bandY1}
          width={bandX2 - bandX1}
          height={bandY2 - bandY1}
          fill="#ff5a3c"
          fillOpacity={revealed ? 0.08 : 0}
          style={{
            transition: "fill-opacity 800ms ease 200ms",
          }}
        />
        <text
          x={(bandX1 + bandX2) / 2}
          y={bandY1 + 18}
          textAnchor="middle"
          fontSize={11}
          fontWeight={600}
          fill="#e94a2c"
          fontFamily="ui-sans-serif, system-ui"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 600ms ease 400ms",
          }}
        >
          below replacement since 1972
        </text>

        {/* 2.1 replacement reference line */}
        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={yOf(REPLACEMENT_TFR)}
          y2={yOf(REPLACEMENT_TFR)}
          stroke="#0e6b78"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 700ms ease",
          }}
        />
        <text
          x={W - PAD.right - 4}
          y={yOf(REPLACEMENT_TFR) - 6}
          textAnchor="end"
          fontSize={11}
          fontWeight={600}
          fill="#0e6b78"
          fontFamily="ui-sans-serif, system-ui"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 700ms ease",
          }}
        >
          replacement = 2.1
        </text>

        {/* Y ticks labels (numeric) */}
        {[0, 1, 2, 3, 4].map((v) => (
          <text
            key={v}
            x={PAD.left - 8}
            y={yOf(v) + 4}
            textAnchor="end"
            fontSize={11}
            fill="#6b7383"
            fontFamily="ui-sans-serif, system-ui"
          >
            {v}.0
          </text>
        ))}

        {/* X ticks (decades) */}
        {[1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].map((yr) => (
          <g key={yr}>
            <line
              x1={xOf(yr)}
              x2={xOf(yr)}
              y1={yOf(0)}
              y2={yOf(0) + 4}
              stroke="#9aa1ae"
            />
            <text
              x={xOf(yr)}
              y={yOf(0) + 18}
              textAnchor="middle"
              fontSize={11}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {yr}
            </text>
          </g>
        ))}

        {/* Milestone dots — scale in with stagger */}
        {TFR_MILESTONES.map((m, i) => {
          const cx = xOf(m.year);
          const cy = yOf(m.tfr);
          const labelAbove = m.tfr > REPLACEMENT_TFR;
          return (
            <g
              key={m.year}
              style={{
                transformBox: "fill-box",
                transformOrigin: `${cx}px ${cy}px`,
                transform: revealed ? "scale(1)" : "scale(0)",
                transition:
                  "transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1)",
                transitionDelay: `${i * 90 + 400}ms`,
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={7}
                fill="#ff5a3c"
                stroke="#fff"
                strokeWidth={2}
              />
              <text
                x={cx}
                y={labelAbove ? cy - 16 : cy + 24}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {m.tfr.toFixed(2)}
              </text>
              <text
                x={cx}
                y={labelAbove ? cy - 30 : cy + 38}
                textAnchor="middle"
                fontSize={10}
                fill="#4a5366"
                fontFamily="ui-sans-serif, system-ui"
              >
                {m.year} · {m.note}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        TFR milestones are sourced prose (CDC/NCHS), not derived from
        the dense annual CSV vendored for the trend chart above. The 2.1
        line is the conventional replacement-fertility reference.
      </figcaption>
    </figure>
  );
}
