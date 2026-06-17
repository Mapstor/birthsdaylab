"use client";

import { useRef } from "react";
import { GENERATIONS } from "@/lib/generations";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * The 2010–2012 overlap detail. A zoomed timeline 2007–2015 with two
 * parallel bands — Gen Z (Pew, 1997–2012) and Gen Alpha (McCrindle,
 * 2010–2024) — and the overlap region shaded with the label "both apply".
 *
 * The dossier's signature framing: "two frameworks, both right".
 */
export default function OverlapDetailSVG() {
  const W = 900;
  const H = 220;
  const PAD = { top: 52, right: 24, bottom: 48, left: 24 };
  const innerW = W - PAD.left - PAD.right;

  const fromYear = 2007;
  const toYear = 2015;
  const span = toYear - fromYear;
  const xOf = (y: number) => PAD.left + ((y - fromYear) / span) * innerW;

  const genz = GENERATIONS.find((g) => g.id === "genz")!;
  const alpha = GENERATIONS.find((g) => g.id === "alpha")!;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  // Clamp bands to the visible window.
  const genzX = xOf(Math.max(genz.startYear, fromYear));
  const genzW = xOf(Math.min(genz.endYear + 1, toYear + 1)) - genzX;
  const alphaX = xOf(Math.max(alpha.startYear, fromYear));
  const alphaW = xOf(Math.min(alpha.endYear + 1, toYear + 1)) - alphaX;

  // Overlap window (clamped to visible).
  const overlapStart = Math.max(genz.startYear, alpha.startYear);
  const overlapEnd = Math.min(genz.endYear, alpha.endYear);
  const overlapX = xOf(Math.max(overlapStart, fromYear));
  const overlapW =
    xOf(Math.min(overlapEnd + 1, toYear + 1)) - overlapX;

  const bandH = 36;
  const yGenZ = PAD.top;
  const yAlpha = yGenZ + bandH + 14;

  return (
    <figure ref={containerRef} className="mt-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="overlap-title overlap-desc"
        className="w-full h-auto"
      >
        <title id="overlap-title">
          The 2010–2012 Gen Z / Gen Alpha overlap
        </title>
        <desc id="overlap-desc">
          Zoom from 2007 to 2015. Pew's Gen Z runs 1997–2012; McCrindle's
          Gen Alpha runs 2010–2024. The 2010–2012 overlap is the
          three-year window where both labels apply, shown with shaded
          accent.
        </desc>

        <defs>
          <pattern
            id="mc-hatch-detail"
            patternUnits="userSpaceOnUse"
            width={8}
            height={8}
            patternTransform="rotate(45)"
          >
            <rect width={8} height={8} fill="#e94a2c" fillOpacity={0.55} />
            <line x1={0} y1={0} x2={0} y2={8} stroke="#ffffff" strokeWidth={2.5} />
          </pattern>
        </defs>

        {/* Year ticks every 1 year */}
        {Array.from({ length: span + 1 }).map((_, i) => {
          const y = fromYear + i;
          return (
            <g key={y}>
              <line
                x1={xOf(y)}
                x2={xOf(y)}
                y1={PAD.top - 6}
                y2={H - PAD.bottom + 4}
                stroke="#e6e8ec"
                strokeWidth={1}
              />
              <text
                x={xOf(y)}
                y={H - PAD.bottom + 18}
                textAnchor="middle"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {y}
              </text>
            </g>
          );
        })}

        {/* Overlap shading (drawn first, sits behind the bands) */}
        <rect
          x={overlapX}
          y={PAD.top - 8}
          width={overlapW}
          height={bandH * 2 + 22 + 16}
          rx={4}
          fill="#ffe2d9"
          fillOpacity={0.85}
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 600ms ease 600ms",
          }}
        />

        {/* Pew Gen Z band */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateX(0)" : "translateX(-8px)",
            transition: "opacity 500ms ease, transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 50ms",
          }}
        >
          <rect
            x={genzX}
            y={yGenZ}
            width={genzW}
            height={bandH}
            rx={6}
            fill="#0e6b78"
            fillOpacity={0.9}
          />
          <text
            x={genzX + 10}
            y={yGenZ + bandH / 2 + 4}
            fontSize={12}
            fontWeight={700}
            fill="#ffffff"
            fontFamily="ui-sans-serif, system-ui"
          >
            Gen Z (Pew, 1997–2012)
          </text>
        </g>

        {/* McCrindle Gen Alpha band */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? "translateX(0)" : "translateX(8px)",
            transition: "opacity 500ms ease, transform 500ms cubic-bezier(0.22, 1, 0.36, 1) 200ms",
          }}
        >
          <rect
            x={alphaX}
            y={yAlpha}
            width={alphaW}
            height={bandH}
            rx={6}
            fill="url(#mc-hatch-detail)"
            stroke="#e94a2c"
            strokeWidth={1}
          />
          <text
            x={alphaX + 10}
            y={yAlpha + bandH / 2 + 4}
            fontSize={12}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            ★ Gen Alpha (McCrindle, 2010–2024)
          </text>
        </g>

        {/* Overlap label */}
        <text
          x={overlapX + overlapW / 2}
          y={PAD.top - 14}
          textAnchor="middle"
          fontSize={12}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 800ms",
          }}
        >
          Both apply (2010–2012)
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        For births in 2010, 2011, or 2012, two equally valid framework
        labels exist — Gen Z under Pew Research, Gen Alpha under
        McCrindle Research. Generation boundaries are research tools,
        not laws.
      </figcaption>
    </figure>
  );
}
