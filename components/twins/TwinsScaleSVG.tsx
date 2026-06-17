"use client";

import { useRef } from "react";
import {
  LEAPLINGS_WORLDWIDE,
  UN_WORLD_POPULATION_2024,
} from "@/lib/constants";
import { formatApprox, type TwinsResult } from "@/lib/twins";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = {
  /** When set, the highlighted slice represents this user's twin count.
   *  Otherwise the diagram uses the average-date headline (~22M). */
  result?: TwinsResult;
};

const W = 1000;
const H = 240;
const PAD = { top: 64, right: 24, bottom: 60, left: 24 };

/**
 * The "tiny slice of 8.2B" visceral. A horizontal bar representing world
 * population (~8.2B) with the user's birthday-twins slice highlighted —
 * proportionally honest (0.27% for a typical date is a thin ribbon).
 *
 * Because that ribbon is invisibly thin at honest scale on mobile, a
 * 30× zoom inset below shows the same slice expanded — readable while
 * staying honest about the proportion.
 *
 * SSR-final-state via useScrollReveal; reduced-motion = final state
 * immediately. The bar segments + zoom inset transition transform/opacity
 * only — zero CLS.
 */
export default function TwinsScaleSVG({ result }: Props) {
  // Default to the average-date headline when no result is set.
  const twinsCount = result?.worldwide ?? Math.round(UN_WORLD_POPULATION_2024 / 365.25);
  const isLeap = result?.isLeap ?? false;
  const totalWorld = UN_WORLD_POPULATION_2024;

  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const fraction = twinsCount / totalWorld; // ≈ 0.0027 for ~22M, ~0.0006 for Feb 29
  const sliceW = Math.max(2, fraction * innerW); // never invisible (min 2px so it's painted)

  // 30× zoom inset: the slice expanded to a readable size.
  const ZOOM = 30;
  const zoomSliceW = Math.min(innerW * 0.92, fraction * innerW * ZOOM + 60);

  const barTopY = PAD.top;
  const barH = 28;
  const zoomTopY = barTopY + barH + 44;
  const zoomBarH = 22;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef, { skip: result !== undefined });

  return (
    <figure ref={containerRef} className="mt-2">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="scale-title scale-desc"
        className="w-full h-auto"
      >
        <title id="scale-title">
          {formatApprox(twinsCount)} {isLeap ? "leaplings" : "birthday twins"} as a share of the world population
        </title>
        <desc id="scale-desc">
          A horizontal bar representing the world population of about 8.2
          billion. The highlighted slice on the left represents{" "}
          {formatApprox(twinsCount)} people — about{" "}
          {(fraction * 100).toFixed(2)} percent of the world. A 30-times
          zoom inset below makes the slice readable while keeping the
          proportional scale honest.
        </desc>

        {/* World-population full bar */}
        <rect
          x={PAD.left}
          y={barTopY}
          width={innerW}
          height={barH}
          rx={4}
          fill="#1a2030"
          fillOpacity={0.08}
          stroke="#1a2030"
          strokeOpacity={0.18}
          strokeWidth={1}
        />
        {/* Twins slice (honest proportional width — usually a thin ribbon) */}
        <rect
          x={PAD.left}
          y={barTopY}
          width={sliceW}
          height={barH}
          rx={4}
          fill="#e94a2c"
          style={{
            transformBox: "fill-box",
            transformOrigin: "left center",
            transform: revealed ? "scaleX(1)" : "scaleX(0)",
            transition: "transform 700ms cubic-bezier(0.22, 1, 0.36, 1) 200ms",
          }}
        />

        {/* Header — world total + callout */}
        <text
          x={PAD.left}
          y={barTopY - 36}
          fontSize={13}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          World population — {formatApprox(totalWorld)}
        </text>
        <text
          x={W - PAD.right}
          y={barTopY - 36}
          textAnchor="end"
          fontSize={11}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          UN World Population Prospects 2024
        </text>

        {/* Slice callout — leader line above the bar to the right */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 800ms",
          }}
        >
          <line
            x1={PAD.left + sliceW / 2}
            y1={barTopY - 4}
            x2={PAD.left + 220}
            y2={barTopY - 14}
            stroke="#0b0f1a"
            strokeWidth={1}
          />
          <text
            x={PAD.left + 224}
            y={barTopY - 11}
            fontSize={12}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            {formatApprox(twinsCount)} —{" "}
            {isLeap ? "leaplings" : "your birthday twins"}
          </text>
          <text
            x={PAD.left + 224}
            y={barTopY + 5}
            fontSize={11}
            fill="#6b7383"
            fontFamily="ui-sans-serif, system-ui"
          >
            ≈ {(fraction * 100).toFixed(2)}% of the world
          </text>
        </g>

        {/* Zoom inset — same slice at 30× width so it's actually visible */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 1100ms",
          }}
        >
          <text
            x={PAD.left}
            y={zoomTopY - 6}
            fontSize={11}
            fontWeight={600}
            fill="#6b7383"
            fontFamily="ui-sans-serif, system-ui"
          >
            Same slice, 30× zoom
          </text>
          <rect
            x={PAD.left}
            y={zoomTopY}
            width={zoomSliceW}
            height={zoomBarH}
            rx={4}
            fill="#e94a2c"
            fillOpacity={0.95}
          />
          <text
            x={PAD.left + zoomSliceW + 12}
            y={zoomTopY + zoomBarH / 2 + 4}
            fontSize={13}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            {formatApprox(twinsCount)}
          </text>
        </g>

        {/* "1 of 365" footer annotation (or "1 of every 1,461" for Feb 29) */}
        <text
          x={PAD.left}
          y={H - 14}
          fontSize={11}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease 1300ms",
          }}
        >
          {isLeap
            ? "1 of every 1,461 days (Feb 29 occurs once every four years)"
            : "1 of 365 calendar dates"}
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Your birthday-twin count is a small slice of the world population —
        but it's still tens of millions of people. The slice is drawn at
        honest scale on the top bar; the 30× zoom below makes it readable
        on mobile.
      </figcaption>
    </figure>
  );
}
