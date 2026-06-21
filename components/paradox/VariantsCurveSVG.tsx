"use client";

import { useRef } from "react";
import {
  pAtLeastTwoShare,
  pAtLeastTriple,
  pAtLeastNearMatch,
} from "@/lib/paradox";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = { className?: string };

/**
 * Three variants overlaid on the same axes:
 *   - Classic ("any two share a birthday"), 50% at n=23
 *   - Triple ("at least three share"), 50% at n=88
 *   - Near-match within 1 calendar day (non-circular), 50% at n=14
 *
 * Each line is plotted from n=1 to 100. The 50% horizontal grid is
 * accented so the three vertical thresholds where each line crosses it
 * are visually anchored.
 *
 * Animations: stroke-dashoffset draw-in on scroll-into-view, staggered
 * across the three lines so the eye picks up which is which. Reduced
 * motion → final state.
 */
export default function VariantsCurveSVG({ className }: Props) {
  const W = 1000;
  const H = 380;
  const PAD = { top: 32, right: 40, bottom: 48, left: 64 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const nMin = 1;
  const nMax = 100;
  const xOf = (n: number) => PAD.left + ((n - nMin) / (nMax - nMin)) * innerW;
  const yOf = (p: number) => PAD.top + innerH - p * innerH;

  // Three series. Each capped to its defined-domain ceiling — near-match
  // is undefined past n=183 but the chart only goes to 100, so the simple
  // value works everywhere.
  type Series = {
    key: string;
    label: string;
    color: string;
    dash?: string;
    fn: (n: number) => number;
    threshold: number;
  };
  const series: Series[] = [
    {
      key: "near",
      label: "Within 1 day (near-match)",
      color: "#0e6b78",
      dash: "8 4",
      fn: pAtLeastNearMatch,
      threshold: 14,
    },
    {
      key: "classic",
      label: "Classic (any two share)",
      color: "#e94a2c",
      fn: pAtLeastTwoShare,
      threshold: 23,
    },
    {
      key: "triple",
      label: "At least three share",
      color: "#6b46c1",
      dash: "3 4",
      fn: pAtLeastTriple,
      threshold: 88,
    },
  ];

  const paths = series.map((s) => {
    const d = [];
    for (let n = nMin; n <= nMax; n++) {
      d.push(`${n === nMin ? "M" : "L"}${xOf(n).toFixed(2)} ${yOf(s.fn(n)).toFixed(2)}`);
    }
    return { ...s, d: d.join(" ") };
  });

  const xTicks = [1, 14, 23, 50, 88, 100];
  const yTicks = [
    { p: 0, label: "0" },
    { p: 0.25, label: "25%" },
    { p: 0.5, label: "50%" },
    { p: 0.75, label: "75%" },
    { p: 1, label: "100%" },
  ];

  const PATH_LEN = innerW + 200;
  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="variants-title variants-desc"
        className="w-full h-auto"
      >
        <title id="variants-title">
          Three birthday-paradox variants, group size 1 to 100
        </title>
        <desc id="variants-desc">
          Three curves on the same axes. Near-match within 1 day crosses
          50% at n=14, the classic "any two share" crosses 50% at n=23,
          and "at least three share" crosses 50% at n=88. All three
          probabilities rise toward 100 percent as group size grows.
        </desc>

        {/* Y gridlines */}
        {yTicks.map((t) => (
          <g key={t.p}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yOf(t.p)}
              y2={yOf(t.p)}
              stroke={t.p === 0.5 ? "#1a2030" : "#e6e8ec"}
              strokeWidth={t.p === 0.5 ? 1.2 : 1}
              strokeDasharray={t.p === 0.5 ? "5 4" : undefined}
              opacity={t.p === 0.5 ? 0.6 : 1}
            />
            <text
              x={PAD.left - 10}
              y={yOf(t.p) + 4}
              textAnchor="end"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {t.label}
            </text>
          </g>
        ))}

        {/* X ticks */}
        {xTicks.map((n) => (
          <g key={n}>
            <line
              x1={xOf(n)}
              x2={xOf(n)}
              y1={H - PAD.bottom}
              y2={H - PAD.bottom + 4}
              stroke="#9aa1ae"
            />
            <text
              x={xOf(n)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={12}
              fontWeight={[14, 23, 88].includes(n) ? 700 : 400}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {n}
            </text>
          </g>
        ))}
        <text
          x={PAD.left + innerW / 2}
          y={H - 4}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Group size (n)
        </text>
        <text
          transform={`translate(20 ${PAD.top + innerH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Probability
        </text>

        {/* Threshold callouts at the 50% crossings */}
        {paths.map((s, i) => {
          const px = xOf(s.threshold);
          const py = yOf(0.5);
          return (
            <g
              key={`th-${s.key}`}
              style={{
                opacity: revealed ? 1 : 0,
                transition: `opacity 500ms ease ${1200 + i * 200}ms`,
              }}
            >
              <line
                x1={px}
                x2={px}
                y1={py}
                y2={H - PAD.bottom}
                stroke={s.color}
                strokeWidth={1}
                strokeDasharray="2 3"
                opacity={0.7}
              />
              <circle cx={px} cy={py} r={4} fill={s.color} />
            </g>
          );
        })}

        {/* Lines (drawn in series order, but rendered: near + triple
            first, classic last so the canonical curve sits on top). */}
        {paths.map((s, i) => (
          <path
            key={s.key}
            d={s.d}
            fill="none"
            stroke={s.color}
            strokeWidth={s.key === "classic" ? 2.8 : 2.2}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={
              revealed ? s.dash ?? "0" : `${PATH_LEN} ${PATH_LEN}`
            }
            strokeDashoffset={revealed ? 0 : PATH_LEN}
            style={{
              transition: `stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 200}ms`,
            }}
          />
        ))}

        {/* Legend, top-left inside the plot */}
        <g transform={`translate(${PAD.left + 12} ${PAD.top + 8})`}>
          {paths.map((s, i) => (
            <g key={s.key} transform={`translate(0 ${i * 18})`}>
              <line
                x1={0}
                x2={28}
                y1={6}
                y2={6}
                stroke={s.color}
                strokeWidth={s.key === "classic" ? 2.8 : 2.2}
                strokeDasharray={s.dash}
              />
              <text
                x={36}
                y={10}
                fontSize={13}
                fontWeight={s.key === "classic" ? 700 : 500}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {s.label} · 50% at n={s.threshold}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </figure>
  );
}
