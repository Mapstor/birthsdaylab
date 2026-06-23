"use client";

import { useRef } from "react";
import { DOW_STABILITY } from "@/lib/dayOfWeek";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = { className?: string };

/**
 * Per-year U.S. weekday-vs-weekend birth-rate gap, 1994 to 2014.
 * Scatter dots + linear trendline + 2009/2010 peak callout.
 *
 * The trendline is drawn HERE (opposite of YearlyPremiumSVG on
 * /birth-month, where it was withheld) because the trend is statistically
 * real: R² = 0.77 on a linear fit, and the early-vs-late delta is +8.6 pp,
 * 2× the year-to-year stdev. Same rule on both pages; opposite data;
 * opposite SVG; both honest.
 *
 * The caption on the chart states R², slope, and the Δ-vs-noise
 * justification so readers can verify the trendline is warranted, not
 * imposed. The 2009 peak is callout-marked so the linear summary doesn't
 * paper over the visible peak-and-plateau shape from 2008–2014.
 *
 * Animations: dots fade-and-scale in with a small per-year stagger;
 * trendline draws after dots; mean line and peak callout follow. Reduced
 * motion → final state.
 */
export default function WeekendGapEvolutionSVG({ className }: Props) {
  const W = 1000;
  const H = 400;
  const PAD = { top: 40, right: 40, bottom: 92, left: 64 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const { yearly, stats } = DOW_STABILITY;
  const yMin = 20;
  const yMax = 42;

  const xMin = yearly[0].year;
  const xMax = yearly[yearly.length - 1].year;

  const xOf = (year: number) =>
    PAD.left + ((year - xMin) / (xMax - xMin)) * innerW;
  const yOf = (p: number) =>
    PAD.top + innerH - ((p - yMin) / (yMax - yMin)) * innerH;

  const xTicks = [1994, 1998, 2002, 2006, 2010, 2014];
  const yTicks = [20, 25, 30, 34.22, 38, 42];

  const meanY = yOf(stats.meanPct);

  // Linear trendline endpoints from the regression in build-day-of-week-stability.ts:
  //   gapPct = slope * (year - 1994) + intercept
  const trendStartGap = stats.linearInterceptPct;
  const trendEndGap =
    stats.linearSlopePpPerYear * (xMax - xMin) + stats.linearInterceptPct;
  const trendStart = { x: xOf(xMin), y: yOf(trendStartGap) };
  const trendEnd = { x: xOf(xMax), y: yOf(trendEndGap) };
  const trendLen = Math.hypot(
    trendEnd.x - trendStart.x,
    trendEnd.y - trendStart.y
  );

  const peakYear = stats.maxYear;
  const peakPct = stats.maxPct;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="gap-evol-title gap-evol-desc"
        className="w-full h-auto"
      >
        <title id="gap-evol-title">
          U.S. weekend birth-rate gap by year, 1994 to 2014
        </title>
        <desc id="gap-evol-desc">
          Scatter of twenty-one dots, one per year, showing the percentage
          by which average U.S. weekday births exceed average weekend
          births. The gap rises from about 26.6 percent in 1994 to a peak
          of 38.9 percent in 2009 and 2010, then narrows slightly to 35.6
          percent by 2014. A linear trendline summarizes the overall
          widening; R² is 0.77 and the early-versus-late split is plus 8.6
          percentage points, twice the year-to-year noise band, so the
          trendline is drawn intentionally. The 2009 peak is annotated
          distinctly so the peak-and-plateau shape stays visible.
        </desc>

        {/* Y gridlines + ticks */}
        {yTicks.map((p) => (
          <g key={p}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yOf(p)}
              y2={yOf(p)}
              stroke={p === 34.22 ? "#9aa1ae" : "#e6e8ec"}
              strokeWidth={1}
              strokeDasharray={p === 34.22 ? "5 4" : "3 4"}
              opacity={p === 34.22 ? 0.7 : 0.6}
            />
            <text
              x={PAD.left - 10}
              y={yOf(p) + 4}
              textAnchor="end"
              fontSize={12}
              fontWeight={p === 34.22 ? 600 : 400}
              fill={p === 34.22 ? "#1a2030" : "#6b7383"}
              fontFamily="ui-sans-serif, system-ui"
            >
              {p === 34.22 ? `${p}% (mean)` : `${p}%`}
            </text>
          </g>
        ))}

        {/* X ticks */}
        {xTicks.map((y) => (
          <g key={y}>
            <line
              x1={xOf(y)}
              x2={xOf(y)}
              y1={H - PAD.bottom}
              y2={H - PAD.bottom + 4}
              stroke="#9aa1ae"
            />
            <text
              x={xOf(y)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {y}
            </text>
          </g>
        ))}
        <text
          x={PAD.left + innerW / 2}
          y={H - PAD.bottom + 38}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Year
        </text>
        <text
          transform={`translate(20 ${PAD.top + innerH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Weekday-vs-weekend gap (% per day)
        </text>

        {/* Mean line at 34.22% */}
        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={meanY}
          y2={meanY}
          stroke="#6b7383"
          strokeWidth={1}
          strokeDasharray="5 4"
          opacity={0.6}
          style={{
            opacity: revealed ? 0.6 : 0,
            transition: "opacity 700ms ease 600ms",
          }}
        />

        {/* Linear trendline — DRAWN because the trend is statistically real.
            R² = 0.77, slope = +0.6 pp/year, Δ early-vs-late = +8.6 pp
            (2× the year-to-year stdev). See the chart caption below the SVG. */}
        <line
          x1={trendStart.x}
          y1={trendStart.y}
          x2={trendEnd.x}
          y2={trendEnd.y}
          stroke="#e94a2c"
          strokeWidth={2.5}
          strokeDasharray={revealed ? "0" : `${trendLen} ${trendLen}`}
          strokeDashoffset={revealed ? 0 : trendLen}
          style={{
            transition:
              "stroke-dashoffset 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: "1200ms",
          }}
        />
        <text
          x={trendEnd.x - 8}
          y={trendEnd.y - 8}
          textAnchor="end"
          fontSize={12}
          fontWeight={700}
          fill="#9a2a0e"
          fontFamily="ui-sans-serif, system-ui"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 2300ms",
          }}
        >
          linear trend: +{stats.linearSlopePpPerYear.toFixed(2)} pp/yr · R²={stats.rSquared.toFixed(2)}
        </text>

        {/* 2009 peak callout */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 600ms ease 2600ms",
          }}
        >
          <line
            x1={xOf(peakYear)}
            x2={xOf(peakYear)}
            y1={yOf(peakPct) - 8}
            y2={yOf(peakPct) - 28}
            stroke="#0b0f1a"
            strokeWidth={1.5}
          />
          <polygon
            points={`${xOf(peakYear)},${yOf(peakPct) - 8} ${xOf(peakYear) - 4},${yOf(peakPct) - 14} ${xOf(peakYear) + 4},${yOf(peakPct) - 14}`}
            fill="#0b0f1a"
          />
          <text
            x={xOf(peakYear)}
            y={yOf(peakPct) - 34}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            2009–2010 peak: {peakPct.toFixed(1)}%
          </text>
        </g>

        {/* 1994 start + 2014 end callouts */}
        {[
          { year: 1994, gap: yearly[0].gapPct, label: "1994 start", align: 1 },
          {
            year: 2014,
            gap: yearly[20].gapPct,
            label: "2014 end",
            align: 1,
          },
        ].map((m) => (
          <g
            key={m.year}
            style={{
              opacity: revealed ? 1 : 0,
              transition: "opacity 500ms ease 2800ms",
            }}
          >
            <text
              x={xOf(m.year)}
              y={yOf(m.gap) + 22}
              textAnchor="middle"
              fontSize={11}
              fontWeight={600}
              fill="#1a2030"
              fontFamily="ui-sans-serif, system-ui"
            >
              {m.label}: {m.gap.toFixed(1)}%
            </text>
          </g>
        ))}

        {/* Dots */}
        {yearly.map((y, i) => {
          const cx = xOf(y.year);
          const cy = yOf(y.gapPct);
          const isPeak = y.year === peakYear;
          return (
            <circle
              key={y.year}
              cx={cx}
              cy={cy}
              r={isPeak ? 7 : 5}
              fill={isPeak ? "#e94a2c" : "#1a2030"}
              stroke="#fff"
              strokeWidth={isPeak ? 2 : 1.5}
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? "scale(1)" : "scale(0)",
                transformOrigin: `${cx}px ${cy}px`,
                transition: `opacity 350ms ease ${600 + i * 35}ms, transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1) ${600 + i * 35}ms`,
              }}
            >
              {/* Single string child — multi-expression children inside an
                  SVG <title> were serializing as empty in SSR HTML. The
                  template literal renders identically to the prior prose
                  intent but reaches the served DOM as actual text. */}
              <title>
                {`${y.year}: ${y.gapPct.toFixed(2)}% gap (weekday ${y.weekdayAvgPerDay.toLocaleString()}/day vs weekend ${y.weekendAvgPerDay.toLocaleString()}/day)`}
              </title>
            </circle>
          );
        })}

        {/* Justification caption — printed inside the SVG so it travels with
            the chart anywhere it's embedded. */}
        <text
          x={PAD.left}
          y={H - 18}
          fontSize={11}
          fill="#1a2030"
          fontFamily="ui-sans-serif, system-ui"
        >
          <tspan fontWeight={700}>Trendline drawn intentionally:</tspan>{" "}
          R²={stats.rSquared.toFixed(2)}, slope +
          {stats.linearSlopePpPerYear.toFixed(2)} pp/yr, Δ early-vs-late +
          {stats.earlyLateDeltaPp.toFixed(2)} pp (2× the {stats.stdevPct.toFixed(2)} pp
          year-to-year stdev) — the trend is statistically real.
        </text>
      </svg>
    </figure>
  );
}
