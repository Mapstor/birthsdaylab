"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/anim";

type Props = {
  /** Fraction of the personal year elapsed, 0–1. Computed by the result
   *  block from previous-birthday and next-birthday millisecond anchors. */
  fraction: number;
  /** Static text rendered inside the ring (e.g. "47%"). */
  centerLabel: string;
  /** Small secondary label rendered below the percent. */
  centerSubLabel?: string;
};

const SIZE = 220;
const STROKE = 14;
const RADIUS = SIZE / 2 - STROKE;
const CIRC = 2 * Math.PI * RADIUS;

/**
 * Circular year-progress arc. SSR draws the ring at its final position
 * (`fraction`); on hydration we animate from 0 → fraction unless motion
 * is reduced, in which case the SSR final state stays put.
 *
 * The arc starts at the 12 o'clock position and grows clockwise. Used
 * only inside the result block — never a second instance in the body.
 */
export default function YearProgressRingSVG({
  fraction,
  centerLabel,
  centerSubLabel,
}: Props) {
  const clamped = Math.max(0, Math.min(1, fraction));
  const [drawn, setDrawn] = useState(clamped);
  const startedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDrawn(clamped);
      return;
    }
    if (startedRef.current) {
      setDrawn(clamped);
      return;
    }
    startedRef.current = true;
    // Animate from 0 → clamped over ~900ms via CSS transition on
    // stroke-dashoffset. We toggle the value on next paint so the
    // transition fires; the SSR initial render shows the final state.
    setDrawn(0);
    const id = requestAnimationFrame(() => setDrawn(clamped));
    return () => cancelAnimationFrame(id);
  }, [clamped]);

  const offset = CIRC * (1 - drawn);

  return (
    <figure className="mt-2">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-labelledby="ring-title ring-desc"
        className="w-40 h-40 sm:w-48 sm:h-48"
      >
        <title id="ring-title">
          Year-progress ring — {Math.round(clamped * 100)}% through your
          personal year
        </title>
        <desc id="ring-desc">
          A circular arc filling from the last birthday to the next.{" "}
          {Math.round(clamped * 100)} percent of the way through.
        </desc>
        {/* Track */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#e6e8ec"
          strokeWidth={STROKE}
        />
        {/* Progress arc */}
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="#e94a2c"
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRC}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          style={{
            transition: "stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <text
          x={SIZE / 2}
          y={SIZE / 2 + (centerSubLabel ? -4 : 8)}
          textAnchor="middle"
          fontSize={36}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          {centerLabel}
        </text>
        {centerSubLabel ? (
          <text
            x={SIZE / 2}
            y={SIZE / 2 + 22}
            textAnchor="middle"
            fontSize={12}
            fontWeight={500}
            fill="#6b7383"
            fontFamily="ui-sans-serif, system-ui"
          >
            {centerSubLabel}
          </text>
        ) : null}
      </svg>
    </figure>
  );
}
