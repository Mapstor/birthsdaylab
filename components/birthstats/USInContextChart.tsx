"use client";

import { BIRTH_STATS, usBelowPeakPct } from "@/lib/birthStats";
import CountUpText from "@/components/anim/CountUpText";
import ScrollReveal from "@/components/anim/ScrollReveal";

/**
 * Three vertical bars: 2007 peak vs 2024 final vs 2025 provisional. On
 * scroll-into-view the bars grow up (transform: scaleY from 0 to 1), the
 * "≈16% below peak" arrow strokes in via stroke-dasharray, and the
 * figures count up. Reduced-motion shows the final state immediately
 * (transitions don't fire when prefers-reduced-motion is set).
 *
 * The chart area's height is reserved with min-h on the outer container,
 * so growing the bars from height 0 doesn't cause layout shift. Bars
 * use transform-origin: bottom so they grow upward from the x-axis.
 */
export default function USInContextChart() {
  const us = BIRTH_STATS.us;
  const belowPeak = Math.round(usBelowPeakPct() * 100);

  const W = 1000;
  const H = 460;
  const PAD = { top: 120, right: 40, bottom: 90, left: 80 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const yMax = 5_000_000;
  const yOf = (v: number) => PAD.top + innerH - (v / yMax) * innerH;
  const colW = innerW / 3;
  const barW = colW * 0.48;

  type Bar = {
    label: string;
    sub: string;
    value: number;
    fill: string;
  };
  const bars: Bar[] = [
    { label: "2007", sub: "peak", value: us.peakBirths, fill: "#9aa1ae" },
    { label: "2024", sub: "final", value: us.final2024, fill: "#e94a2c" },
    {
      label: "2025*",
      sub: "provisional",
      value: us.provisional2025,
      fill: "#ff5a3c",
    },
  ];

  return (
    <ScrollReveal threshold={0.25}>
      {(visible) => {
        const peakX = PAD.left + 0 * colW + colW / 2;
        const final2024X = PAD.left + 1 * colW + colW / 2;
        const peakY = yOf(us.peakBirths) - 38;
        const finalY = yOf(us.final2024) - 38;
        const arrowY = Math.min(peakY, finalY);
        // Build the L-shaped polyline as a single path so we can stroke it
        // with dasharray.
        const arrowPath = `M ${peakX} ${peakY} L ${peakX} ${arrowY} L ${final2024X} ${arrowY} L ${final2024X} ${finalY}`;
        const arrowLen = 600; // generous upper bound; CSS handles via dasharray

        return (
          <figure>
            <svg
              viewBox={`0 0 ${W} ${H}`}
              role="img"
              aria-labelledby="usctx-title usctx-desc"
              className="w-full h-auto"
            >
              <title id="usctx-title">
                U.S. births: 2007 peak versus 2024 and 2025
              </title>
              <desc id="usctx-desc">
                Three vertical bars comparing the U.S. all-time annual
                birth peak — 4,316,233 in 2007 — against 3,628,934 (2024
                final) and 3,606,400 (2025 provisional). 2024 sits about
                16 percent below the 2007 peak.
              </desc>

              <text
                x={PAD.left}
                y={30}
                fontSize={15}
                fontWeight={700}
                fill="#0b0f1a"
                fontFamily="ui-sans-serif, system-ui"
              >
                U.S. annual births — peak (2007) vs the latest two years
              </text>
              <text
                x={PAD.left}
                y={50}
                fontSize={12}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                See /birth-rate-trends for the full multi-year series (in progress).
              </text>

              {[0, 1_000_000, 2_000_000, 3_000_000, 4_000_000, 5_000_000].map(
                (v) => (
                  <g key={v}>
                    <line
                      x1={PAD.left}
                      x2={W - PAD.right}
                      y1={yOf(v)}
                      y2={yOf(v)}
                      stroke="#e6e8ec"
                    />
                    <text
                      x={PAD.left - 10}
                      y={yOf(v) + 4}
                      textAnchor="end"
                      fontSize={12}
                      fill="#6b7383"
                      fontFamily="ui-sans-serif, system-ui"
                    >
                      {v === 0 ? "0" : `${(v / 1_000_000).toFixed(0)}M`}
                    </text>
                  </g>
                )
              )}

              {bars.map((b, i) => {
                const x = PAD.left + i * colW + (colW - barW) / 2;
                const yTop = yOf(b.value);
                const h = H - PAD.bottom - yTop;
                const baseY = H - PAD.bottom; // x-axis
                return (
                  <g key={b.label}>
                    {/* Bar — transform-origin at bottom so it grows up. */}
                    <rect
                      x={x}
                      y={yTop}
                      width={barW}
                      height={h}
                      rx={4}
                      fill={b.fill}
                      opacity={b.label === "2007" ? 0.85 : 0.95}
                      style={{
                        transformBox: "fill-box",
                        transformOrigin: `${x + barW / 2}px ${baseY}px`,
                        transform: visible ? "scaleY(1)" : "scaleY(0)",
                        transition:
                          "transform 900ms cubic-bezier(0.22, 1, 0.36, 1)",
                        transitionDelay: `${i * 80}ms`,
                      }}
                    />
                    <text
                      x={x + barW / 2}
                      y={yTop - 22}
                      textAnchor="middle"
                      fontSize={18}
                      fontWeight={700}
                      fill="#0b0f1a"
                      fontFamily="ui-sans-serif, system-ui"
                      className="tabular-nums"
                      style={{
                        opacity: visible ? 1 : 0,
                        transition: "opacity 600ms ease",
                        transitionDelay: `${i * 80 + 300}ms`,
                      }}
                    >
                      <CountUpText to={b.value} trigger={visible} />
                    </text>
                    <text
                      x={x + barW / 2}
                      y={yTop - 6}
                      textAnchor="middle"
                      fontSize={11}
                      fill="#4a5366"
                      fontFamily="ui-sans-serif, system-ui"
                      style={{
                        opacity: visible ? 1 : 0,
                        transition: "opacity 600ms ease",
                        transitionDelay: `${i * 80 + 300}ms`,
                      }}
                    >
                      {b.sub}
                    </text>
                    <text
                      x={x + barW / 2}
                      y={H - PAD.bottom + 22}
                      textAnchor="middle"
                      fontSize={14}
                      fontWeight={600}
                      fill="#1a2030"
                      fontFamily="ui-sans-serif, system-ui"
                    >
                      {b.label}
                    </text>
                  </g>
                );
              })}

              {/* Arrow path that draws in via stroke-dasharray */}
              <g>
                <path
                  d={arrowPath}
                  fill="none"
                  stroke="#1a2030"
                  strokeWidth={1.5}
                  strokeDasharray={arrowLen}
                  strokeDashoffset={visible ? 0 : arrowLen}
                  style={{
                    transition:
                      "stroke-dashoffset 1200ms cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: "600ms",
                  }}
                />
                {/* Arrowhead */}
                <polygon
                  points={`${final2024X - 5},${finalY - 6} ${final2024X + 5},${finalY - 6} ${final2024X},${finalY}`}
                  fill="#1a2030"
                  style={{
                    opacity: visible ? 1 : 0,
                    transition: "opacity 400ms ease",
                    transitionDelay: "1700ms",
                  }}
                />
                <text
                  x={(peakX + final2024X) / 2}
                  y={arrowY - 8}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={700}
                  fill="#1a2030"
                  fontFamily="ui-sans-serif, system-ui"
                  style={{
                    opacity: visible ? 1 : 0,
                    transition: "opacity 400ms ease",
                    transitionDelay: "1500ms",
                  }}
                >
                  ≈ {belowPeak}% below peak
                </text>
              </g>

              <text
                x={W - PAD.right}
                y={H - 14}
                textAnchor="end"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                *2025 provisional (CDC/NCHS Vital Statistics Rapid Release No. 43)
              </text>
            </svg>
          </figure>
        );
      }}
    </ScrollReveal>
  );
}
