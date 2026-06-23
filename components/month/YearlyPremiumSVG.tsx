"use client";

import { useRef } from "react";
import { STABILITY } from "@/lib/birthMonth";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = { className?: string };

/**
 * Per-year September/January birth-rate premium across the 1994–2014
 * window. Scatter dots + horizontal mean line + ±1σ shaded band.
 *
 * Deliberately NO trendline: the early-vs-late delta of −0.40 pp is well
 * inside the year-to-year noise band of ±~3 pp. Drawing a sloped line
 * would assert a direction the data doesn't support. The visual point
 * is: "the dots scatter around a flat horizontal mean", and that's the
 * finding the page makes.
 *
 * Animations: dots fade + scale in with a small per-year stagger; mean
 * line and σ band fade in beneath them. Reduced-motion → final state.
 */
export default function YearlyPremiumSVG({ className }: Props) {
  const W = 1000;
  const H = 360;
  const PAD = { top: 32, right: 40, bottom: 56, left: 64 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const { yearly, stats } = STABILITY;
  const yMin = 0;
  const yMax = 16; // accommodates max ≈13.85 with breathing room

  const xMin = yearly[0].year;
  const xMax = yearly[yearly.length - 1].year;

  const xOf = (year: number) =>
    PAD.left + ((year - xMin) / (xMax - xMin)) * innerW;
  const yOf = (p: number) =>
    PAD.top + innerH - ((p - yMin) / (yMax - yMin)) * innerH;

  const xTicks = [1994, 1998, 2002, 2006, 2010, 2014];
  const yTicks = [0, 4, 8, 10.2, 12, 16];

  const meanY = yOf(stats.meanPct);
  const sigmaTop = yOf(stats.meanPct + stats.stdevPct);
  const sigmaBot = yOf(stats.meanPct - stats.stdevPct);

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="prem-title prem-desc"
        className="w-full h-auto"
      >
        <title id="prem-title">
          Per-year September/January birth-rate premium, 1994 to 2014
        </title>
        <desc id="prem-desc">
          Scatter of 21 dots, one per year, showing the September
          birth-rate-per-day relative to the January rate. A horizontal
          line marks the 21-year mean at 10.2 percent. A lighter shaded
          band shows plus-or-minus one standard deviation around the
          mean. The dots scatter around the mean without an apparent
          trend; the early seven-year average is 10.36 percent and the
          late seven-year average is 9.95 percent, a 0.4 percentage
          point difference well inside the year-to-year noise.
        </desc>

        {/* Y gridlines + ticks */}
        {yTicks.map((p) => (
          <g key={p}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yOf(p)}
              y2={yOf(p)}
              stroke={p === 10.2 ? "#e94a2c" : "#e6e8ec"}
              strokeWidth={p === 10.2 ? 1.2 : 1}
              strokeDasharray={p === 10.2 ? undefined : "3 4"}
              opacity={p === 10.2 ? 0 : 1}
            />
            <text
              x={PAD.left - 10}
              y={yOf(p) + 4}
              textAnchor="end"
              fontSize={12}
              fontWeight={p === 10.2 ? 700 : 400}
              fill={p === 10.2 ? "#9a2a0e" : "#6b7383"}
              fontFamily="ui-sans-serif, system-ui"
            >
              {p}%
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
          y={H - 6}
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
          Sept-vs-Jan premium (% per day)
        </text>

        {/* ±1σ band */}
        <rect
          x={PAD.left}
          y={sigmaTop}
          width={innerW}
          height={sigmaBot - sigmaTop}
          fill="#e94a2c"
          fillOpacity={0.08}
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 700ms ease 200ms",
          }}
        />
        <text
          x={W - PAD.right - 8}
          y={sigmaTop - 4}
          textAnchor="end"
          fontSize={11}
          fill="#9a2a0e"
          fontFamily="ui-sans-serif, system-ui"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 700ms",
          }}
        >
          mean ± 1σ ({stats.stdevPct.toFixed(2)} pp)
        </text>

        {/* Horizontal mean line at meanPct */}
        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={meanY}
          y2={meanY}
          stroke="#e94a2c"
          strokeWidth={2}
          strokeDasharray={revealed ? "0" : `${innerW} ${innerW}`}
          strokeDashoffset={revealed ? 0 : innerW}
          style={{
            transition:
              "stroke-dashoffset 1000ms cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: "400ms",
          }}
        />
        <text
          x={PAD.left + 8}
          y={meanY - 6}
          fontSize={12}
          fontWeight={700}
          fill="#9a2a0e"
          fontFamily="ui-sans-serif, system-ui"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 1100ms",
          }}
        >
          21-year mean: {stats.meanPct.toFixed(2)}%
        </text>

        {/* Min / max year callouts */}
        {[
          { year: stats.minYear, pct: stats.minPct, label: "low" },
          { year: stats.maxYear, pct: stats.maxPct, label: "high" },
        ].map((m) => {
          const py = yOf(m.pct);
          const align = m.label === "high" ? -1 : 1;
          return (
            <g
              key={m.label}
              style={{
                opacity: revealed ? 1 : 0,
                transition: "opacity 600ms ease 1400ms",
              }}
            >
              <text
                x={xOf(m.year)}
                y={py + align * -14}
                textAnchor="middle"
                fontSize={11}
                fontWeight={600}
                fill="#0b0f1a"
                fontFamily="ui-sans-serif, system-ui"
              >
                {m.year}: {m.pct.toFixed(1)}%
              </text>
            </g>
          );
        })}

        {/* Dots */}
        {yearly.map((y, i) => (
          <circle
            key={y.year}
            cx={xOf(y.year)}
            cy={yOf(y.premiumPct)}
            r={5}
            fill="#1a2030"
            stroke="#fff"
            strokeWidth={1.5}
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? "scale(1)" : "scale(0)",
              transformOrigin: `${xOf(y.year)}px ${yOf(y.premiumPct)}px`,
              transition: `opacity 350ms ease ${600 + i * 35}ms, transform 350ms cubic-bezier(0.34, 1.56, 0.64, 1) ${600 + i * 35}ms`,
            }}
          >
            {/* Single string child — multi-expression children inside an
                SVG <title> were serializing as empty in SSR HTML. The
                template literal renders identically to the prior prose
                intent but reaches the served DOM as actual text. */}
            <title>
              {`${y.year}: ${y.premiumPct.toFixed(2)}% premium (Sept ${y.septAvgPerDay.toLocaleString()}/day vs Jan ${y.janAvgPerDay.toLocaleString()}/day)`}
            </title>
          </circle>
        ))}
      </svg>
    </figure>
  );
}
