"use client";

import { useRef } from "react";
import { HASH_ROWS } from "@/lib/paradox";
import { useScrollReveal } from "@/components/anim/useScrollReveal";

type Props = { className?: string };

/**
 * LOG-SCALE bar chart of birthday-attack costs for MD5, SHA-1, SHA-256.
 * Each row shows two bars: naive search (~2^bits) and the birthday bound
 * (~2^(bits/2)). The SHA-1 row also marks ~2^63.1, the SHAttered team's
 * reported chosen-prefix attack cost — visually distinct from both the
 * 2^80 birthday floor and the 2^160 naive search, making the
 * "real attacks beat the theoretical floor" point explicit.
 *
 * Axis: bit-cost exponent (i.e., log_2 of operation count), 0 to 260.
 * The x-axis caption says LOG-SCALE explicitly so a linear misread can't
 * happen.
 *
 * Animations: bars expand from left on scroll-into-view, staggered by
 * row. Reduced-motion → final state.
 */
export default function HashAttackScaleSVG({ className }: Props) {
  const W = 1000;
  const H = 360;
  const PAD = { top: 56, right: 60, bottom: 64, left: 110 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;

  const xMin = 0;
  const xMax = 260; // a bit past 256 to leave breathing room past SHA-256 naive
  const xOf = (exp: number) =>
    PAD.left + ((exp - xMin) / (xMax - xMin)) * innerW;

  const rows = HASH_ROWS;
  const rowH = innerH / rows.length;
  const yOf = (i: number) => PAD.top + i * rowH + rowH / 2;
  const barH = 18;
  const groupSpace = 8;

  const xTicks = [0, 32, 64, 80, 96, 128, 160, 192, 224, 256];

  const SHATTERED_EXP = 63.1;

  const containerRef = useRef<HTMLDivElement>(null);
  const revealed = useScrollReveal(containerRef);

  return (
    <figure ref={containerRef} className={className}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="hash-title hash-desc"
        className="w-full h-auto"
      >
        <title id="hash-title">
          Birthday attack costs for MD5, SHA-1, and SHA-256 (log scale)
        </title>
        <desc id="hash-desc">
          Horizontal bars on a log-scale x-axis showing, for each hash,
          the naive search cost (2 to the output-bit count) and the
          birthday bound (2 to half the output-bit count). The SHA-1 row
          marks 2 to the 63.1, the cost the SHAttered team reported in
          2017, which sits below SHA-1's 2 to the 80 birthday floor.
          MD5's birthday bound is 2 to the 64; SHA-256's is 2 to the
          128.
        </desc>

        {/* LOG-SCALE callout, top-right */}
        <g>
          <rect
            x={W - PAD.right - 156}
            y={14}
            width={156}
            height={26}
            rx={4}
            fill="#fff7ed"
            stroke="#e94a2c"
            strokeWidth={1.2}
          />
          <text
            x={W - PAD.right - 78}
            y={31}
            textAnchor="middle"
            fontSize={12}
            fontWeight={700}
            fill="#9a2a0e"
            fontFamily="ui-sans-serif, system-ui"
          >
            X-AXIS IS LOG-SCALE (base 2)
          </text>
        </g>

        {/* X gridlines + ticks */}
        {xTicks.map((exp) => (
          <g key={exp}>
            <line
              x1={xOf(exp)}
              x2={xOf(exp)}
              y1={PAD.top - 6}
              y2={H - PAD.bottom}
              stroke="#e6e8ec"
              strokeWidth={1}
            />
            <text
              x={xOf(exp)}
              y={H - PAD.bottom + 16}
              textAnchor="middle"
              fontSize={11}
              fill="#6b7383"
              fontFamily="ui-sans-serif, system-ui"
            >
              2
              <tspan dy={-4} fontSize={9}>
                {exp}
              </tspan>
            </text>
          </g>
        ))}
        <text
          x={PAD.left + innerW / 2}
          y={H - 8}
          textAnchor="middle"
          fontSize={12}
          fill="#6b7383"
          fontFamily="ui-sans-serif, system-ui"
        >
          Estimated operations to find a collision (log scale)
        </text>

        {/* Row labels + bars */}
        {rows.map((row, i) => {
          const yMid = yOf(i);
          const yNaive = yMid - barH - groupSpace / 2;
          const yBirthday = yMid + groupSpace / 2;
          const naiveBarEnd = xOf(row.bits);
          const birthdayBarEnd = xOf(row.birthdayExp);

          // SHAttered marker on SHA-1 row only
          const isSha1 = row.name === "SHA-1";

          return (
            <g key={row.name}>
              {/* Row label, left */}
              <text
                x={PAD.left - 12}
                y={yMid + 4}
                textAnchor="end"
                fontSize={14}
                fontWeight={700}
                fill="#1a2030"
                fontFamily="ui-sans-serif, system-ui"
              >
                {row.name}
              </text>
              <text
                x={PAD.left - 12}
                y={yMid + 20}
                textAnchor="end"
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
              >
                {row.bits}-bit output
              </text>

              {/* Naive bar (lighter) */}
              <rect
                x={PAD.left}
                y={yNaive}
                width={
                  revealed ? naiveBarEnd - PAD.left : 0
                }
                height={barH}
                rx={2}
                fill="#9aa1ae"
                fillOpacity={0.55}
                style={{
                  transition: `width 1100ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 180}ms`,
                }}
              />
              <text
                x={naiveBarEnd + 8}
                y={yNaive + barH / 2 + 4}
                fontSize={11}
                fill="#6b7383"
                fontFamily="ui-sans-serif, system-ui"
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: `opacity 400ms ease ${1100 + i * 180}ms`,
                }}
              >
                naive ≈ 2
                <tspan dy={-3} fontSize={9}>
                  {row.bits}
                </tspan>
              </text>

              {/* Birthday-bound bar */}
              <rect
                x={PAD.left}
                y={yBirthday}
                width={
                  revealed ? birthdayBarEnd - PAD.left : 0
                }
                height={barH}
                rx={2}
                fill="#e94a2c"
                style={{
                  transition: `width 1100ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 180 + 200}ms`,
                }}
              />
              <text
                x={birthdayBarEnd + 8}
                y={yBirthday + barH / 2 + 4}
                fontSize={11}
                fontWeight={600}
                fill="#9a2a0e"
                fontFamily="ui-sans-serif, system-ui"
                style={{
                  opacity: revealed ? 1 : 0,
                  transition: `opacity 400ms ease ${1300 + i * 180}ms`,
                }}
              >
                birthday ≈ 2
                <tspan dy={-3} fontSize={9}>
                  {row.birthdayExp}
                </tspan>
              </text>

              {/* SHAttered marker on SHA-1 row */}
              {isSha1 && (
                <g
                  style={{
                    opacity: revealed ? 1 : 0,
                    transition: `opacity 600ms ease ${1700 + i * 180}ms`,
                  }}
                >
                  <line
                    x1={xOf(SHATTERED_EXP)}
                    x2={xOf(SHATTERED_EXP)}
                    y1={yBirthday - 14}
                    y2={yBirthday + barH + 14}
                    stroke="#0b0f1a"
                    strokeWidth={2}
                  />
                  <polygon
                    points={`${xOf(SHATTERED_EXP)},${yBirthday - 14} ${xOf(SHATTERED_EXP) - 6},${yBirthday - 22} ${xOf(SHATTERED_EXP) + 6},${yBirthday - 22}`}
                    fill="#0b0f1a"
                  />
                  <text
                    x={xOf(SHATTERED_EXP)}
                    y={yBirthday - 26}
                    textAnchor="middle"
                    fontSize={11}
                    fontWeight={700}
                    fill="#0b0f1a"
                    fontFamily="ui-sans-serif, system-ui"
                  >
                    SHAttered 2017 ≈ 2
                    <tspan dy={-3} fontSize={9}>
                      63.1
                    </tspan>
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Bottom-left legend */}
        <g transform={`translate(${PAD.left} ${H - 40})`}>
          <rect x={0} y={0} width={14} height={10} fill="#9aa1ae" fillOpacity={0.55} />
          <text
            x={20}
            y={9}
            fontSize={11}
            fill="#6b7383"
            fontFamily="ui-sans-serif, system-ui"
          >
            Naive search
          </text>
          <rect x={108} y={0} width={14} height={10} fill="#e94a2c" />
          <text
            x={128}
            y={9}
            fontSize={11}
            fontWeight={600}
            fill="#9a2a0e"
            fontFamily="ui-sans-serif, system-ui"
          >
            Birthday bound
          </text>
          <line x1={232} y1={5} x2={246} y2={5} stroke="#0b0f1a" strokeWidth={2} />
          <text
            x={252}
            y={9}
            fontSize={11}
            fontWeight={700}
            fill="#0b0f1a"
            fontFamily="ui-sans-serif, system-ui"
          >
            SHAttered (real attack)
          </text>
        </g>
      </svg>
    </figure>
  );
}
