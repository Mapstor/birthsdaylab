"use client";

import { useEffect, useState } from "react";
import LifeExpectancyCurveSVG from "./LifeExpectancyCurveSVG";
import AgeUnitsBarsSVG from "./AgeUnitsBarsSVG";
import SecondsAliveTicker from "./SecondsAliveTicker";
import CountUp from "@/components/anim/CountUp";
import {
  type DateParts,
  daysAlive,
  exactAge,
  formatHumanDate,
  generationFor,
  isLeapYear,
  nextBirthday,
  toUTCms,
  weekdayName,
} from "@/lib/age";
import { lookupLifeRow } from "@/lib/lifeExpectancy";
import Link from "next/link";

type Props = {
  dob: DateParts;
  asOf: DateParts;
  emphasis: "both" | "male" | "female";
  shareUrl: string;
};

export default function AgeResultBlock({ dob, asOf, emphasis, shareUrl }: Props) {
  const age = exactAge(dob, asOf);
  const totalDays = daysAlive(dob, asOf);
  const totalMonths = age.years * 12 + age.months;
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  // SSR-computed seconds since DOB midnight (UTC). Floored so the
  // hydration hand-off doesn't visibly tick.
  const initialSecondsAlive = Math.floor(
    (Date.now() - toUTCms(dob)) / 1000
  );

  // Count-up trigger: one frame after mount so SSR HTML carries the
  // final values for crawlers and the CountUp eases up on hydration.
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const r = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(r);
  }, []);
  const next = nextBirthday(dob, asOf);
  const weekday = weekdayName(dob);
  const isFeb29 = dob.month === 2 && dob.day === 29;
  const gen = generationFor(dob.year);

  const { row, capped } = lookupLifeRow(age.years);
  // Per [[feedback-life-expectancy-framing]]: remaining-years primary at
  // 1-decimal precision; projected total age rounded to whole numbers
  // (decimals imply false personal-forecast precision).
  const projectedMale = Math.round(age.years + row.maleLE);
  const projectedFemale = Math.round(age.years + row.femaleLE);

  return (
    <div className="mt-8 space-y-10" data-result="true">
      {/* Headline */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
          You are
        </p>
        <p className="mt-1 text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-ink-950">
          <span className="text-accent tabular-nums">
            <CountUp to={age.years} trigger={revealed} />
          </span>{" "}
          years,{" "}
          <span className="text-accent tabular-nums">
            <CountUp to={age.months} trigger={revealed} />
          </span>{" "}
          months, and{" "}
          <span className="text-accent tabular-nums">
            <CountUp to={age.days} trigger={revealed} />
          </span>{" "}
          days old.
        </p>
        <p className="mt-3 text-base sm:text-lg text-ink-700 max-w-2xl">
          Born <strong>{formatHumanDate(dob)}</strong> ({weekday}), as of{" "}
          <strong>{formatHumanDate(asOf)}</strong>. That's{" "}
          <strong className="tabular-nums">
            <CountUp to={totalDays} trigger={revealed} />
          </strong>{" "}
          days,{" "}
          <strong className="tabular-nums">
            <CountUp to={totalHours} trigger={revealed} />
          </strong>{" "}
          hours,{" "}
          <strong className="tabular-nums">
            <CountUp to={totalMinutes} trigger={revealed} />
          </strong>{" "}
          minutes since midnight on your birthday (UTC).
        </p>
        {isFeb29 && (
          <p className="mt-3 text-sm rounded-md border border-accent-300/60 bg-accent-100/40 px-3 py-2 text-ink-800">
            <strong>Leap-day birthday.</strong> February 29 lands once every
            four years. You age normally; whether February 28 or March 1
            counts as your legal birthday in common years varies by
            jurisdiction.
          </p>
        )}
      </div>

      {/* Live signature element — seconds-alive ticker */}
      <SecondsAliveTicker dob={dob} initialSeconds={initialSecondsAlive} />

      {/* Units bars */}
      <div className="card p-4 sm:p-6">
        <h3 className="h3-sub mb-3">Your age in different units</h3>
        <AgeUnitsBarsSVG
          years={age.years}
          months={totalMonths}
          weeks={totalWeeks}
          days={totalDays}
          hours={totalHours}
          minutes={totalMinutes}
        />
        <div className="overflow-x-auto mt-4">
          <table className="data-table">
            <thead>
              <tr>
                <th>Unit</th>
                <th className="text-right">Exact</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-accent-100/60 ring-1 ring-accent-300/60">
                <td className="font-semibold">
                  <span aria-hidden className="mr-1.5">▸</span>Years / months / days
                </td>
                <td className="text-right tabular-nums">
                  <CountUp to={age.years} trigger={revealed} /> /{" "}
                  <CountUp to={age.months} trigger={revealed} /> /{" "}
                  <CountUp to={age.days} trigger={revealed} />
                </td>
              </tr>
              <tr>
                <td>Total months alive</td>
                <td className="text-right tabular-nums">
                  <CountUp to={totalMonths} trigger={revealed} />
                </td>
              </tr>
              <tr>
                <td>Total weeks alive</td>
                <td className="text-right tabular-nums">
                  <CountUp to={totalWeeks} trigger={revealed} />
                </td>
              </tr>
              <tr>
                <td>Total days alive</td>
                <td className="text-right tabular-nums">
                  <CountUp to={totalDays} trigger={revealed} />
                </td>
              </tr>
              <tr>
                <td>Total hours alive</td>
                <td className="text-right tabular-nums">
                  <CountUp to={totalHours} trigger={revealed} />
                </td>
              </tr>
              <tr>
                <td>Total minutes alive</td>
                <td className="text-right tabular-nums">
                  <CountUp to={totalMinutes} trigger={revealed} />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-500">
          Day counts are midnight-to-midnight (UTC); hour and minute totals
          don't adjust for time of birth or daylight-saving transitions.
        </p>
      </div>

      {/* Next birthday + weekday + generation */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="card p-4 sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Next birthday
          </p>
          <p className="mt-1 text-2xl font-semibold text-ink-950 tabular-nums">
            {next.daysUntil} {next.daysUntil === 1 ? "day" : "days"}
          </p>
          <p className="mt-2 text-sm text-ink-700">
            {formatHumanDate(next.date)}, a {next.weekday}.
            {isFeb29 && (
              <span>
                {" "}
                That's the next calendar Feb 29; you'll turn{" "}
                {exactAge(dob, next.date).years} on it.
              </span>
            )}
          </p>
        </div>
        <div className="card p-4 sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Day of the week you were born
          </p>
          <p className="mt-1 text-2xl font-semibold text-ink-950">{weekday}</p>
          <p className="mt-2 text-sm text-ink-700">
            See{" "}
            <Link
              href="/day-of-week-born"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Day of the Week Born
            </Link>{" "}
            for the full weekday-of-birth picture.
          </p>
        </div>
        <div className="card p-4 sm:p-6">
          <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
            Generation
          </p>
          {gen ? (
            <>
              <p className="mt-1 text-2xl font-semibold text-ink-950">
                {gen.name}
              </p>
              <p className="mt-2 text-xs text-ink-500">
                {gen.range} · source:{" "}
                <span className="font-medium text-ink-700">{gen.source}</span>
              </p>
              <p className="mt-2 text-sm text-ink-700">
                Pew defines Silent through Gen Z; McCrindle Research defines
                Gen Alpha and Beta — different sources, slightly different
                cutoffs.
              </p>
            </>
          ) : (
            <p className="mt-1 text-base text-ink-700">
              Outside published generation ranges.
            </p>
          )}
        </div>
      </div>

      {/* Life expectancy module — the discipline lives here. */}
      <div className="card p-4 sm:p-6">
        <h3 className="h3-sub mb-3">Life expectancy at your age</h3>
        <p className="prose-body">
          At <strong>{capped ? `≥${row.age}` : `age ${row.age}`}</strong>, the
          U.S. average remaining life expectancy in the 2023 SSA period table
          is:
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-accent-300/60 bg-accent-100/30 p-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Men
            </p>
            <p className="mt-1 text-2xl font-semibold text-ink-950 tabular-nums">
              +{row.maleLE.toFixed(1)} years
            </p>
            <p className="mt-1 text-sm text-ink-700">
              Projected to ~{projectedMale}
            </p>
          </div>
          <div className="rounded-xl border border-sea-300/60 bg-sea-100/40 p-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-sea-700">
              Women
            </p>
            <p className="mt-1 text-2xl font-semibold text-ink-950 tabular-nums">
              +{row.femaleLE.toFixed(1)} years
            </p>
            <p className="mt-1 text-sm text-ink-700">
              Projected to ~{projectedFemale}
            </p>
          </div>
        </div>
        <p className="mt-3 text-sm text-ink-500">
          Population averages for 2023 — not a personal prediction.
        </p>
        <div className="mt-4">
          <LifeExpectancyCurveSVG markedAge={row.age} emphasis={emphasis} />
        </div>
        <p className="mt-3 prose-body">
          A counter-intuitive point: <strong>remaining life expectancy
          rises with current age</strong>. A 65-year-old man averages about
          18 more years (a projected total around 83), well past the 75.8
          figure quoted at birth — because the at-birth figure averages in
          everyone who didn't make it to 65.
        </p>
      </div>

      {/* Profile mesh */}
      <div className="card p-4 sm:p-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-ink-500">
          Related calculations
        </p>
        <p className="mt-2 text-ink-700">
          You were born on a <strong>{weekday}</strong>; your generation is{" "}
          <strong>{gen?.name ?? "—"}</strong>; your next birthday is in{" "}
          <strong>{next.daysUntil} days</strong>. The{" "}
          <Link
            href="/"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            Birthday Rarity Calculator
          </Link>{" "}
          tells you how common your specific date is in the U.S. The{" "}
          <Link
            href="/day-of-week-born"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            Day of the Week Calculator
          </Link>{" "}
          covers the weekday-of-birth pattern in depth.{" "}
          <Link
            href="/leap-year"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            The Leap Year Calculator
          </Link>{" "}
          handles Feb 29 / leapling questions (1-in-1,461 odds, the
          century-rule twist, a live countdown to the next leap day),
          and{" "}
          <Link
            href="/generation-calculator"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            the Generation Calculator
          </Link>{" "}
          maps any birth year to its generation (Pew through Gen Z,
          McCrindle's Alpha and Beta), with the 2010–2012 overlap
          shown, and{" "}
          <Link
            href="/birthday-countdown"
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            the Birthday Countdown
          </Link>{" "}
          ticks down to your next birthday live.
        </p>
      </div>

      {/* Share */}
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
