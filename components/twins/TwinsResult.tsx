"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CountUp from "@/components/anim/CountUp";
import TwinsScaleSVG from "@/components/twins/TwinsScaleSVG";
import DateComparisonSVG from "@/components/twins/DateComparisonSVG";
import { computeTwinsForDate, formatApprox } from "@/lib/twins";
import { formatLongDate } from "@/lib/rarity";

type Props = {
  month: number;
  day: number;
};

/**
 * Result reveal — runs once the user has pressed Calculate (or the page
 * is SSR-rendered with ?d=). Headline numbers count up to the
 * date-scaled estimates; the date-frequency multiplier is shown
 * honestly; Feb 29 swaps in the leapling framing + the /leap-year link.
 */
export default function TwinsResult({ month, day }: Props) {
  const result = computeTwinsForDate(month, day);
  const [trigger, setTrigger] = useState(false);

  useEffect(() => {
    // Fire the count-up after first paint.
    const id = requestAnimationFrame(() => setTrigger(true));
    return () => cancelAnimationFrame(id);
  }, [month, day]);

  if (!result) {
    return (
      <div className="card p-6 sm:p-8">
        <p className="text-base text-ink-700">
          That date isn't in our records — try a valid month/day.
        </p>
      </div>
    );
  }

  const longDate = formatLongDate(month, day);
  const pctVsAvg = Math.round((result.multiplier - 1) * 100);

  return (
    <div className="card p-6 sm:p-8 space-y-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        Result for {longDate}
      </p>

      {result.isLeap ? (
        <p className="text-3xl sm:text-4xl font-semibold leading-tight text-ink-950">
          About{" "}
          <span className="text-accent-600 tabular-nums">
            <CountUp
              to={result.worldwide}
              trigger={trigger}
              format={(n) => formatApprox(n)}
            />
          </span>{" "}
          leaplings worldwide share your birthday.
        </p>
      ) : (
        <p className="text-3xl sm:text-4xl font-semibold leading-tight text-ink-950">
          About{" "}
          <span className="text-accent-600 tabular-nums">
            <CountUp
              to={result.worldwide}
              trigger={trigger}
              format={(n) => formatApprox(n)}
            />
          </span>{" "}
          people worldwide share your birthday.
        </p>
      )}

      <ul className="grid gap-3 text-sm text-ink-800 sm:grid-cols-2">
        <li className="rounded-md border border-ink-100 bg-ink-50/60 px-3 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            United States
          </p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-ink-950">
            <CountUp
              to={result.us}
              trigger={trigger}
              format={(n) => formatApprox(n)}
            />
          </p>
          <p className="mt-1 text-xs text-ink-500">
            {result.isLeap
              ? "Estimated leaplings, U.S. share"
              : "Estimated twins"}
          </p>
        </li>
        <li className="rounded-md border border-ink-100 bg-ink-50/60 px-3 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Born today (same age)
          </p>
          <p className="mt-1 text-xl font-semibold tabular-nums text-ink-950">
            ~{result.exactDayUs.toLocaleString()}/day · U.S.
          </p>
          <p className="mt-1 text-xs text-ink-500">
            ~{(result.exactDayWorld / 1000).toFixed(0)}k/day worldwide
          </p>
        </li>
      </ul>

      {result.isLeap ? (
        <p className="rounded-md bg-ink-50 px-4 py-3 text-sm text-ink-700">
          February 29 occurs once every four years, so leaplings number
          only about 5 million worldwide — roughly a quarter of a normal
          date's count. See{" "}
          <Link
            href="/leap-year"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            the Leap Year Calculator
          </Link>{" "}
          for the 1-in-1,461 math.
        </p>
      ) : (
        <p className="rounded-md bg-ink-50 px-4 py-3 text-sm text-ink-700">
          {longDate} is{" "}
          {pctVsAvg === 0 ? (
            <strong>about average</strong>
          ) : pctVsAvg > 0 ? (
            <>
              <strong>{pctVsAvg}% above</strong> the average U.S. day
            </>
          ) : (
            <>
              <strong>{Math.abs(pctVsAvg)}% below</strong> the average U.S. day
            </>
          )}{" "}
          {result.rank !== null ? (
            <>
              — it ranks <strong>#{result.rank}</strong> of 365 in
              frequency.
            </>
          ) : (
            "."
          )}{" "}
          See{" "}
          <Link
            href="/"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            the Birthday Rarity Calculator
          </Link>{" "}
          for the day-level rankings.
        </p>
      )}

      <TwinsScaleSVG result={result} />

      {result.isLeap ? (
        <p className="rounded-md border border-accent-200 bg-accent-50/60 px-4 py-3 text-sm text-ink-700">
          The standard date-frequency comparison doesn't apply to
          February 29 — the calendar-occurrence rate (once every four
          years) dominates over any natural-distribution effect. The{" "}
          <Link
            href="/leap-year"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            Leap Year Calculator
          </Link>{" "}
          carries the 1-in-1,461 figure.
        </p>
      ) : (
        <DateComparisonSVG userDate={{ month, day, result }} />
      )}

      <div className="border-t border-ink-100 pt-4 text-sm text-ink-600">
        <p>
          Want the odds you'll actually meet one? You'd need about{" "}
          <strong>253 people</strong> for a 50% chance — but in a room
          of just 23 there's already a 50.7% chance two people share a
          birthday (
          <Link
            href="/birthday-paradox"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            the Birthday Paradox
          </Link>
          ).
        </p>
      </div>
    </div>
  );
}
