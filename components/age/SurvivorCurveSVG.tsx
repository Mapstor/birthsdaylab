"use client";

import { useRef } from "react";
import { LIFE } from "@/lib/lifeExpectancy";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = {
  /** Optional age marker — when the user has entered a DOB, show where
   *  they sit on each curve. */
  markedAge?: number;
  className?: string;
};

/**
 * Survivor curve — the longevity backbone of the SSA period table.
 * Each line shows how many of an original 100,000-newborn cohort
 * remain alive at each exact age. Population data on a 2023 period
 * basis; not a personal forecast (the surrounding prose and chart
 * caption carry that framing).
 *
 * Median-survival ages (where each line crosses 50,000) are annotated
 * with thin vertical guides — those points are the "median age the
 * cohort reaches".
 *
 * Animations: paths draw in via stroke-dashoffset on scroll-into-view;
 * marker fades + slides in when set. Reduced-motion: final state.
 */
export default function SurvivorCurveSVG({ markedAge, className }: Props) {
  const W = 1000;
  const H = 380;
  const PAD = { top: 28, right: 28, bottom: 40, left: 72 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const rows = LIFE.rows;
  const xMin = 0;
  const xMax = LIFE.maxAge;
  const yMin = 0;
  const yMax = 100_000;
  const xOf = (a: number) => PAD.left + ((a - xMin) / (xMax - xMin)) * innerW;
  const yOf = (v: number) =>
    PAD.top + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  const malePath = rows
    .map(
      (r, i) =>
        `${i === 0 ? "M" : "L"}${xOf(r.age).toFixed(2)} ${yOf(r.maleSurv).toFixed(2)}`
    )
    .join(" ");
  const femalePath = rows
    .map(
      (r, i) =>
        `${i === 0 ? "M" : "L"}${xOf(r.age).toFixed(2)} ${yOf(r.femaleSurv).toFixed(2)}`
    )
    .join(" ");

  const xTicks = [0, 18, 30, 50, 65, 80, 90, 100];
  const yTicks = [0, 25_000, 50_000, 75_000, 100_000];

  const markedRow =
    markedAge !== undefined && markedAge >= 0
      ? rows[Math.min(markedAge, LIFE.maxAge)]
      : null;

  const medianM = LIFE.survival.medianMaleAge;
  const medianF = LIFE.survival.medianFemaleAge;

  const PATH_LEN = innerW + 400;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef, {
    skip: markedAge !== undefined,
  });

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="surv-title surv-desc"
        className="w-full h-auto"
      >
        <title id="surv-title">
          U.S. survivor curve by age, 2023 (SSA period life table)
        </title>
        <desc id="surv-desc">
          Survivors per 100,000 American newborns by exact age, on the
          2023 SSA period basis. Two lines: men (solid, accent) and
          women (dashed). Each line shows how many of the original
          cohort remain at each age. Population average for the U.S.
          Social Security area, not a personal forecast.
        </desc>

        {/* Y gridlines + ticks */}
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
              {v.toLocaleString()}
            </text>
          </g>
        ))}

        {/* X ticks */}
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
          transform={`translate(20 ${PAD.top + innerH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Survivors per 100,000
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

        {/* Median-cohort-reaches-age guides — light vertical lines at the
            points where each line crosses 50,000 (read off lib/
            lifeExpectancy from the build's verified interpolation). */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 600ms ease 1400ms",
          }}
        >
          <line
            x1={xOf(medianM)}
            x2={xOf(medianM)}
            y1={yOf(50_000)}
            y2={H - PAD.bottom}
            stroke="#e94a2c"
            strokeWidth={1}
            strokeDasharray="3 4"
            opacity={0.7}
          />
          <line
            x1={xOf(medianF)}
            x2={xOf(medianF)}
            y1={yOf(50_000)}
            y2={H - PAD.bottom}
            stroke="#0e6b78"
            strokeWidth={1}
            strokeDasharray="3 4"
            opacity={0.7}
          />
          <text
            x={xOf(medianM)}
            y={yOf(50_000) - 6}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill="#e94a2c"
            fontFamily="ui-sans-serif, system-ui"
          >
            men reach ~{Math.round(medianM)}
          </text>
          <text
            x={xOf(medianF)}
            y={yOf(50_000) - 22}
            textAnchor="middle"
            fontSize={11}
            fontWeight={600}
            fill="#0e6b78"
            fontFamily="ui-sans-serif, system-ui"
          >
            women reach ~{Math.round(medianF)}
          </text>
        </g>

        {/* Female (dashed) */}
        <path
          d={femalePath}
          fill="none"
          stroke="#0e6b78"
          strokeWidth={2.5}
          strokeDasharray={revealed ? "6 5" : `${PATH_LEN} ${PATH_LEN}`}
          strokeDashoffset={revealed ? 0 : PATH_LEN}
          style={{
            transition:
              "stroke-dashoffset 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: "150ms",
          }}
        />
        {/* Male (solid, accent) */}
        <path
          d={malePath}
          fill="none"
          stroke="#e94a2c"
          strokeWidth={2.5}
          strokeDasharray={PATH_LEN}
          strokeDashoffset={revealed ? 0 : PATH_LEN}
          style={{
            transition:
              "stroke-dashoffset 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Legend, top-right */}
        <g transform={`translate(${W - PAD.right - 200} ${PAD.top + 4})`}>
          <line
            x1={0}
            y1={6}
            x2={28}
            y2={6}
            stroke="#e94a2c"
            strokeWidth={2.5}
          />
          <text
            x={36}
            y={10}
            fontSize={13}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            Men (solid)
          </text>
          <line
            x1={0}
            y1={28}
            x2={28}
            y2={28}
            stroke="#0e6b78"
            strokeWidth={2.5}
            strokeDasharray="6 5"
          />
          <text
            x={36}
            y={32}
            fontSize={13}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            Women (dashed)
          </text>
        </g>

        {/* User-age marker */}
        {markedRow && (
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? "translateY(0)" : "translateY(-6px)",
              transition:
                "opacity 600ms ease 1000ms, transform 600ms cubic-bezier(0.22, 1, 0.36, 1) 1000ms",
            }}
          >
            <line
              x1={xOf(markedRow.age)}
              x2={xOf(markedRow.age)}
              y1={PAD.top - 4}
              y2={H - PAD.bottom}
              stroke="#1a2030"
              strokeWidth={1.5}
              strokeDasharray="3 4"
            />
            <circle
              cx={xOf(markedRow.age)}
              cy={yOf(markedRow.maleSurv)}
              r={6}
              fill="#e94a2c"
              stroke="#fff"
              strokeWidth={2}
            />
            <circle
              cx={xOf(markedRow.age)}
              cy={yOf(markedRow.femaleSurv)}
              r={6}
              fill="#0e6b78"
              stroke="#fff"
              strokeWidth={2}
            />
            <text
              x={xOf(markedRow.age)}
              y={PAD.top - 8}
              textAnchor="middle"
              fontSize={12}
              fontWeight={700}
              fill="#1a2030"
              fontFamily="ui-sans-serif, system-ui"
            >
              your age: {markedRow.age}
            </text>
          </g>
        )}
      </svg>
    </figure>
  );
}
