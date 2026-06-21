"use client";

import { useRef } from "react";
import { LIFE } from "@/lib/lifeExpectancy";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = { className?: string };

/**
 * Sex-gap curve — the difference in average remaining years between
 * women and men at each exact age, from the 2023 SSA period table.
 * Starts at about 5.3 years at birth, narrows monotonically with age
 * toward ~1.3 by age 90. The demographic point: the gap is widest
 * early on and narrows with age. Population data on a 2023 period
 * basis; the caption holds the "not a personal forecast" caveat.
 */
export default function SexGapCurveSVG({ className }: Props) {
  const W = 1000;
  const H = 320;
  const PAD = { top: 28, right: 28, bottom: 40, left: 64 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const rows = LIFE.rows;
  const xMin = 0;
  const xMax = LIFE.maxAge;

  const gaps = rows.map((r) => ({ age: r.age, gap: r.femaleLE - r.maleLE }));
  const yMin = 0;
  const yMax = Math.ceil(Math.max(...gaps.map((g) => g.gap)) + 0.5);

  const xOf = (a: number) =>
    PAD.left + ((a - xMin) / (xMax - xMin)) * innerW;
  const yOf = (v: number) =>
    PAD.top + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  const linePath = gaps
    .map(
      (g, i) =>
        `${i === 0 ? "M" : "L"}${xOf(g.age).toFixed(2)} ${yOf(g.gap).toFixed(2)}`
    )
    .join(" ");
  const areaPath =
    `M${xOf(gaps[0].age).toFixed(2)} ${yOf(0).toFixed(2)} ` +
    gaps
      .map((g) => `L${xOf(g.age).toFixed(2)} ${yOf(g.gap).toFixed(2)}`)
      .join(" ") +
    ` L${xOf(gaps.at(-1)!.age).toFixed(2)} ${yOf(0).toFixed(2)} Z`;

  const xTicks = [0, 18, 30, 50, 65, 80, 100];
  const yTicks = [0, 1, 2, 3, 4, 5, 6];

  const PATH_LEN = innerW + 200;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  // Annotate two endpoints: at birth, and at age 90.
  const gap0 = gaps[0].gap;
  const gap90 = gaps.find((g) => g.age === 90)?.gap ?? gaps.at(-1)!.gap;

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="gap-title gap-desc"
        className="w-full h-auto"
      >
        <title id="gap-title">
          U.S. life-expectancy gap, women minus men, by age (SSA 2023)
        </title>
        <desc id="gap-desc">
          The difference in average remaining years of life between
          American women and men by exact age, on the 2023 SSA period
          basis. The gap starts at about 5.3 years at birth and narrows
          monotonically with age to about 1.3 years by age 90.
          Population average, not a personal forecast.
        </desc>

        {yTicks.map((v) => (
          <g key={v}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yOf(v)}
              y2={yOf(v)}
              stroke="#e6e8ec"
              strokeWidth={1}
            />
            <text
              x={PAD.left - 10}
              y={yOf(v) + 4}
              textAnchor="end"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {v}
            </text>
          </g>
        ))}

        {xTicks.map((a) => (
          <g key={a}>
            <line
              x1={xOf(a)}
              x2={xOf(a)}
              y1={H - PAD.bottom}
              y2={H - PAD.bottom + 4}
              stroke="#9aa1ae"
            />
            <text
              x={xOf(a)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {a}
            </text>
          </g>
        ))}

        <text
          transform={`translate(16 ${PAD.top + innerH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          F − M, years
        </text>
        <text
          x={PAD.left + innerW / 2}
          y={H - 4}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Exact age
        </text>

        {/* Area fill */}
        <path
          d={areaPath}
          fill="#0e6b78"
          fillOpacity={0.12}
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 700ms ease 300ms",
          }}
        />
        {/* Line */}
        <path
          d={linePath}
          fill="none"
          stroke="#0e6b78"
          strokeWidth={2.5}
          strokeDasharray={PATH_LEN}
          strokeDashoffset={revealed ? 0 : PATH_LEN}
          style={{
            transition:
              "stroke-dashoffset 1200ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Endpoint annotations */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 1000ms",
          }}
        >
          <circle cx={xOf(0)} cy={yOf(gap0)} r={4} fill="#0e6b78" />
          <text
            x={xOf(0) + 8}
            y={yOf(gap0) - 6}
            fontSize={12}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            at birth: {gap0.toFixed(1)} yrs
          </text>
          <circle cx={xOf(90)} cy={yOf(gap90)} r={4} fill="#0e6b78" />
          <text
            x={xOf(90) - 8}
            y={yOf(gap90) - 6}
            textAnchor="end"
            fontSize={12}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            at 90: {gap90.toFixed(1)} yrs
          </text>
        </g>
      </svg>
    </figure>
  );
}
