"use client";

import { useEffect, useMemo, useState } from "react";
import DistributionCurveSVG from "./DistributionCurveSVG";
import RankGaugeSVG from "./RankGaugeSVG";
import ComparisonMiniBar from "./ComparisonMiniBar";
import CountUp from "@/components/anim/CountUp";
import {
  RARITY,
  type DateEntry,
  formatLongDate,
  getLeastCommonDayBornOn,
  getMostCommon,
  ordinal,
  pctVsMean,
  dayOfWeekFor,
} from "@/lib/rarity";

type Props = {
  entry: DateEntry;
  year: number | null;
  shareUrl: string;
};

const DOW_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function ResultBlock({ entry, year, shareUrl }: Props) {
  const most = getMostCommon();
  const least = getLeastCommonDayBornOn();
  const long = formatLongDate(entry.month, entry.day);
  const mean = RARITY.totals.meanPerDay;

  // Trigger count-ups one frame after mount so SSR HTML shows final
  // values for crawlers, then hydration eases them up. Reduced-motion
  // snaps to final inside the CountUp primitive.
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(r);
  }, []);

  const dowName = useMemo(() => {
    if (year === null) return null;
    if (entry.isLeap) {
      // Feb 29 only exists in leap years.
      if (!isLeapYear(year)) return "Feb 29 — only in leap years";
    }
    return DOW_NAMES[dayOfWeekFor(year, entry.month, entry.day) - 1];
  }, [year, entry]);

  // Comparison table values
  const tableMax = most.avgPerYear;

  const headline = entry.isLeap ? (
    <>
      <span className="block text-sm font-semibold uppercase tracking-wider text-accent-600">
        Rarest birthday in the United States
      </span>
      <span className="mt-1 block">
        {long} is{" "}
        <span className="text-accent">about a quarter as common</span> as any
        other date.
      </span>
    </>
  ) : (
    <>
      <span className="block text-sm font-semibold uppercase tracking-wider text-accent-600">
        Your birthday is
      </span>
      <span className="mt-1 block">
        the{" "}
        <span className="text-accent">{ordinal(entry.rank!)}</span>{" "}
        most common birthday in the United States.
      </span>
    </>
  );

  const headlineSub = entry.isLeap
    ? `Because it lands only once every four years, just ~${(entry.share * 100).toFixed(2)}% of Americans have this birthday — about ${Math.round(entry.shareOfNormalDay! * 100)}% of a typical date's share. That's why it's the rarest birthday to have.`
    : `On an average day, ~${Math.round(mean).toLocaleString()} Americans are born. On ${long}, the average is ~${entry.avgPerYear.toLocaleString()} (${pctVsMean(entry) >= 0 ? "+" : ""}${pctVsMean(entry).toFixed(1)}% vs the mean). That puts your date at rank #${entry.rank} of the 365 dates that occur every year — and February 29 sits apart as the 366th, rarer still.`;

  const sharedPerYear = entry.isLeap
    ? Math.round(entry.total / 5) // avg per the 5 leap occurrences in 1994–2014
    : entry.avgPerYear;

  return (
    <div className="mt-8 space-y-10" data-result="true">
      <div>
        <p className="text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-ink-950">
          {headline}
        </p>
        <p className="mt-3 text-base sm:text-lg text-ink-700 max-w-2xl">
          {headlineSub}
        </p>
      </div>

      {/* Distribution curve with the user's date marked */}
      <div className="card p-4 sm:p-6">
        <DistributionCurveSVG
          markedDate={entry}
          ariaDescription={
            entry.isLeap
              ? "Curve of average U.S. births per day across the year. February 29 is not shown on the curve because it occurs only on leap years; see annotation."
              : `Curve of average U.S. births per day across the year, with ${long} marked at ${entry.avgPerYear.toLocaleString()} births per year.`
          }
        />
        <p className="mt-3 text-sm text-ink-500">
          Each point is the average number of U.S. births on that date across
          the 21 years 1994–2014. Feb 29 is excluded from this curve and
          treated separately.
        </p>
      </div>

      {/* Rank gauge */}
      <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
        <div className="card p-4 sm:p-6">
          <RankGaugeSVG entry={entry} />
        </div>
        <div className="prose-body space-y-3">
          <p>
            {entry.isLeap ? (
              <>
                The gauge pins to the rare end because February 29 isn't
                ranked against the other dates by daily average — its rarity
                is structural. A leap day arrives once every four years
                instead of once a year, so even though the cohort born on any
                given leap day is fairly normal in size, only roughly{" "}
                <strong>{(entry.share * 100).toFixed(2)}%</strong> of
                Americans carry that birthday — about a quarter of a typical
                date's share.
              </>
            ) : (
              <>
                Your date sits in the{" "}
                <strong>top {(100 - (entry.percentile ?? 0)).toFixed(0)}%</strong>{" "}
                of how common a U.S. birthday is. Rank{" "}
                <strong>{entry.rank}</strong> means{" "}
                <strong>{entry.rank! - 1}</strong> dates are more common and{" "}
                <strong>{365 - entry.rank!}</strong> are less common among the
                365 dates that occur every year; February 29 — the 366th —
                sits apart as the rarest of all.
              </>
            )}
          </p>
          {!entry.isLeap && (
            <p>
              For comparison, the most common date — September 9 — averages
              ~{most.avgPerYear.toLocaleString()} births/year, and the least
              common day to be born on — December 25 — averages
              only ~{least.avgPerYear.toLocaleString()}.
            </p>
          )}
        </div>
      </div>

      {/* Comparison table */}
      <div className="card p-4 sm:p-6">
        <h3 className="h3-sub mb-3">How your date compares</h3>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th className="text-right">Avg births / yr</th>
                <th>Relative size</th>
                <th className="text-right">% vs mean</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-accent-100/60 ring-1 ring-accent-300/60">
                <td className="font-semibold text-accent-600">
                  <span aria-hidden className="mr-1.5">▸</span>
                  Your date — {long}{" "}
                  {entry.isLeap ? (
                    <span className="text-ink-500 font-normal">
                      (the 366th, set apart)
                    </span>
                  ) : (
                    <span className="text-ink-500 font-normal">
                      (rank #{entry.rank} of 365)
                    </span>
                  )}
                </td>
                <td className="text-right tabular-nums">
                  {entry.isLeap ? (
                    <>
                      <CountUp to={sharedPerYear} trigger={revealed} /> (on
                      leap years only)
                    </>
                  ) : (
                    <CountUp to={entry.avgPerYear} trigger={revealed} />
                  )}
                </td>
                <td>
                  <ComparisonMiniBar
                    value={entry.isLeap ? sharedPerYear : entry.avgPerYear}
                    max={tableMax}
                    highlight
                    label={`${long}: ${(entry.isLeap ? sharedPerYear : entry.avgPerYear).toLocaleString()} of ${tableMax.toLocaleString()}`}
                  />
                </td>
                <td className="text-right tabular-nums">
                  {pctVsMean(entry) >= 0 ? "+" : ""}
                  {pctVsMean(entry).toFixed(1)}%
                </td>
              </tr>
              <tr>
                <td>September 9 (most common)</td>
                <td className="text-right tabular-nums">
                  <CountUp to={most.avgPerYear} trigger={revealed} />
                </td>
                <td>
                  <ComparisonMiniBar value={most.avgPerYear} max={tableMax} />
                </td>
                <td className="text-right tabular-nums">
                  +{(((most.avgPerYear - mean) / mean) * 100).toFixed(1)}%
                </td>
              </tr>
              <tr>
                <td>Average day</td>
                <td className="text-right tabular-nums">
                  <CountUp to={Math.round(mean)} trigger={revealed} />
                </td>
                <td>
                  <ComparisonMiniBar value={mean} max={tableMax} />
                </td>
                <td className="text-right tabular-nums">+0.0%</td>
              </tr>
              <tr>
                <td>December 25 (least common day born on)</td>
                <td className="text-right tabular-nums">
                  <CountUp to={least.avgPerYear} trigger={revealed} />
                </td>
                <td>
                  <ComparisonMiniBar value={least.avgPerYear} max={tableMax} />
                </td>
                <td className="text-right tabular-nums">
                  {(((least.avgPerYear - mean) / mean) * 100).toFixed(1)}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-500">
          Source: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA
          (2004–2014). "Average day" is the mean across all 365 non-leap dates
          in the 21-year window.
        </p>
      </div>

      {/* Secondary stats */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="card p-4 sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            People who share your birthday
          </p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-ink-950">
            ~<CountUp to={sharedPerYear} trigger={revealed} /> Americans / year
          </p>
          <p className="mt-2 text-sm text-ink-700">
            Across the 21-year window analysed,{" "}
            {entry.total.toLocaleString()} Americans were born on {long}
            {entry.isLeap
              ? ` (across the ${entry.occurrences} leap years in the series).`
              : "."}
          </p>
        </div>
        <div className="card p-4 sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Day of the week you were born
          </p>
          {year !== null ? (
            <>
              <p className="mt-1 text-2xl font-semibold text-ink-950">
                {dowName ?? "—"}
              </p>
              <p className="mt-2 text-sm text-ink-700">
                The weekday a birth fell on shifts the chance it was scheduled.
                We'll cover this in depth on the day-of-week-born page.
              </p>
            </>
          ) : (
            <p className="mt-1 text-base text-ink-700">
              Add the year above and we'll tell you. (Optional — only used for
              the weekday.)
            </p>
          )}
        </div>
      </div>

      {/* Profile mesh — rendered as plain text (no link rot) until siblings ship */}
      <div className="card p-4 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
          Your birthday profile
        </p>
        <p className="mt-2 text-ink-700">
          {long}
          {year !== null && !entry.isLeap ? `, ${year}` : ""} —{" "}
          <span className="text-ink-900">birth month: {monthName(entry.month)}</span>;{" "}
          <span className="text-ink-900">share of all births: {(entry.share * 100).toFixed(3)}%</span>;{" "}
          <span className="text-ink-900">
            rank:{" "}
            {entry.isLeap
              ? "rarest of all (the 366th, set apart)"
              : `#${entry.rank} of 365`}
          </span>
          .
        </p>
        <p className="mt-2 text-sm text-ink-500">
          Pages on each of these attributes are in progress; they'll wire up
          here automatically as they ship.
        </p>
      </div>

      {/* Share */}
      <ShareLink shareUrl={shareUrl} />
    </div>
  );
}

function ShareLink({ shareUrl }: { shareUrl: string }) {
  return (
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
      <p className="mt-2 text-sm text-ink-500">
        The link auto-fills the date for whoever you share it with, and
        produces a per-result social card.
      </p>
    </div>
  );
}

function monthName(m: number): string {
  return [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ][m - 1];
}

function isLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}
