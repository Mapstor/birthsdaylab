"use client";

import { useRef } from "react";
import { RARITY } from "@/lib/rarity";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = {
  /** When set (1=Mon … 7=Sun), the matching bar is highlighted with a
   *  ring + slightly heavier fill and a "your day" tip. Used inside the
   *  /day-of-week-born result block. */
  markedDow?: number;
};

/**
 * Horizontal bars: average U.S. births by day of the week, ordered Tue→Sun
 * (peak → trough) for visual clarity.
 *
 * Animations (docs/08): each bar scales from scaleX(0) → scaleX(1) on
 * scroll-into-view, staggered for a sweep effect; the 34%-gap annotation
 * fades in after the bars draw. Reduced-motion: final state immediately.
 * SSR-final-state pattern via useScrollReveal — chart is correct for
 * crawlers + no-JS users; entrance only fires for below-fold + motion-OK.
 *
 * When `markedDow` is set the component skips the scroll-in (it sits
 * inside a result block the user just calculated; the entrance is
 * already happening at a higher level) and renders the highlighted
 * row + a "your day" tip.
 */
export default function WeekdayBarsSVG({ markedDow }: Props) {
  const W = 1000;
  const H = 380;
  const PAD = { top: 60, right: 96, bottom: 28, left: 120 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const bars = [...RARITY.weekday.bars].sort(
    (a, b) => b.avgPerOccurrence - a.avgPerOccurrence
  );
  const max = Math.max(...bars.map((b) => b.avgPerOccurrence));
  const xOf = (v: number) => PAD.left + (v / max) * innerW;
  const rowH = innerH / bars.length;
  const barH = rowH * 0.6;

  const weekendGapPct = RARITY.weekday.weekendGapPct;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef, {
    skip: markedDow !== undefined,
  });

  return (
    <figure ref={containerRef}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="wday-title wday-desc"
        className="w-full h-auto"
      >
        <title id="wday-title">
          U.S. births by day of week, 1994–2014
        </title>
        <desc id="wday-desc">
          Horizontal bar chart of average U.S. births by day of the
          week. Tuesday peaks at about 12,800, Sunday trails at about
          7,600; weekends average roughly{" "}
          {weekendGapPct.toFixed(0)}% fewer births than weekdays.
          {markedDow !== undefined
            ? ` The user's birth weekday (${bars.find((b) => b.dow === markedDow)?.fullName ?? "—"}) is highlighted.`
            : ""}
        </desc>

        {/* X-axis baseline */}
        <line
          x1={PAD.left}
          x2={PAD.left}
          y1={PAD.top}
          y2={H - PAD.bottom}
          stroke="#1a2030"
          strokeWidth={1}
        />

        {bars.map((b, i) => {
          const y = PAD.top + i * rowH + (rowH - barH) / 2;
          const w = xOf(b.avgPerOccurrence) - PAD.left;
          const isWeekend = b.dow >= 6;
          const isMarked = markedDow !== undefined && b.dow === markedDow;
          return (
            <g key={b.dow}>
              <text
                x={PAD.left - 14}
                y={y + barH / 2 + 5}
                textAnchor="end"
                fontSize={15}
                fontWeight={isMarked ? 800 : 600}
                fill={isMarked ? "#0b0f1a" : "#1a2030"}
                fontFamily="ui-sans-serif, system-ui"
              >
                {b.fullName}
              </text>
              <rect
                x={PAD.left}
                y={y}
                width={w}
                height={barH}
                rx={4}
                fill={isWeekend ? "#e94a2c" : "#0e6b78"}
                opacity={isWeekend ? 0.85 : 0.9}
                stroke={isMarked ? "#0b0f1a" : "none"}
                strokeWidth={isMarked ? 2.5 : 0}
                style={{
                  transformBox: "fill-box",
                  transformOrigin: `${PAD.left}px ${y + barH / 2}px`,
                  transform: revealed ? "scaleX(1)" : "scaleX(0)",
                  transition:
                    "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: `${i * 70}ms`,
                }}
              />
              <text
                x={PAD.left + w + 8}
                y={y + barH / 2 + 5}
                textAnchor="start"
                fontSize={14}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
                fontWeight={isMarked ? 700 : 500}
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: "opacity 500ms ease",
                  transitionDelay: `${i * 70 + 400}ms`,
                }}
              >
                {Math.round(b.avgPerOccurrence).toLocaleString()}
              </text>
            </g>
          );
        })}

        {/* Header annotation: the ~34% weekday→weekend gap, placed
            above the bars so it never collides with the value labels.
            Fades in after the bars finish their stagger. */}
        <g
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 500ms ease",
            transitionDelay: `${bars.length * 70 + 200}ms`,
          }}
        >
          <text
            x={PAD.left}
            y={PAD.top - 22}
            fontSize={13}
            fontWeight={700}
            fill="#1a2030"
            fontFamily="ui-sans-serif, system-ui"
          >
            Weekends average ≈{Math.round(weekendGapPct)}% fewer births than
            weekdays
          </text>
        </g>
      </svg>
    </figure>
  );
}
