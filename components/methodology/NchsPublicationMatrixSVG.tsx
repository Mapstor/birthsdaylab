"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * NCHS publication-status matrix — which natality variables are exposed
 * publicly versus held in restricted-use files, by series. Makes the
 * "why the day-of-year series stops at 2014" answer visible: day-of-month
 * is the only suppressed dimension in CDC's current public natality.
 *
 * Cells: ● public / ◯ restricted (with text label).
 */
export default function NchsPublicationMatrixSVG() {
  const W = 1000;
  const H = 320;
  const PAD = { top: 84, right: 24, bottom: 36, left: 220 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const VARIABLES = [
    "Year",
    "Month",
    "Day of week",
    "Day of month",
    "State",
    "Mother's age",
  ];
  const SERIES = [
    {
      label: "CDC WONDER public natality",
      cells: [
        "public",
        "public",
        "public",
        "restricted",
        "public",
        "public",
      ],
    },
    {
      label: "NCHS public-use natality files",
      cells: [
        "public",
        "public",
        "public",
        "restricted",
        "public",
        "public",
      ],
    },
    {
      label: "FiveThirtyEight 1994–2014 series",
      cells: ["public", "public", "public", "public", "—", "—"],
      isStale: true,
    },
    {
      label: "NCHS restricted-use natality files",
      cells: [
        "public",
        "public",
        "public",
        "restricted-irb",
        "public",
        "public",
      ],
      isRestricted: true,
    },
  ];
  type Status = "public" | "restricted" | "restricted-irb" | "—";

  const colCount = VARIABLES.length;
  const rowCount = SERIES.length;
  const colW = innerW / colCount;
  const rowH = innerH / rowCount;
  const colCx = (i: number) => PAD.left + (i + 0.5) * colW;
  const rowCy = (i: number) => PAD.top + (i + 0.5) * rowH;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  function cellSymbol(s: Status): {
    fill: string;
    stroke: string;
    label: string;
    weight: number;
  } {
    if (s === "public") {
      return {
        fill: "#0e6b78",
        stroke: "#0e6b78",
        label: "public",
        weight: 600,
      };
    }
    if (s === "restricted") {
      return {
        fill: "none",
        stroke: "#e94a2c",
        label: "restricted",
        weight: 600,
      };
    }
    if (s === "restricted-irb") {
      return {
        fill: "#ffe2d9",
        stroke: "#e94a2c",
        label: "IRB-approved only",
        weight: 600,
      };
    }
    return {
      fill: "none",
      stroke: "#9aa1ae",
      label: "—",
      weight: 400,
    };
  }

  return (
    <figure ref={containerRef} className="mt-4">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="pub-title pub-desc"
        className="w-full h-auto"
      >
        <title id="pub-title">
          NCHS natality publication status by variable and series
        </title>
        <desc id="pub-desc">
          A grid showing which U.S. natality variables are exposed in
          each NCHS public series. Day-of-month is the only variable
          currently restricted to NCHS's restricted-use files; the
          FiveThirtyEight 1994–2014 series captured it before the
          restriction was applied. That's the reason BirthdayLab's
          day-resolution rarity rankings end at 2014.
        </desc>

        {/* Header row — variable labels */}
        {VARIABLES.map((v, i) => (
          <text
            key={v}
            x={colCx(i)}
            y={PAD.top - 16}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
            style={{
              opacity: revealed ? 1 : 0,
              transition: `opacity 400ms ease ${i * 60}ms`,
            }}
          >
            {v}
          </text>
        ))}

        {/* Rows */}
        {SERIES.map((series, rIdx) => {
          const cy = rowCy(rIdx);
          return (
            <g key={series.label}>
              {/* Series label */}
              <text
                x={PAD.left - 14}
                y={cy - 4}
                textAnchor="end"
                fontSize={12}
                fontWeight={600}
                fill="#0b0f1a"
                fontFamily="ui-sans-serif, system-ui"
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: `opacity 400ms ease ${rIdx * 90}ms`,
                }}
              >
                {series.label}
              </text>
              {series.isStale ? (
                <text
                  x={PAD.left - 14}
                  y={cy + 11}
                  textAnchor="end"
                  fontSize={10}
                  fill="#6b7383"
                  fontFamily="ui-sans-serif, system-ui"
                  style={{
                    opacity: revealed ? 1 : 0,
                    transition: `opacity 400ms ease ${rIdx * 90 + 60}ms`,
                  }}
                >
                  (frozen 2014)
                </text>
              ) : null}

              {/* Cells */}
              {series.cells.map((status, cIdx) => {
                const sym = cellSymbol(status as Status);
                const cx = colCx(cIdx);
                return (
                  <g
                    key={cIdx}
                    style={{
                      opacity: revealed ? 1 : 0,
                      transition: `opacity 500ms ease ${cIdx * 60 + rIdx * 90 + 220}ms`,
                    }}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={9}
                      fill={sym.fill}
                      stroke={sym.stroke}
                      strokeWidth={1.6}
                    />
                    <text
                      x={cx}
                      y={cy + 24}
                      textAnchor="middle"
                      fontSize={10}
                      fontWeight={sym.weight}
                      fill="#1a2030"
                      fontFamily="ui-sans-serif, system-ui"
                    >
                      {sym.label}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Legend */}
        <g
          transform={`translate(${PAD.left}, ${H - 14})`}
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 400ms ease 800ms",
          }}
        >
          <circle cx={0} cy={-5} r={6} fill="#0e6b78" />
          <text
            x={12}
            y={0}
            fontSize={11}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            public
          </text>
          <circle
            cx={80}
            cy={-5}
            r={6}
            fill="none"
            stroke="#e94a2c"
            strokeWidth={1.6}
          />
          <text
            x={92}
            y={0}
            fontSize={11}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            restricted
          </text>
          <circle
            cx={186}
            cy={-5}
            r={6}
            fill="#ffe2d9"
            stroke="#e94a2c"
            strokeWidth={1.6}
          />
          <text
            x={198}
            y={0}
            fontSize={11}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            IRB-approved researchers only
          </text>
        </g>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Day-of-month is the only U.S. natality variable currently held in
        NCHS's restricted-use files — access requires institutional review
        board approval. The 1994–2014 series we use captured day-of-month
        before the public series stabilised at the current resolution.
      </figcaption>
    </figure>
  );
}
