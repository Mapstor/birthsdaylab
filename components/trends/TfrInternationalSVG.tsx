"use client";

import { useRef } from "react";
import { INTL } from "@/lib/tfrInternational";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = { className?: string };

/**
 * TFR band/cluster strip for /birth-rate-trends §6.
 *
 * UN-direct values only. The only country-specific dot on the chart is
 * the United States at 1.62 (UN-stated). Other countries appear under
 * their UN-named cluster band as a set-membership list, NOT as
 * falsely-precise individual bars.
 *
 * Bands shown:
 *   sub-1.0     [0.7, 1.0]      darkest red    — UN-named: China, Korea, Singapore, Ukraine
 *   ultra-low   [1.0, 1.4]      red            — UN-named: + Italy, Spain
 *   below-replacement [1.4, 2.1]  amber/grey   — US sits here at 1.62
 *   above-replacement [2.1, 5.5]  green
 *   high-fertility    [5.5, 6.5]  deep green   — UN-named: Niger, Chad, Somalia (sub-Saharan Africa, ~6)
 *
 * Reference lines at 1.0, 1.4, 2.1, 2.25 (global 2024), 3.31 (global 1990).
 *
 * Animations: bands fade in left-to-right, reference lines after, US dot
 * lands last. Reduced motion → final state.
 */
export default function TfrInternationalSVG({ className }: Props) {
  const W = 1000;
  const H = 380;
  const PAD = { top: 40, right: 32, bottom: 140, left: 32 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const tfrMin = 0.7;
  const tfrMax = 6.5;
  const xOf = (t: number) =>
    PAD.left + ((t - tfrMin) / (tfrMax - tfrMin)) * innerW;

  type Band = {
    key: string;
    from: number;
    to: number;
    fill: string;
    label: string;
    members: string;
  };
  const subOne = INTL.namedClusters.subOneClub.join(", ");
  const ultra = INTL.namedClusters.ultraLowCluster.join(", ");
  const highFer = INTL.highFertility.namedCountries.join(", ");

  const bands: Band[] = [
    {
      key: "subOne",
      from: tfrMin,
      to: INTL.thresholds.subOne,
      fill: "#7a1d10",
      label: "Sub-1.0 club",
      members: `UN names ${subOne}`,
    },
    {
      key: "ultraLow",
      from: INTL.thresholds.subOne,
      to: INTL.thresholds.ultraLow,
      fill: "#c43922",
      label: "Ultra-low (<1.4)",
      members: `UN names ${ultra} among this cluster`,
    },
    {
      key: "below",
      from: INTL.thresholds.ultraLow,
      to: INTL.thresholds.replacement,
      fill: "#9aa1ae",
      label: "Below replacement",
      members: "US sits here at 1.62",
    },
    {
      key: "above",
      from: INTL.thresholds.replacement,
      to: 5.5,
      fill: "#3d8c5a",
      label: "Above replacement",
      members: "",
    },
    {
      key: "high",
      from: 5.5,
      to: tfrMax,
      fill: "#1f5f3e",
      label: "High-fertility band",
      members: `UN names ${highFer} (sub-Saharan Africa, ~${INTL.highFertility.approxTfr})`,
    },
  ];

  // Reference lines (UN-direct values only).
  const refs: { x: number; label: string; emphasis?: boolean }[] = [
    { x: INTL.thresholds.subOne, label: "1.0" },
    { x: INTL.thresholds.ultraLow, label: "1.4" },
    { x: INTL.thresholds.replacement, label: "2.1 · replacement", emphasis: true },
    { x: INTL.global.tfr2024, label: `${INTL.global.tfr2024} · global 2024` },
    { x: INTL.global.tfr1990, label: `${INTL.global.tfr1990} · global 1990` },
  ];

  // Axis ticks.
  const xTicks = [1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0];

  // Band-strip geometry.
  const stripY = PAD.top + 40;
  const stripH = 44;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="intl-title intl-desc"
        className="w-full h-auto"
      >
        <title id="intl-title">
          U.S. total fertility rate of 1.62 in international context, UN
          WPP 2024 Revision
        </title>
        <desc id="intl-desc">
          Horizontal TFR scale from 0.7 to 6.5 with five colored bands
          marking UN-named groupings. The sub-1.0 club contains China,
          South Korea, Singapore, and Ukraine. The ultra-low cluster
          contains China, Italy, South Korea, and Spain. The United
          States at 1.62 sits in the below-replacement band, below the
          2.1 replacement line and above all the UN-named ultra-low
          cluster countries. The high-fertility band at the far right
          marks sub-Saharan Africa with UN-named examples Niger, Chad,
          and Somalia near 6 births per woman. Global TFR is 2.25 in
          2024 (down from 3.31 in 1990).
        </desc>

        {/* Band strip */}
        {bands.map((b, i) => {
          const x = xOf(b.from);
          const w = xOf(b.to) - xOf(b.from);
          return (
            <g
              key={b.key}
              style={{
                opacity: revealed ? 1 : 0,
                transition: `opacity 500ms ease ${200 + i * 120}ms`,
              }}
            >
              <rect
                x={x}
                y={stripY}
                width={w}
                height={stripH}
                fill={b.fill}
                fillOpacity={0.85}
              />
              <text
                x={x + w / 2}
                y={stripY + stripH / 2 + 5}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="#fff"
                fontFamily="ui-sans-serif, system-ui"
              >
                {b.label}
              </text>
            </g>
          );
        })}

        {/* X axis tick marks + labels below the strip */}
        {xTicks.map((t) => (
          <g key={t}>
            <line
              x1={xOf(t)}
              x2={xOf(t)}
              y1={stripY + stripH}
              y2={stripY + stripH + 4}
              stroke="#9aa1ae"
              strokeWidth={1}
            />
            <text
              x={xOf(t)}
              y={stripY + stripH + 16}
              textAnchor="middle"
              fontSize={10}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {t.toFixed(1)}
            </text>
          </g>
        ))}
        <text
          x={PAD.left + innerW / 2}
          y={stripY + stripH + 36}
          textAnchor="middle"
          fontSize={11}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Total fertility rate (births per woman, UN WPP 2024 Revision)
        </text>

        {/* Reference lines — small ticks above the strip with labels */}
        {refs.map((r, i) => (
          <g
            key={r.label}
            style={{
              opacity: revealed ? 1 : 0,
              transition: `opacity 500ms ease ${800 + i * 120}ms`,
            }}
          >
            <line
              x1={xOf(r.x)}
              x2={xOf(r.x)}
              y1={stripY - 8}
              y2={stripY - 20}
              stroke={r.emphasis ? "#0b0f1a" : "#4b5160"}
              strokeWidth={r.emphasis ? 2 : 1.2}
            />
            <text
              x={xOf(r.x)}
              y={stripY - 26}
              textAnchor="middle"
              fontSize={11}
              fontWeight={r.emphasis ? 700 : 500}
              fill={r.emphasis ? "#0b0f1a" : "#4b5160"}
              fontFamily="ui-sans-serif, system-ui"
            >
              {r.label}
            </text>
          </g>
        ))}

        {/* US dot — the only country-specific marker on the chart */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 600ms ease 1500ms",
          }}
        >
          <circle
            cx={xOf(INTL.usTfr2024)}
            cy={stripY + stripH / 2}
            r={10}
            fill="#e94a2c"
            stroke="#fff"
            strokeWidth={3}
          />
          <line
            x1={xOf(INTL.usTfr2024)}
            x2={xOf(INTL.usTfr2024)}
            y1={stripY + stripH + 8}
            y2={stripY + stripH + 30}
            stroke="#e94a2c"
            strokeWidth={2}
          />
          <text
            x={xOf(INTL.usTfr2024)}
            y={stripY + stripH + 50}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill="#9a2a0e"
            fontFamily="ui-sans-serif, system-ui"
          >
            United States · {INTL.usTfr2024}
          </text>
        </g>

        {/* Cluster member labels below the strip — always visible (no
            mobile toggle), citable content. Smaller font, stacked. */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 1800ms",
          }}
        >
          <text
            x={PAD.left}
            y={H - 64}
            fontSize={11}
            fontWeight={700}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            <tspan fontWeight={700}>UN-named sub-1.0 club:</tspan>{" "}
            <tspan fontWeight={500}>{subOne}</tspan>
          </text>
          <text
            x={PAD.left}
            y={H - 46}
            fontSize={11}
            fontWeight={700}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            <tspan fontWeight={700}>UN-named ultra-low cluster:</tspan>{" "}
            <tspan fontWeight={500}>{ultra}</tspan>
          </text>
          <text
            x={PAD.left}
            y={H - 28}
            fontSize={11}
            fontWeight={700}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            <tspan fontWeight={700}>UN-named high-fertility examples:</tspan>{" "}
            <tspan fontWeight={500}>
              {highFer} (sub-Saharan Africa, ~{INTL.highFertility.approxTfr})
            </tspan>
          </text>
          <text
            x={PAD.left}
            y={H - 10}
            fontSize={10}
            fontStyle="italic"
            fill="#6b7383"
            fontFamily="ui-sans-serif, system-ui"
          >
            Source: {INTL.source.citation}. Cluster lists are UN-named
            illustrative groupings, not exhaustive threshold sets.
          </text>
        </g>
      </svg>
    </figure>
  );
}
