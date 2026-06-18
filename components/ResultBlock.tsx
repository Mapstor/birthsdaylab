"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import DistributionCurveSVG from "./DistributionCurveSVG";
import RankGaugeSVG from "./RankGaugeSVG";
import ComparisonMiniBar from "./ComparisonMiniBar";
import CountUp from "@/components/anim/CountUp";
import { prefersReducedMotion } from "@/lib/anim";
import {
  RARITY,
  type DateEntry,
  formatLongDate,
  getLeastCommonDayBornOn,
  getMostCommon,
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

const STAGE_FINAL = 99;

/**
 * Stage timings (ms) — choreographed reveal. Reduced-motion jumps to
 * STAGE_FINAL, satisfying every `stage >= N` conditional immediately.
 *
 * Stage 2 starts the curve's 1400ms stroke-dashoffset transition; the line
 * fully completes at 360 + 1400 = 1760ms. Stage 3 fires at 1820ms — a 60ms
 * clearance after the line lands so the marker never drops into not-yet-
 * drawn space (matters for late-year dates like Dec 25).
 */
const STAGES: Record<1 | 2 | 3 | 4 | 5, number> = {
  1: 60,
  2: 360,
  3: 1820,
  4: 2160,
  5: 2520,
};

/**
 * Holiday set for the verdict line. Limited to unambiguous federal/
 * structural-suppression dates (Christmas, Christmas Eve, New Year's Day,
 * Independence Day). Thanksgiving floats, so it can't be pinned to a
 * specific MM-DD; Halloween isn't a delivery-suppressing holiday in the
 * U.S. natality data; Jan 2 / Dec 26 are statistically depressed but get
 * the generic "rarer side" verdict.
 */
const HOLIDAY_NAMES: Record<string, string> = {
  "12-25": "Christmas",
  "12-24": "Christmas Eve",
  "01-01": "New Year's Day",
  "07-04": "Independence Day",
};

export default function ResultBlock({ entry, year, shareUrl }: Props) {
  const most = getMostCommon();
  const least = getLeastCommonDayBornOn();
  const long = formatLongDate(entry.month, entry.day);
  const mean = RARITY.totals.meanPerDay;

  // Stage machine — replaces the old single `revealed` boolean. Each
  // animated element gates on `stage >= N` so the reveal unfolds in
  // sequence rather than all-at-once.
  //
  // SSR-final pattern via `hydrated` + the `stageOpacity` helper: at SSR
  // and pre-hydration, every container renders with opacity:1 (the helper
  // returns no opacity gate). After hydration, the helper gates opacity
  // by stage AND suppresses the transition during the initial collapse
  // (so the user doesn't see a fade-out). Stage transitions during the
  // ladder use the full 480ms fade.
  //
  // Reduced-motion: useEffect sets stage to STAGE_FINAL without collapse —
  // the helper sees stage already past every threshold, opacity stays 1,
  // no transition fires. CountUp's own reduced-motion check snaps each
  // count to its final value.
  //
  // No-JS: nothing runs. hydrated stays false. Helper returns opacity:1
  // unconditionally → entire result is visible at the SSR-final state.
  // DistributionCurveSVG receives undefined for line/marker gates and
  // falls back to its internal scroll-reveal default (true).
  const [stage, setStage] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
    if (prefersReducedMotion()) {
      setStage(STAGE_FINAL);
      return;
    }
    setStage(0);
    const timers: ReturnType<typeof setTimeout>[] = [
      setTimeout(() => setStage(1), STAGES[1]),
      setTimeout(() => setStage(2), STAGES[2]),
      setTimeout(() => setStage(3), STAGES[3]),
      setTimeout(() => setStage(4), STAGES[4]),
      setTimeout(() => setStage(5), STAGES[5]),
    ];
    return () => timers.forEach(clearTimeout);
    // Re-trigger when the user enters a different date.
  }, [entry.mmdd]);

  // CountUp triggers — false at SSR / pre-hydration so the CountUp render
  // fallback (final value) is what crawlers + no-JS users see. After
  // hydration, gates on stage so the count-up animations align with the
  // ladder.
  const heroTrigger = hydrated && stage >= 1;
  const tableTrigger = hydrated && stage >= 5;

  // Opacity helper: SSR / no-JS → visible (no gating); hydrated motion-OK →
  // opacity-gated by stage with transition suppressed during the initial
  // collapse so the user doesn't see a fade-out; hydrated reduced-motion →
  // stage is FINAL, helper returns visible with no transition fire.
  function stageOpacity(threshold: number, durationMs = 480): React.CSSProperties {
    if (!hydrated) return { opacity: 1 };
    const visible = stage >= threshold;
    const transitionsActive = stage >= 1;
    return {
      opacity: visible ? 1 : 0,
      transition: transitionsActive
        ? `opacity ${durationMs}ms ease`
        : "none",
    };
  }

  const dowName = useMemo(() => {
    if (year === null) return null;
    if (entry.isLeap) {
      if (!isLeapYear(year)) return "Feb 29 — only in leap years";
    }
    return DOW_NAMES[dayOfWeekFor(year, entry.month, entry.day) - 1];
  }, [year, entry]);

  const tableMax = most.avgPerYear;

  const sharedPerYear = entry.isLeap
    ? Math.round(entry.total / 5)
    : entry.avgPerYear;

  // Hero number + subline branching. Special-cases rank #1 / #365 with
  // definite phrasing so the percentile line never produces "0%"/"100%".
  const heroEyebrow = entry.isLeap
    ? "You're a leapling — about"
    : "Your birthday is the";
  const continuation = entry.isLeap
    ? "people share your birthday."
    : "most common birthday in the United States.";

  // Percentile semantics: percentile = ((365 - rank) / 364) * 100, i.e.
  // the proportion of OTHER 364 dates this one is more common than.
  //   rank 1   → percentile 100  (special-case: "single most common")
  //   rank 47  → percentile 87.36 → "more common than 87% of all 365 dates"
  //   rank 365 → percentile 0    (special-case: "least common")
  // The pivot at rank 183 (percentile crosses 50%) flips framing to "rarer than".
  let subLine: React.ReactNode = null;
  if (!entry.isLeap) {
    const rank = entry.rank!;
    const pct = entry.percentile ?? 0;
    if (rank === 1) {
      subLine = "The single most common birthday in the United States.";
    } else if (rank === 365) {
      subLine = "The least common day of the year to be born.";
    } else if (rank <= 182) {
      const X = Math.round(pct);
      subLine = (
        <>
          More common than{" "}
          <CountUp
            key={`pct-common-${entry.mmdd}`}
            to={X}
            trigger={heroTrigger}
            format={(n) => `${Math.round(n)}%`}
            durationMs={900}
          />{" "}
          of all 365 dates.
        </>
      );
    } else {
      const X = Math.round(100 - pct);
      subLine = (
        <>
          Rarer than{" "}
          <CountUp
            key={`pct-rare-${entry.mmdd}`}
            to={X}
            trigger={heroTrigger}
            format={(n) => `${Math.round(n)}%`}
            durationMs={900}
          />{" "}
          of all 365 dates.
        </>
      );
    }
  } else {
    subLine = (
      <>
        ~{(entry.share * 100).toFixed(2)}% of Americans — set apart as the
        366th.
      </>
    );
  }

  // Interpretive verdict line — single sentence, branches in priority
  // order: leapling → holiday → common/avg/rare. The accent phrase is
  // wrapped in <span> for emphasis.
  const verdict = useMemo(() => verdictFor(entry), [entry]);

  return (
    <div className="mt-8 space-y-10" data-result="true">
      {/* STAGE 1 — Hero number + eyebrow + continuation + sub.
          SSR/no-JS: opacity:1 visible. Motion-OK hydrated: opacity-gated by
          stage; transition suppressed during the initial collapse so the
          user doesn't see a fade-out. Stage 1 fires the fade-in. */}
      <div style={stageOpacity(1, 360)}>
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-accent-600">
          {heroEyebrow}
        </p>
        <p className="mt-2 text-4xl sm:text-6xl font-semibold tabular-nums leading-none text-accent-600">
          {entry.isLeap ? (
            <>
              1 in{" "}
              <CountUp
                key={`hero-leap-${entry.mmdd}`}
                to={1461}
                trigger={heroTrigger}
                format={(n) => Math.round(n).toLocaleString()}
                durationMs={1100}
              />
            </>
          ) : (
            <CountUp
              key={`hero-rank-${entry.mmdd}`}
              to={entry.rank!}
              trigger={heroTrigger}
              format={(n) => `#${Math.round(n)}`}
              durationMs={900}
            />
          )}
        </p>
        <p className="mt-3 text-xl sm:text-2xl text-ink-950 leading-snug max-w-2xl">
          {continuation}
        </p>
        <p className="mt-3 text-base sm:text-lg text-ink-700 max-w-2xl">
          {subLine}
        </p>
      </div>

      {/* STAGE 2 — Chart card fades in; line draws via lineRevealed.
          STAGE 3 — Marker drops via markerRevealed AFTER line completes.
          SSR/no-JS: chart container visible with line drawn (DistributionCurveSVG
          internal scroll-reveal defaults to true when neither stage prop is
          set). */}
      <div className="card p-4 sm:p-6" style={stageOpacity(2, 360)}>
        <DistributionCurveSVG
          markedDate={entry}
          lineRevealed={hydrated ? stage >= 2 : undefined}
          markerRevealed={hydrated ? stage >= 3 : undefined}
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

      {/* STAGE 4 — Interpretive verdict line. Single sentence, accent
          phrase emphasised. SSR/no-JS: visible. */}
      <p
        className="text-xl sm:text-2xl font-medium leading-snug text-ink-900"
        style={stageOpacity(4, 480)}
      >
        {verdict.before}
        <span className="text-accent-600">{verdict.emphasis}</span>
        {verdict.after}
      </p>

      {/* STAGE 5 — Supporting layer. Opacity-gated wrapper so the table
          CountUps + secondary cards arrive AFTER the personal payoff.
          SSR/no-JS: visible. */}
      <div className="space-y-10" style={stageOpacity(5, 480)}>
        {/* Rank gauge + interp paragraphs */}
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
                        <CountUp
                          key={`tbl-your-${entry.mmdd}`}
                          to={sharedPerYear}
                          trigger={tableTrigger}
                        />{" "}
                        (on leap years only)
                      </>
                    ) : (
                      <CountUp
                        key={`tbl-your-${entry.mmdd}`}
                        to={entry.avgPerYear}
                        trigger={tableTrigger}
                      />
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
                    <CountUp
                      key={`tbl-sep9-${entry.mmdd}`}
                      to={most.avgPerYear}
                      trigger={tableTrigger}
                    />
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
                    <CountUp
                      key={`tbl-mean-${entry.mmdd}`}
                      to={Math.round(mean)}
                      trigger={tableTrigger}
                    />
                  </td>
                  <td>
                    <ComparisonMiniBar value={mean} max={tableMax} />
                  </td>
                  <td className="text-right tabular-nums">+0.0%</td>
                </tr>
                <tr>
                  <td>December 25 (least common day born on)</td>
                  <td className="text-right tabular-nums">
                    <CountUp
                      key={`tbl-dec25-${entry.mmdd}`}
                      to={least.avgPerYear}
                      trigger={tableTrigger}
                    />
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
              ~
              <CountUp
                key={`share-${entry.mmdd}`}
                to={sharedPerYear}
                trigger={tableTrigger}
              />{" "}
              Americans / year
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
                  See the full pattern on{" "}
                  <Link
                    href="/day-of-week-born"
                    className="underline decoration-ink-300 hover:decoration-ink-700"
                  >
                    Day of the Week Born
                  </Link>
                  .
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

        {/* Profile mesh — Phase 1 is complete; every sibling exists, so this
            block now ships real <Link>s instead of plain-text placeholders. */}
        <div className="card p-4 sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Explore this date across BirthdayLab
          </p>
          <p className="mt-2 text-ink-700">
            {long}
            {year !== null && !entry.isLeap ? `, ${year}` : ""} — see the
            month-level ranking on{" "}
            <Link
              href="/birth-month"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Month
            </Link>
            , how many people share it on{" "}
            <Link
              href={`/birthday-twins?d=${entry.mmdd}`}
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Twins
            </Link>
            , and the live countdown to your next one on{" "}
            <Link
              href={`/birthday-countdown?d=${entry.mmdd}`}
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Countdown
            </Link>
            .{" "}
            {entry.isLeap ? (
              <>
                The leap-year math (1-in-1,461, the century-rule twist, the
                next Feb 29) lives on{" "}
                <Link
                  href="/leap-year"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  the Leap Year Calculator
                </Link>
                .{" "}
              </>
            ) : null}
            {year !== null ? (
              <>
                With a birth year, see your exact age on{" "}
                <Link
                  href={`/age-calculator?dob=${year}-${String(entry.month).padStart(2, "0")}-${String(entry.day).padStart(2, "0")}`}
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  the Age Calculator
                </Link>{" "}
                and which generation it falls in on{" "}
                <Link
                  href={`/generation-calculator?year=${year}`}
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  the Generation Calculator
                </Link>
                .
              </>
            ) : null}
          </p>
        </div>

        {/* Share */}
        <ShareLink shareUrl={shareUrl} />
      </div>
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

type Verdict = { before: string; emphasis: string; after: string };

function verdictFor(entry: DateEntry): Verdict {
  if (entry.isLeap) {
    return {
      before: "You're a ",
      emphasis: "leapling",
      after: " — the rarest birthday there is.",
    };
  }
  const holiday = HOLIDAY_NAMES[entry.mmdd];
  if (holiday) {
    return {
      before: "You're a ",
      emphasis: "holiday baby",
      after: ` — one of the rarest days to be born, since almost no deliveries are scheduled on ${holiday}.`,
    };
  }
  const rank = entry.rank!;
  if (rank <= 121) {
    return {
      before: "That's a ",
      emphasis: "notably common",
      after: " birthday — you've got plenty of birthday twins.",
    };
  }
  if (rank <= 243) {
    return {
      before: "That's ",
      emphasis: "about average",
      after: " — your date sits right in the thick of it.",
    };
  }
  return {
    before: "That's on the ",
    emphasis: "rarer side",
    after: " — most people don't share your date.",
  };
}

function isLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}
