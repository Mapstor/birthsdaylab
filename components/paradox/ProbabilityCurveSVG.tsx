"use client";

import { useRef } from "react";
import { pAtLeastTwoShare } from "@/lib/paradox";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = {
  markedN?: number;
  ariaDescription?: string;
  className?: string;
};

/**
 * P(at least two share a birthday) as a function of group size n.
 * X = n ∈ [1,100], Y = probability ∈ [0,1].
 * Anchor points (23, 41, 57, 70) are labelled in the body version; the
 * marked-n version drops a vertical needle + dot + callout on the user's n.
 *
 * Animations:
 *   - Bare page (no marker): path draws in via stroke-dashoffset on
 *     scroll-into-view. One-shot per mount. Reduced-motion: final state.
 *   - With markedN (in tool result): the marker line + dot transition
 *     smoothly between positions as the slider drags — no draw-in
 *     animation because the marker is always meaningful.
 */
export default function ProbabilityCurveSVG({
  markedN,
  ariaDescription,
  className,
}: Props) {
  const W = 1000;
  const H = 380;
  const PAD = { top: 40, right: 32, bottom: 48, left: 64 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const nMin = 1;
  const nMax = 100;
  const xOf = (n: number) => PAD.left + ((n - nMin) / (nMax - nMin)) * innerW;
  const yOf = (p: number) => PAD.top + innerH - p * innerH;

  const pts: { n: number; p: number }[] = [];
  for (let n = nMin; n <= nMax; n++) {
    pts.push({ n, p: pAtLeastTwoShare(n) });
  }
  const linePath = pts
    .map(
      (pt, i) => `${i === 0 ? "M" : "L"}${xOf(pt.n).toFixed(2)} ${yOf(pt.p).toFixed(2)}`
    )
    .join(" ");
  const areaPath =
    `M${xOf(pts[0].n).toFixed(2)} ${yOf(0).toFixed(2)} ` +
    pts
      .map((pt) => `L${xOf(pt.n).toFixed(2)} ${yOf(pt.p).toFixed(2)}`)
      .join(" ") +
    ` L${xOf(pts.at(-1)!.n).toFixed(2)} ${yOf(0).toFixed(2)} Z`;

  const xTicks = [1, 10, 23, 41, 57, 70, 100];
  const yTicks = [
    { p: 0, label: "0" },
    { p: 0.25, label: "25%" },
    { p: 0.5, label: "50%" },
    { p: 0.75, label: "75%" },
    { p: 0.9, label: "90%" },
    { p: 0.99, label: "99%" },
    { p: 1, label: "100%" },
  ];

  const anchors: { n: number; label: string; align: "above" | "below" }[] = [
    { n: 23, label: "23 · 50.7%", align: "above" },
    { n: 57, label: "57 · 99%", align: "above" },
    { n: 70, label: "70 · 99.9%", align: "below" },
  ];

  function findAnchor(n: number): { n: number; p: number } | undefined {
    return pts.find((pt) => pt.n === n);
  }

  const marked =
    markedN !== undefined && markedN >= nMin && markedN <= nMax
      ? findAnchor(markedN)
      : undefined;

  const ariaDesc =
    ariaDescription ??
    "Probability that at least two people in a group of n share a birthday, plotted from n=1 to n=100. The curve crosses 50% at n=23, 99% at n=57, and 99.9% at n=70.";

  // Path-reveal length for stroke-dasharray.
  const PATH_LEN = innerW + 200;
  const containerRef = useRef<HTMLDivElement>(null);
  // The marker variant lives in the live slider tool — skip scroll-in
  // so the chart is ready to track the slider immediately.
  const revealed = useScrollReveal(containerRef, {
    skip: marked !== undefined,
  });

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="prob-title prob-desc"
        className="w-full h-auto"
      >
        <title id="prob-title">
          Probability of a shared birthday by group size
        </title>
        <desc id="prob-desc">{ariaDesc}</desc>

        {/* Y gridlines + labels */}
        {yTicks.map((t) => (
          <g key={t.p}>
            <line
              x1={PAD.left}
              x2={W - PAD.right}
              y1={yOf(t.p)}
              y2={yOf(t.p)}
              stroke={t.p === 0.5 ? "#9aa1ae" : "#e6e8ec"}
              strokeWidth={1}
              strokeDasharray={t.p === 0.5 ? "5 4" : undefined}
            />
            <text
              x={PAD.left - 10}
              y={yOf(t.p) + 4}
              textAnchor="end"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {t.label}
            </text>
          </g>
        ))}

        {/* X ticks */}
        {xTicks.map((n) => (
          <g key={n}>
            <line
              x1={xOf(n)}
              x2={xOf(n)}
              y1={H - PAD.bottom}
              y2={H - PAD.bottom + 4}
              stroke="#9aa1ae"
            />
            <text
              x={xOf(n)}
              y={H - PAD.bottom + 18}
              textAnchor="middle"
              fontSize={12}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              {n}
            </text>
          </g>
        ))}
        <text
          x={PAD.left + innerW / 2}
          y={H - 4}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Group size (n)
        </text>
        <text
          transform={`translate(20 ${PAD.top + innerH / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          P(at least two share)
        </text>

        {/* Area + line — area fades in, line draws in via stroke-dashoffset. */}
        <path
          d={areaPath}
          fill="#ff5a3c"
          fillOpacity={0.12}
          style={{
            opacity: revealed ? 1 : 0,
            transition: "opacity 800ms cubic-bezier(0.22, 1, 0.36, 1)",
            transitionDelay: "200ms",
          }}
        />
        <path
          d={linePath}
          fill="none"
          stroke="#e94a2c"
          strokeWidth={2.5}
          strokeLinejoin="round"
          strokeLinecap="round"
          strokeDasharray={PATH_LEN}
          strokeDashoffset={revealed ? 0 : PATH_LEN}
          style={{
            transition:
              "stroke-dashoffset 1300ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />

        {/* Anchors */}
        {anchors.map((a) => {
          const pt = findAnchor(a.n);
          if (!pt) return null;
          const x = xOf(pt.n);
          const y = yOf(pt.p);
          const ly = a.align === "above" ? y - 14 : y + 22;
          return (
            <g key={a.n}>
              <circle cx={x} cy={y} r={4} fill="#0e6b78" />
              <text
                x={x + 8}
                y={ly}
                fontSize={12}
                fontWeight={600}
                fill="#0e6b78"
                fontFamily="ui-sans-serif, system-ui"
              >
                {a.label}
              </text>
            </g>
          );
        })}

        {/* Marked n (user input). The line / dot / callout use CSS
            transitions on their x and y attributes so dragging the
            slider produces a smooth chase, not a jump per integer
            step. We set up the static transforms-via-attrs pattern: SVG
            attribute transitions are supported by every modern browser
            via inline style for stroke / fill, but x/y attributes need
            to be transitioned via the `x`/`y` CSS properties (set as
            inline style). Easier: animate the entire group's transform. */}
        {marked && (
          <g
            style={{
              transform: `translate(${xOf(marked.n).toFixed(2)}px, 0px)`,
              transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <line
              x1={0}
              x2={0}
              y1={PAD.top - 8}
              y2={H - PAD.bottom}
              stroke="#1a2030"
              strokeWidth={1.8}
              strokeDasharray="4 4"
            />
            <circle
              cx={0}
              cy={yOf(marked.p)}
              r={7}
              fill="#ff5a3c"
              stroke="#fff"
              strokeWidth={2.5}
              style={{
                transition: "cy 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            <text
              x={0}
              y={PAD.top - 14}
              textAnchor="middle"
              fontSize={13}
              fontWeight={700}
              fill="#0b0f1a"
              fontFamily="ui-sans-serif, system-ui"
            >
              n = {marked.n} · {(marked.p * 100).toFixed(2)}%
            </text>
          </g>
        )}
      </svg>
    </figure>
  );
}
