"use client";

import { useRef } from "react";
import { isLeapYear } from "@/lib/leap";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * The century-rule diagram. A horizontal strip of nine century years from
 * 1600 to 2400, each marked leap (filled accent disc) or not (hollow ring).
 * The Gregorian "÷100 except ÷400" twist is visible at a glance: 1900 hollow,
 * 2000 filled, 2100 hollow.
 *
 * Scroll-draw: markers fade in left-to-right (staggered), badges last.
 * SSR-final-state via useScrollReveal — crawlers + no-JS users see the
 * final strip; the brief revealed=false flip only happens below-the-fold
 * + motion-OK.
 */
export default function CenturyRuleStripSVG() {
  const years = [1600, 1700, 1800, 1900, 2000, 2100, 2200, 2300, 2400];

  const W = 1000;
  const H = 220;
  const PAD = { top: 50, right: 36, bottom: 56, left: 36 };
  const innerW = W - PAD.left - PAD.right;
  const xOf = (i: number) => PAD.left + (i + 0.5) * (innerW / years.length);
  const cy = PAD.top + (H - PAD.top - PAD.bottom) / 2;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  return (
    <figure ref={containerRef} className="mt-6">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="cent-title cent-desc"
        className="w-full h-auto"
      >
        <title id="cent-title">Century years marked leap or not, 1600–2400</title>
        <desc id="cent-desc">
          Nine century years from 1600 to 2400 marked along a horizontal
          strip. The leap years (1600, 2000, 2400) are filled discs;
          1700, 1800, 1900, 2100, 2200 and 2300 are hollow rings — they
          are divisible by 100 but not 400, so the Gregorian rule skips
          them.
        </desc>

        {/* Connector line */}
        <line
          x1={xOf(0)}
          x2={xOf(years.length - 1)}
          y1={cy}
          y2={cy}
          stroke="#e6e8ec"
          strokeWidth={2}
        />

        {years.map((y, i) => {
          const leap = isLeapYear(y);
          const cx = xOf(i);
          return (
            <g
              key={y}
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? "translateY(0)" : "translateY(8px)",
                transition: `opacity 500ms ease, transform 500ms cubic-bezier(0.22, 1, 0.36, 1)`,
                transitionDelay: revealed ? `${i * 80}ms` : "0ms",
              }}
            >
              {leap ? (
                <circle cx={cx} cy={cy} r={18} fill="#e94a2c" />
              ) : (
                <circle
                  cx={cx}
                  cy={cy}
                  r={18}
                  fill="white"
                  stroke="#1a2030"
                  strokeWidth={2}
                />
              )}
              <text
                x={cx}
                y={cy + 4}
                textAnchor="middle"
                fontSize={11}
                fontWeight={700}
                fill={leap ? "#ffffff" : "#1a2030"}
                fontFamily="ui-sans-serif, system-ui"
              >
                {leap ? "L" : "—"}
              </text>
              <text
                x={cx}
                y={cy + 44}
                textAnchor="middle"
                fontSize={13}
                fontWeight={600}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {y}
              </text>
              <text
                x={cx}
                y={cy + 60}
                textAnchor="middle"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {leap ? "÷400 ✓" : "÷100 only"}
              </text>
            </g>
          );
        })}

        <text
          x={PAD.left}
          y={PAD.top - 18}
          fontSize={13}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          Century years: the leap rule's twist
        </text>
        <text
          x={W - PAD.right}
          y={PAD.top - 18}
          textAnchor="end"
          fontSize={11}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Filled = leap year · Hollow = skipped
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-ink-500">
        Century years are leap years <strong>only</strong> if divisible by
        400. So 1900 was skipped, 2000 wasn't, and 2100, 2200, 2300 will
        all be skipped before 2400 lands again. Source: U.S. Naval
        Observatory (Gregorian rule).
      </figcaption>
    </figure>
  );
}
