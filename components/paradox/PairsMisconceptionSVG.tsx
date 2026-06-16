"use client";

import { useRef } from "react";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

/**
 * The 23-vs-253 contrast — the centrepiece visual that makes the paradox
 * click. Two side-by-side panels:
 *   Left:  23 dots + a fan of 253 light lines connecting every pair,
 *          labelled "23 people → 253 possible pairs".
 *   Right: 1 highlighted "you" + 253 silhouettes, labelled "to be 50%
 *          someone shares YOUR specific date, you need ~253 others".
 *
 * The 253-line fan is rendered at low opacity (≈0.18) so it reads as a
 * cloud of connections rather than a hairball. On scroll-into-view the
 * lines fan in via staggered opacity transitions (i·2ms, capped); under
 * prefers-reduced-motion the stagger is skipped and all 253 lines are
 * rendered in final state immediately.
 *
 * The conceptual claim "both 253s come from the same combinatorics" is
 * stated in the surrounding prose.
 */
export default function PairsMisconceptionSVG() {
  const W = 1100;
  const H = 460;
  const HALF = W / 2;
  const PANEL_PAD = 40;

  // ─── Left panel: 23 people grid + 253 pair lines ───
  // Arrange 23 dots in a rough 6×4 grid (23 = 6+6+6+5).
  const LEFT_TITLE_Y = 30;
  const leftRows = [6, 6, 6, 5];
  const leftDots: { x: number; y: number; idx: number }[] = [];
  const leftAreaTop = 70;
  const leftAreaBottom = H - 80;
  const leftAreaH = leftAreaBottom - leftAreaTop;
  const rowH = leftAreaH / leftRows.length;
  let dotIdx = 0;
  for (let r = 0; r < leftRows.length; r++) {
    const cnt = leftRows[r];
    const spacing = (HALF - 2 * PANEL_PAD) / (cnt + 1);
    for (let c = 0; c < cnt; c++) {
      leftDots.push({
        x: PANEL_PAD + spacing * (c + 1),
        y: leftAreaTop + rowH * (r + 0.5),
        idx: dotIdx++,
      });
    }
  }

  // 253 pair lines connecting every pair of dots.
  const pairLines: { x1: number; y1: number; x2: number; y2: number }[] = [];
  for (let i = 0; i < leftDots.length; i++) {
    for (let j = i + 1; j < leftDots.length; j++) {
      pairLines.push({
        x1: leftDots[i].x,
        y1: leftDots[i].y,
        x2: leftDots[j].x,
        y2: leftDots[j].y,
      });
    }
  }

  // ─── Right panel: "you" + 253 others ───
  // Show ~24 visible silhouettes representing the "253 others" — too many to
  // fit individually, so use one "you" focal point + a stylised crowd of small
  // figures, with the actual count called out in the label.
  const RIGHT_X0 = HALF + PANEL_PAD;
  const RIGHT_X1 = W - PANEL_PAD;
  const rightAreaTop = 80;
  const rightAreaBottom = H - 80;
  const youCx = RIGHT_X0 + 80;
  const youCy = (rightAreaTop + rightAreaBottom) / 2;

  // Crowd grid: 9 cols × 6 rows = 54 silhouettes, decorative
  const crowdCols = 9;
  const crowdRows = 6;
  const crowdW = RIGHT_X1 - (youCx + 60);
  const crowdH = rightAreaBottom - rightAreaTop - 20;
  const crowdGapX = crowdW / crowdCols;
  const crowdGapY = crowdH / crowdRows;

  // Scroll-reveal for the pair-line fan. SSR ships with lines visible
  // (revealed=true); for motion-ok users below the fold the hook flips
  // to hidden, then IO restores on scroll-in with a staggered transition.
  // Reduced motion stays at revealed=true → no animation fires.
  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef, { threshold: 0.25 });

  return (
    <figure ref={containerRef}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="pairs-title pairs-desc"
        className="w-full h-auto"
      >
        <title id="pairs-title">
          The 23-versus-253 misconception, visualised
        </title>
        <desc id="pairs-desc">
          Two panels. Left: 23 dots connected by 253 light lines representing
          every possible pair — the count that drives the 50% odds. Right:
          one focal "you" figure with a crowd of others; you'd need roughly
          253 others for a 50% chance someone matches your specific date.
          Both 253s arise from the same combinatorics.
        </desc>

        {/* Vertical divider between panels */}
        <line
          x1={HALF}
          y1={20}
          x2={HALF}
          y2={H - 20}
          stroke="#e6e8ec"
          strokeWidth={1}
        />

        {/* ── LEFT PANEL ── */}
        <text
          x={HALF / 2}
          y={LEFT_TITLE_Y}
          textAnchor="middle"
          fontSize={20}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          23 people = 253 possible pairs
        </text>
        <text
          x={HALF / 2}
          y={LEFT_TITLE_Y + 22}
          textAnchor="middle"
          fontSize={13}
          fill="#4a5366"
          fontFamily="ui-sans-serif, system-ui"
        >
          Every pair is a chance to match — 23 → 50.7%
        </text>

        {/* 253 pair lines, low opacity so they read as a cloud not a
            tangle. Stagger the fan-in by i·2ms (capped ≈600ms total).
            Reduced-motion: all lines at final opacity from first paint. */}
        <g opacity={0.18}>
          {pairLines.map((l, i) => (
            <line
              key={i}
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke="#e94a2c"
              strokeWidth={0.7}
              style={{
                opacity: revealed ? 1 : 0,
                transition: "opacity 320ms ease-out",
                transitionDelay: `${Math.min(i * 2, 600)}ms`,
              }}
            />
          ))}
        </g>

        {/* 23 dots over the top */}
        {leftDots.map((d) => (
          <circle
            key={d.idx}
            cx={d.x}
            cy={d.y}
            r={9}
            fill="#0b0f1a"
            stroke="#fff"
            strokeWidth={2}
          />
        ))}

        {/* Count badge in the corner */}
        <g transform={`translate(${PANEL_PAD} ${H - 50})`}>
          <rect
            x={0}
            y={0}
            width={170}
            height={32}
            rx={16}
            fill="#0b0f1a"
          />
          <text
            x={85}
            y={20}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill="#fff"
            fontFamily="ui-sans-serif, system-ui"
          >
            23 people · 253 pairs
          </text>
        </g>

        {/* ── RIGHT PANEL ── */}
        <text
          x={HALF + (W - HALF) / 2}
          y={LEFT_TITLE_Y}
          textAnchor="middle"
          fontSize={20}
          fontWeight={700}
          fill="#0b0f1a"
          fontFamily="ui-sans-serif, system-ui"
        >
          You need ~253 others
        </text>
        <text
          x={HALF + (W - HALF) / 2}
          y={LEFT_TITLE_Y + 22}
          textAnchor="middle"
          fontSize={13}
          fill="#4a5366"
          fontFamily="ui-sans-serif, system-ui"
        >
          …for a 50% chance someone matches YOUR specific birthday
        </text>

        {/* "You" — large highlighted figure */}
        <g>
          <circle
            cx={youCx}
            cy={youCy - 8}
            r={22}
            fill="#ff5a3c"
            stroke="#fff"
            strokeWidth={3}
          />
          <path
            d={`M ${youCx - 36} ${youCy + 60} Q ${youCx} ${youCy + 8} ${youCx + 36} ${youCy + 60} Z`}
            fill="#ff5a3c"
          />
          <text
            x={youCx}
            y={youCy + 90}
            textAnchor="middle"
            fontSize={14}
            fontWeight={700}
            fill="#e94a2c"
            fontFamily="ui-sans-serif, system-ui"
          >
            you
          </text>
        </g>

        {/* Crowd of small silhouettes (decorative; the actual count is in the
            badge — 253). */}
        {Array.from({ length: crowdCols * crowdRows }).map((_, i) => {
          const c = i % crowdCols;
          const r = Math.floor(i / crowdCols);
          const cx = youCx + 60 + c * crowdGapX + crowdGapX / 2;
          const cy = rightAreaTop + 10 + r * crowdGapY + crowdGapY / 2;
          return (
            <g key={i}>
              <circle cx={cx} cy={cy - 3} r={5} fill="#1a2030" opacity={0.55} />
              <path
                d={`M ${cx - 8} ${cy + 14} Q ${cx} ${cy + 1} ${cx + 8} ${cy + 14} Z`}
                fill="#1a2030"
                opacity={0.55}
              />
            </g>
          );
        })}

        {/* Count badge */}
        <g transform={`translate(${RIGHT_X1 - 220} ${H - 50})`}>
          <rect x={0} y={0} width={210} height={32} rx={16} fill="#e94a2c" />
          <text
            x={105}
            y={20}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            fill="#fff"
            fontFamily="ui-sans-serif, system-ui"
          >
            253 others · 50.05% you match
          </text>
        </g>
      </svg>
    </figure>
  );
}
