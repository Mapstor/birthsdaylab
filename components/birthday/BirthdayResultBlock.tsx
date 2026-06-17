"use client";

import Link from "next/link";
import Countdown from "@/components/countdown/Countdown";
import YearProgressRingSVG from "@/components/birthday/YearProgressRingSVG";
import {
  ageOnNextBirthday,
  breakdownToTarget,
  formatLongDateFromMs,
  formatLongWeekdayFromMs,
  formatShortDate,
  type LeaplingMode,
  nextBirthdayTargetMs,
  ordinalSuffix,
  previousBirthdayMs,
} from "@/lib/countdown";

type Props = {
  month: number;
  day: number;
  year: number | null;
  leaplingMode: LeaplingMode;
  setLeaplingMode: (m: LeaplingMode) => void;
  /** Today's `Date.now()` snapshot from the page SSR. Hydration re-reads
   *  Date.now() for the live ticker but the surrounding labels stay anchored
   *  to the SSR snapshot to avoid a hydration flicker. */
  ssrNowMs: number;
};

const LEAPLING_OPTIONS: { value: LeaplingMode; label: string }[] = [
  { value: "next-leap", label: "Next Feb 29 (2028)" },
  { value: "feb-28", label: "Feb 28 (observed)" },
  { value: "mar-1", label: "Mar 1 (observed)" },
];

/**
 * The result block — visible whenever a valid month + day are entered.
 *
 * Renders:
 *   - live <Countdown> to the next birthday (UTC midnight on the target)
 *   - next birthday's full date + weekday
 *   - age the user will turn (only if birth year provided)
 *   - YearProgressRingSVG showing fraction through the personal year
 *   - leapling-mode toggle (only for Feb 29 in a non-leap calendar year)
 *
 * One Countdown instance, one ring — never a second instance on the page.
 */
export default function BirthdayResultBlock({
  month,
  day,
  year,
  leaplingMode,
  setLeaplingMode,
  ssrNowMs,
}: Props) {
  const isLeapling = month === 2 && day === 29;
  const showLeaplingToggle = isLeapling && !isLeapYearLocal(new Date(ssrNowMs).getUTCFullYear());

  const targetMs = nextBirthdayTargetMs(month, day, ssrNowMs, leaplingMode);
  const prevMs = previousBirthdayMs(month, day, ssrNowMs, leaplingMode);
  const initial = breakdownToTarget(ssrNowMs, targetMs);

  const longDate = formatLongDateFromMs(targetMs);
  const weekday = formatLongWeekdayFromMs(targetMs);
  const short = formatShortDate(month, day);

  const age = year ? ageOnNextBirthday(year, targetMs) : null;

  // Fraction of personal year elapsed.
  const totalMs = targetMs - prevMs;
  const elapsedMs = ssrNowMs - prevMs;
  const fraction = totalMs > 0 ? elapsedMs / totalMs : 0;
  const pct = Math.round(fraction * 100);

  const heading = `Time until ${
    age !== null ? `your ${age}${ordinalSuffix(age)} birthday` : "your next birthday"
  }`;
  const staticLabel = `Your next birthday is ${longDate}, ${initial.days.toLocaleString()} days away.`;

  return (
    <div className="card p-6 sm:p-8 space-y-5">
      <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
            Your next birthday
          </p>
          <p className="mt-1 text-3xl sm:text-4xl font-semibold text-ink-950 leading-tight">
            {longDate}
          </p>
          <p className="mt-1 text-base text-ink-700">
            That's a <strong>{weekday}</strong>
            {age !== null ? (
              <>
                . You'll turn{" "}
                <strong className="tabular-nums">{age}</strong>.
              </>
            ) : (
              "."
            )}
          </p>
        </div>
        <YearProgressRingSVG
          fraction={fraction}
          centerLabel={`${pct}%`}
          centerSubLabel="through your year"
        />
      </div>

      {showLeaplingToggle ? (
        <fieldset className="m-0 border-0 p-0">
          <legend className="text-xs font-semibold uppercase tracking-wider text-ink-500">
            Leap-day birthday — count to
          </legend>
          <div className="mt-2 inline-flex flex-wrap items-center gap-1 rounded-md border border-ink-100 bg-ink-50/60 p-1">
            {LEAPLING_OPTIONS.map((opt) => {
              const isActive = leaplingMode === opt.value;
              return (
                <label
                  key={opt.value}
                  className={`relative inline-flex h-10 cursor-pointer items-center justify-center rounded px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white text-ink-900 shadow-sm"
                      : "text-ink-600 hover:text-ink-900"
                  }`}
                >
                  <input
                    type="radio"
                    name="leapling-mode"
                    value={opt.value}
                    checked={isActive}
                    onChange={() => setLeaplingMode(opt.value)}
                    className="peer absolute h-0 w-0 opacity-0"
                  />
                  <span className="rounded-sm px-1 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-500">
                    {opt.label}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-ink-500">
            Leaplings often celebrate on Feb 28 or Mar 1 in common years — see{" "}
            <Link
              href="/leap-year"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Leap Year Calculator
            </Link>{" "}
            for the math.
          </p>
        </fieldset>
      ) : null}

      <Countdown
        targetMs={targetMs}
        initial={initial}
        heading={heading}
        staticLabel={staticLabel}
      />
    </div>
  );
}

function isLeapYearLocal(year: number): boolean {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}
