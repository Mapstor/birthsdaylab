"use client";

import { useRef } from "react";
import {
  GENERATIONS,
  MAX_YEAR,
  MIN_YEAR,
  type GenerationSource,
} from "@/lib/generations";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = {
  /** When set, a vertical marker drops onto the timeline at this year. */
  markedYear?: number;
};

const PALETTE: Record<GenerationSource, string> = {
  pew: "#0e6b78",
  mccrindle: "#e94a2c",
  convention: "#7f879a",
};

/**
 * The signature SVG: a horizontal band from MIN_YEAR (1901) to MAX_YEAR
 * (2039), segmented by generation. Pew-defined segments are solid accent;
 * McCrindle-defined segments are styled distinctly (diagonal hatching +
 * a ★ glyph and a legend tag); the pre-Pew "Greatest" segment is muted
 * solid. The integrity requirement (dossier §10) — every viewer can
 * tell at a glance which generation has which attribution.
 *
 * Animations (docs/08): segments fade in left-to-right on scroll-into-
 * view, decade ticks fade in last, marker (if any) scales in. No live
 * ticker — generation isn't a rate/time. Reduced-motion: final state.
 */
export default function GenTimelineSVG({ markedYear }: Props) {
  const W = 1000;
  const H = 260;
  const PAD = { top: 56, right: 28, bottom: 56, left: 28 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const yearSpan = MAX_YEAR - MIN_YEAR;
  const xOf = (y: number) => PAD.left + ((y - MIN_YEAR) / yearSpan) * innerW;

  // Decade ticks at 1910, 1920, …, 2030. Plus end markers.
  const ticks: number[] = [];
  for (let y = 1910; y <= 2030; y += 10) ticks.push(y);

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef, {
    skip: markedYear !== undefined,
  });

  // Lay out generation rectangles. We render them in source order, but
  // bind opacity/transform to a per-index stagger so the reveal sweeps
  // left-to-right across history.
  const bandTopY = PAD.top + 16;
  const bandH = 36;

  // McCrindle bands sit on a SECOND row directly below, since Pew Gen Z
  // and McCrindle Gen Alpha overlap (2010–2012). Two-row layout keeps
  // both visible without one hiding the other.
  const mcBandTopY = bandTopY + bandH + 12;

  return (
    <figure ref={containerRef} className="mt-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="gen-tl-title gen-tl-desc"
        className="w-full h-auto"
      >
        <title id="gen-tl-title">
          Generation timeline, {MIN_YEAR}–{MAX_YEAR}
        </title>
        <desc id="gen-tl-desc">
          A horizontal timeline from {MIN_YEAR} to {MAX_YEAR} segmented by
          generation. Pew Research Center defines Silent (1928–1945),
          Baby Boomers (1946–1964), Gen X (1965–1980), Millennials
          (1981–1996), and Gen Z (1997–2012). McCrindle Research defines
          Generation Alpha (2010–2024) and Generation Beta (2025–2039),
          shown on a second row to make the 2010–2012 overlap with Gen Z
          visible.{" "}
          {markedYear !== undefined ? `The user's year (${markedYear}) is marked.` : ""}
        </desc>

        {/* Hatch pattern for McCrindle bands */}
        <defs>
          <pattern
            id="mcrindle-hatch"
            patternUnits="userSpaceOnUse"
            width={8}
            height={8}
            patternTransform="rotate(45)"
          >
            <rect width={8} height={8} fill={PALETTE.mccrindle} fillOpacity={0.55} />
            <line x1={0} y1={0} x2={0} y2={8} stroke="#ffffff" strokeWidth={2.5} />
          </pattern>
        </defs>

        {/* Decade ticks behind the bands */}
        {ticks.map((y, i) => (
          <g key={y}>
            <line
              x1={xOf(y)}
              x2={xOf(y)}
              y1={PAD.top - 6}
              y2={H - PAD.bottom}
              stroke="#e6e8ec"
              strokeWidth={1}
            />
            <text
              x={xOf(y)}
              y={H - PAD.bottom + 16}
              textAnchor="middle"
              fontSize={11}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
              style={{
                opacity: revealed ? 1 : 0,
                transition: `opacity 400ms ease ${800 + i * 30}ms`,
              }}
            >
              {y}
            </text>
          </g>
        ))}

        {/* Generation bands */}
        {GENERATIONS.map((g, i) => {
          const isMc = g.source === "mccrindle";
          const y0 = isMc ? mcBandTopY : bandTopY;
          const x0 = xOf(g.startYear);
          const w = xOf(g.endYear + 1) - x0;
          const fill =
            g.source === "mccrindle"
              ? "url(#mcrindle-hatch)"
              : g.source === "convention"
                ? PALETTE.convention
                : PALETTE.pew;
          const stroke = isMc ? PALETTE.mccrindle : "transparent";

          return (
            <g
              key={g.id}
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed
                  ? "translateX(0)"
                  : `translateX(${-12 + i * 2}px)`,
                transition: `opacity 500ms ease, transform 500ms cubic-bezier(0.22, 1, 0.36, 1)`,
                transitionDelay: revealed ? `${i * 80}ms` : "0ms",
              }}
            >
              <rect
                x={x0}
                y={y0}
                width={w}
                height={bandH}
                rx={6}
                fill={fill}
                fillOpacity={g.source === "convention" ? 0.55 : g.source === "pew" ? 0.9 : 1}
                stroke={stroke}
                strokeWidth={isMc ? 1 : 0}
              />
              <text
                x={x0 + w / 2}
                y={y0 + bandH / 2 + 4}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill={g.source === "convention" ? "#0b0f1a" : "#ffffff"}
                fontFamily="ui-sans-serif, system-ui"
              >
                {isMc ? "★ " : ""}
                {g.abbr}
              </text>
              <text
                x={x0 + w / 2}
                y={y0 + bandH + 14}
                textAnchor="middle"
                fontSize={10}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {g.startYear}–{g.endYear}
              </text>
            </g>
          );
        })}

        {/* User marker */}
        {markedYear !== undefined ? (
          <g
            style={{
              opacity: revealed ? 1 : 0,
              transition: "opacity 400ms ease 200ms",
            }}
          >
            <line
              x1={xOf(markedYear)}
              x2={xOf(markedYear)}
              y1={PAD.top - 6}
              y2={H - PAD.bottom + 4}
              stroke="#0b0f1a"
              strokeWidth={2}
            />
            <rect
              x={xOf(markedYear) - 32}
              y={PAD.top - 28}
              width={64}
              height={18}
              rx={4}
              fill="#0b0f1a"
            />
            <text
              x={xOf(markedYear)}
              y={PAD.top - 15}
              textAnchor="middle"
              fontSize={11}
              fontWeight={700}
              fill="#ffffff"
              fontFamily="ui-sans-serif, system-ui"
            >
              You: {markedYear}
            </text>
          </g>
        ) : null}

        {/* Header — title + legend */}
        <text
          x={PAD.left}
          y={PAD.top - 28}
          fontSize={13}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          {markedYear === undefined
            ? `Generations ${MIN_YEAR}–${MAX_YEAR}`
            : ""}
        </text>
        <g
          transform={`translate(${W - PAD.right - 360}, ${PAD.top - 36})`}
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 400ms ease 700ms",
          }}
        >
          <rect width={14} height={14} y={0} rx={3} fill={PALETTE.pew} fillOpacity={0.9} />
          <text x={20} y={11} fontSize={11} fill="#1a2030" fontFamily="ui-sans-serif, system-ui">
            Pew Research
          </text>
          <rect
            width={14}
            height={14}
            x={130}
            y={0}
            rx={3}
            fill="url(#mcrindle-hatch)"
            stroke={PALETTE.mccrindle}
            strokeWidth={1}
          />
          <text x={150} y={11} fontSize={11} fill="#1a2030" fontFamily="ui-sans-serif, system-ui">
            ★ McCrindle Research
          </text>
          <rect
            width={14}
            height={14}
            x={295}
            y={0}
            rx={3}
            fill={PALETTE.convention}
            fillOpacity={0.55}
          />
          <text x={315} y={11} fontSize={11} fill="#1a2030" fontFamily="ui-sans-serif, system-ui">
            pre-Pew convention
          </text>
        </g>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Generations ordered chronologically. Pew Research Center is the
        widely-used source for Silent through Gen Z; Generation Alpha and
        Generation Beta are McCrindle Research labels. The 2010–2012
        overlap (Pew Gen Z and McCrindle Gen Alpha) is shown on parallel
        rows so neither label hides the other.
      </figcaption>
    </figure>
  );
}
