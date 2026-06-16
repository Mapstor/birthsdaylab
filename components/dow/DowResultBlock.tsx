"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WeekdayBarsSVG from "@/components/WeekdayBarsSVG";
import CountUp from "@/components/anim/CountUp";
import {
  type DateParts,
  formatHumanDate,
} from "@/lib/age";
import { RARITY, dayOfWeekFor } from "@/lib/rarity";

const DOW_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

type Props = {
  dob: DateParts;
  shareUrl: string;
};

export default function DowResultBlock({ dob, shareUrl }: Props) {
  const dow = dayOfWeekFor(dob.year, dob.month, dob.day);
  const weekday = DOW_NAMES[dow - 1];
  const isWeekend = dow >= 6;
  const w = RARITY.weekday;
  const yourBar = w.bars.find((b) => b.dow === dow)!;
  const peak = w.bars.reduce((a, b) =>
    a.avgPerOccurrence > b.avgPerOccurrence ? a : b
  );

  // Trigger count-ups one frame after mount; SSR HTML carries final values.
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(r);
  }, []);

  // Share of US births on the user's weekday relative to the busiest day.
  const pctOfPeak = (yourBar.avgPerOccurrence / peak.avgPerOccurrence) * 100;

  // weekend share of all births (Sat + Sun summed / total).
  const totalAvg =
    w.weekdayAvg * 5 + w.weekendAvg * 2; // weighted by days
  const weekendShare = (w.weekendAvg * 2) / totalAvg;

  return (
    <div className="mt-8 space-y-8" data-result="true">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
          {formatHumanDate(dob)}
        </p>
        <p className="mt-1 text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-ink-950">
          You were born on a{" "}
          <span className="text-accent">{weekday}</span>.
        </p>
        <p className="mt-3 text-base sm:text-lg text-ink-700 max-w-2xl">
          {isWeekend ? (
            <>
              That's a <strong>weekend</strong> — the rarer ~
              <strong>
                <CountUp
                  to={weekendShare * 100}
                  trigger={revealed}
                  format={(n) => Math.round(n).toString()}
                />
                %
              </strong>{" "}
              of U.S. births. Weekends average about{" "}
              <strong>{Math.round(w.weekendGapPct)}% fewer</strong>{" "}
              births than weekdays.
            </>
          ) : (
            <>
              That's a <strong>weekday</strong>, when about{" "}
              <strong>
                <CountUp
                  to={(1 - weekendShare) * 100}
                  trigger={revealed}
                  format={(n) => Math.round(n).toString()}
                />
                %
              </strong>{" "}
              of all U.S. births happen. Weekdays carry roughly{" "}
              <strong>{Math.round(w.weekendGapPct)}% more</strong>{" "}
              births than weekend days.
            </>
          )}
        </p>
      </div>

      {/* Stat strip */}
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-accent-300/60 bg-accent-100/30 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
            Average {weekday} births (US)
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-ink-950">
            <CountUp to={Math.round(yourBar.avgPerOccurrence)} trigger={revealed} />
          </p>
          <p className="mt-1 text-xs text-ink-500">
            babies on a typical {weekday} (1994–2014)
          </p>
        </div>
        <div className="rounded-xl border border-ink-100 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Compared to the busiest day
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-ink-950">
            <CountUp
              to={pctOfPeak}
              trigger={revealed}
              format={(n) => `${Math.round(n)}%`}
            />
          </p>
          <p className="mt-1 text-xs text-ink-500">
            of the Tuesday peak ({peak.avgPerOccurrence.toLocaleString(undefined, { maximumFractionDigits: 0 })})
          </p>
        </div>
        <div className="rounded-xl border border-ink-100 bg-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Total {weekday}s, 1994–2014
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-ink-950">
            <CountUp to={yourBar.totalBirths} trigger={revealed} />
          </p>
          <p className="mt-1 text-xs text-ink-500">
            babies born on a {weekday} across the 21-year series
          </p>
        </div>
      </div>

      {/* Marked chart */}
      <div className="card p-4 sm:p-6">
        <WeekdayBarsSVG markedDow={dow} />
        <p className="mt-3 text-sm text-ink-500">
          The bars show the average daily births by weekday across the
          21-year series. Your weekday is highlighted; the bracket on
          the right marks the ~{Math.round(w.weekendGapPct)}% gap
          between weekday and weekend averages.
        </p>
      </div>

      {/* Profile-mesh links */}
      <div className="card p-4 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
          Related
        </p>
        <p className="mt-2 text-ink-700">
          The full weekday-and-holiday picture is on the{" "}
          <Link
            href="/"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            Birthday Rarity Calculator
          </Link>
          . Per-day, per-hour, per-second framing on the{" "}
          <Link
            href="/birth-statistics"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            Birth Statistics
          </Link>{" "}
          hub. Exact age + life expectancy from your date of birth on
          the{" "}
          <Link
            href="/age-calculator"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            Age Calculator
          </Link>
          .
        </p>
      </div>

      {/* Share row */}
      <div className="card p-4 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
          Share this result
        </p>
        <div className="mt-2 flex flex-col sm:flex-row gap-3">
          <input
            readOnly
            value={shareUrl}
            aria-label="Shareable URL"
            className="flex-1 select-field tabular-nums"
            onFocus={(e) => e.currentTarget.select()}
          />
          <button
            type="button"
            className="btn-primary"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(shareUrl);
              } catch {
                /* ignore */
              }
            }}
          >
            Copy link
          </button>
        </div>
      </div>
    </div>
  );
}
