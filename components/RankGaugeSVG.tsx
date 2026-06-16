"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import type { DateEntry } from "@/lib/rarity";
import { prefersReducedMotion } from "@/lib/anim";

// Safe useLayoutEffect for SSR (no-op on the server).
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Props = { entry: DateEntry };

/**
 * Semicircular gauge: where the date sits between "rarer" (left) and "more
 * common" (right). On render the needle sweeps from the leftmost ("rarer")
 * rest position to its final angle; the segmented arcs and labels fade in.
 *
 * Feb 29 pins the needle to the rarest extreme (pct=0) — that's the
 * structural framing: leap day is the rarest birthday to have, not a
 * mid-pack date.
 *
 * Reduced-motion: snap to the final angle on mount, no sweep.
 */
export default function RankGaugeSVG({ entry }: Props) {
  const W = 520;
  const H = 280;
  const CX = W / 2;
  const CY = 220;
  const R = 170;

  // Percentile drives the needle angle. Higher percentile → more common → right.
  let pct: number;
  if (entry.isLeap) {
    pct = 0; // pin to rarest extreme (leftmost)
  } else {
    pct = (entry.percentile ?? 0) / 100;
  }

  const start = Math.PI; // 180°  (leftmost / rarer)
  const end = 0; //   0°  (rightmost / more common)
  const angleRad = start + (end - start) * pct;
  // SVG rotate is clockwise from +x; map mathematical angle θ → SVG rotate(-θ).
  const finalRotateDeg = -(angleRad * 180) / Math.PI;
  // Rest position: leftmost (rarer). pct = 0 → angleRad = π → rotate(-180°).
  const restRotateDeg = -180;

  // Arc segments: rare (left, red), middle, common (right, teal)
  function arcPath(t0: number, t1: number, r: number) {
    const a0 = start + (end - start) * t0;
    const a1 = start + (end - start) * t1;
    const x0 = CX + r * Math.cos(a0);
    const y0 = CY - r * Math.sin(a0);
    const x1 = CX + r * Math.cos(a1);
    const y1 = CY - r * Math.sin(a1);
    return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`;
  }

  const ticks = [0, 0.25, 0.5, 0.75, 1];

  const headline = entry.isLeap
    ? "Off-scale rare"
    : `Top ${(100 - (entry.percentile ?? 0)).toFixed(0)}%`;
  const sub = entry.isLeap
    ? "Feb 29 — once every 4 years"
    : `Rank ${entry.rank} of 365 (Feb 29 = 366th)`;

  // Sweep on mount. SSR ships armed=true (final position) so crawlers
  // and no-JS readers see the correct gauge. On the client, a
  // synchronous-before-paint effect flips to rest, then a RAF arms
  // the transition to the final angle — producing the visible sweep
  // for JS users without breaking the SSR/no-JS picture.
  const [armed, setArmed] = useState(true);
  const [hydrated, setHydrated] = useState(false);
  useIsoLayoutEffect(() => {
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    if (prefersReducedMotion()) return; // stay final
    setArmed(false);
    const r1 = requestAnimationFrame(() => {
      const r2 = requestAnimationFrame(() => setArmed(true));
      (r1 as unknown as { _r2?: number })._r2 = r2;
    });
    return () => cancelAnimationFrame(r1);
  }, [hydrated]);

  const rotateNow = armed ? finalRotateDeg : restRotateDeg;

  return (
    <figure>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="gauge-title gauge-desc"
        className="w-full h-auto max-w-md mx-auto"
      >
        <title id="gauge-title">Birthday rarity gauge</title>
        <desc id="gauge-desc">
          {entry.isLeap
            ? "Gauge pinned to the rarest extreme — February 29 is the rarest birthday in the United States."
            : `Gauge needle at the ${(entry.percentile ?? 0).toFixed(0)}th percentile of how common this date is among the 365 non-leap dates.`}
        </desc>

        {/* Backing arc */}
        <path
          d={arcPath(0, 1, R)}
          stroke="#e6e8ec"
          strokeWidth={22}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d={arcPath(0, 0.33, R)}
          stroke="#e94a2c"
          strokeWidth={22}
          fill="none"
          strokeLinecap="butt"
          opacity={0.85}
        />
        <path
          d={arcPath(0.33, 0.66, R)}
          stroke="#c4c9d2"
          strokeWidth={22}
          fill="none"
          strokeLinecap="butt"
        />
        <path
          d={arcPath(0.66, 1, R)}
          stroke="#13a3b3"
          strokeWidth={22}
          fill="none"
          strokeLinecap="butt"
          opacity={0.9}
        />

        {/* Tick marks */}
        {ticks.map((t) => {
          const a = start + (end - start) * t;
          const x0 = CX + (R - 16) * Math.cos(a);
          const y0 = CY - (R - 16) * Math.sin(a);
          const x1 = CX + (R + 16) * Math.cos(a);
          const y1 = CY - (R + 16) * Math.sin(a);
          return (
            <line
              key={t}
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              stroke="#1a2030"
              strokeWidth={2}
            />
          );
        })}

        {/* End labels */}
        <text
          x={CX - R - 6}
          y={CY + 28}
          textAnchor="end"
          fontSize={13}
          fill="#1a2030"
          fontFamily="ui-sans-serif, system-ui"
          fontWeight={600}
        >
          ← rarer
        </text>
        <text
          x={CX + R + 6}
          y={CY + 28}
          textAnchor="start"
          fontSize={13}
          fill="#1a2030"
          fontFamily="ui-sans-serif, system-ui"
          fontWeight={600}
        >
          more common →
        </text>

        {/* Needle — drawn as a horizontal segment from (CX, CY) toward +x,
            rotated to its target angle. Transition the rotation transform
            so the sweep is GPU-cheap. */}
        <g
          style={{
            transformBox: "fill-box",
            transformOrigin: `${CX}px ${CY}px`,
            transform: `rotate(${rotateNow}deg)`,
            transition: "transform 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <line
            x1={CX}
            y1={CY}
            x2={CX + R}
            y2={CY}
            stroke="#0b0f1a"
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
        <circle cx={CX} cy={CY} r={9} fill="#0b0f1a" />

        {/* Headline — fades in after the sweep starts. */}
        <g
          style={{
            opacity: armed ? 1 : 0,
            transition: "opacity 700ms ease 300ms",
          }}
        >
          <text
            x={CX}
            y={CY - R / 2}
            textAnchor="middle"
            fontSize={28}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            {headline}
          </text>
          <text
            x={CX}
            y={CY - R / 2 + 24}
            textAnchor="middle"
            fontSize={14}
            fill="#4a5366"
            fontFamily="ui-sans-serif, system-ui"
          >
            {sub}
          </text>
        </g>
      </svg>
    </figure>
  );
}
