"use client";

import { useRef } from "react";
import { LIFE } from "@/lib/lifeExpectancy";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = {
  markedAge?: number;
  /** "both" (default), "male", or "female" — drives label emphasis only;
   *  both lines are always drawn so the chart reads as comparison data. */
  emphasis?: "both" | "male" | "female";
  ariaDescription?: string;
  className?: string;
};

/**
 * Life-expectancy by exact age, M & F lines. Source: SSA 2023 period life
 * table. Used both as a body chart (no marker) and inside the result block
 * (with the user's age marked + callouts). Per the life-expectancy framing
 * memory: this is population data, not a personal prediction — that caveat
 * lives in the surrounding prose.
 *
 * Animations: paths draw in via stroke-dashoffset on scroll-into-view;
 * the marker group (line + dots + callouts) fades + slides in when set.
 * Reduced-motion: final state immediately.
 */
export default function LifeExpectancyCurveSVG({
  markedAge,
  emphasis = "both",
  ariaDescription,
  className,
}: Props) {
  const W = 1000;
  const H = 380;
  const PAD = { top: 28, right: 28, bottom: 40, left: 64 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const rows = LIFE.rows;
  const xMin = 0;
  const xMax = LIFE.maxAge;
  const yMin = 0;
  const yMax = 84;
  const xOf = (a: number) => PAD.left + ((a - xMin) / (xMax - xMin)) * innerW;
  const yOf = (v: number) =>
    PAD.top + innerH - ((v - yMin) / (yMax - yMin)) * innerH;

  const malePath = rows
    .map((r, i) => `${i === 0 ? "M" : "L"}${xOf(r.age).toFixed(2)} ${yOf(r.maleLE).toFixed(2)}`)
    .join(" ");
  const femalePath = rows
    .map((r, i) => `${i === 0 ? "M" : "L"}${xOf(r.age).toFixed(2)} ${yOf(r.femaleLE).toFixed(2)}`)
    .join(" ");

  const xTicks = [0, 18, 30, 40, 50, 65, 80, 100];
  const yTicks = [0, 20, 40, 60, 80];

  const markedRow =
    markedAge !== undefined && markedAge >= 0
      ? rows[Math.min(markedAge, LIFE.maxAge)]
      : null;

  const ariaDesc =
    ariaDescription ??
    "Life expectancy by exact age in the United States, 2023. Two lines: average remaining years of life for men (solid) and women (dashed), falling from about 76 and 81 at birth to single digits past age 90.";

  // Estimated path length for stroke-dasharray. Upper bound is fine —
  // any extra dash sits offscreen.
  const PATH_LEN = innerW + 300;

  const containerRef = useRef<HTMLDivElement>(null);
  // When markedAge is set (result block), skip the scroll-in: the
  // user triggered the result and expects the chart immediately.
  const revealed = useScrollReveal(containerRef, {
    skip: markedAge !== undefined,
  });

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="le-title le-desc"
        className="w-full h-auto"
      >
        <title id="le-title">
          U.S. life expectancy by age, 2023 (SSA period life table)
        </title>
        <desc id="le-desc">{ariaDesc}</desc>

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
              {v}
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
          Avg remaining years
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

        {/* Female (dashed pattern). The native "6 5" dash collides with
            the path-reveal dashoffset, so we draw the dash pattern by
            picking a long single dash whose length matches PATH_LEN at
            full reveal and animate that. To keep the visible dashed
            appearance we render the dash-pattern path twice: a guide
            (the dashed pattern, animated in) on top of an invisible
            full-length stroke. Simpler approach: use one solid stroke
            for reveal, switch to dashed pattern via CSS once revealed. */}
        <path
          d={femalePath}
          fill="none"
          stroke="#0e6b78"
          strokeWidth={emphasis === "male" ? 1.5 : 2.5}
          opacity={emphasis === "male" ? 0.55 : 1}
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
          strokeWidth={emphasis === "female" ? 1.5 : 2.5}
          opacity={emphasis === "female" ? 0.55 : 1}
          strokeDasharray={PATH_LEN}
          strokeDashoffset={revealed ? 0 : PATH_LEN}
          style={{
            transition:
              "stroke-dashoffset 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Legend, top-right */}
        <g transform={`translate(${W - PAD.right - 200} ${PAD.top + 4})`}>
          <line x1={0} y1={6} x2={28} y2={6} stroke="#e94a2c" strokeWidth={2.5} />
          <text x={36} y={10} fontSize={13} fill="#1a2030" fontFamily="ui-sans-serif, system-ui">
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
          <text x={36} y={32} fontSize={13} fill="#1a2030" fontFamily="ui-sans-serif, system-ui">
            Women (dashed)
          </text>
        </g>

        {/* Marked age + callouts — fade + slide in when set + revealed. */}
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
              cy={yOf(markedRow.maleLE)}
              r={6}
              fill="#e94a2c"
              stroke="#fff"
              strokeWidth={2}
            />
            <circle
              cx={xOf(markedRow.age)}
              cy={yOf(markedRow.femaleLE)}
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
            <text
              x={Math.min(xOf(markedRow.age) + 12, W - PAD.right - 110)}
              y={yOf(markedRow.maleLE) - 8}
              fontSize={12}
              fill="#e94a2c"
              fontWeight={600}
              fontFamily="ui-sans-serif, system-ui"
            >
              M: +{markedRow.maleLE.toFixed(1)} yrs
            </text>
            <text
              x={Math.min(xOf(markedRow.age) + 12, W - PAD.right - 110)}
              y={yOf(markedRow.femaleLE) + 16}
              fontSize={12}
              fill="#0e6b78"
              fontWeight={600}
              fontFamily="ui-sans-serif, system-ui"
            >
              F: +{markedRow.femaleLE.toFixed(1)} yrs
            </text>
          </g>
        )}
      </svg>
    </figure>
  );
}
