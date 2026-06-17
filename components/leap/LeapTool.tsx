"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import LeapCountdown from "@/components/leap/LeapCountdown";
import {
  branchExplanation,
  feb29CountSince,
  feb29MsForYear,
  isLeapYear,
  leapRuleBranch,
  leaplingAge,
  nextLeapYear,
  previousLeapYear,
  MAX_YEAR,
  MIN_YEAR,
  upcomingLeapYears,
} from "@/lib/leap";
import { NEXT_LEAP_TARGET_MS } from "@/lib/constants";

type CountdownInitial = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type Props = {
  countdownInitial: CountdownInitial;
  countdownTargetLabel: string;
  /** When the URL carries ?year=YYYY, the page passes the parsed value so
   *  the tool SSRs the check-mode result (crawler-correct, no flicker). */
  initialYear: number | null;
};

const UPCOMING_COUNT = 6;

export default function LeapTool({
  countdownInitial,
  countdownTargetLabel,
  initialYear,
}: Props) {
  const [mode, setMode] = useState<"next" | "check">(
    initialYear !== null ? "check" : "next"
  );
  const [yearInput, setYearInput] = useState<string>(
    initialYear !== null ? String(initialYear) : ""
  );

  // When the input flips back to "next" mode (or to a blank year), clear
  // any stale URL state on the next user interaction. We don't push history
  // entries on every keystroke — only on Calculate / mode-switch.
  function syncUrl(nextMode: "next" | "check", year: string | null) {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (nextMode === "check" && year && /^\d{1,4}$/.test(year)) {
      url.searchParams.set("year", year);
    } else {
      url.searchParams.delete("year");
    }
    window.history.replaceState(null, "", url.toString());
  }

  const parsedYear = useMemo(() => {
    if (!/^\d{1,4}$/.test(yearInput)) return null;
    const n = Number(yearInput);
    if (!Number.isInteger(n)) return null;
    if (n < MIN_YEAR || n > MAX_YEAR) return null;
    return n;
  }, [yearInput]);

  // Instant-on-valid-year update of the URL (kept idempotent — replaceState
  // doesn't push history).
  useEffect(() => {
    if (mode !== "check") return;
    if (parsedYear !== null) syncUrl("check", String(parsedYear));
  }, [mode, parsedYear]);

  return (
    <section className="container-page mt-10 sm:mt-12">
      <div className="mx-auto max-w-3xl">
        <fieldset className="m-0 border-0 p-0">
          <legend className="sr-only">Leap-year tool mode</legend>
          <div
            className="inline-flex items-center gap-1 rounded-md border border-ink-100 bg-ink-50/60 p-1"
            role="group"
            aria-label="Choose the leap-year tool mode"
          >
            {(["next", "check"] as const).map((m) => {
              const isActive = mode === m;
              return (
                <label
                  key={m}
                  className={`relative inline-flex h-11 min-w-[156px] cursor-pointer items-center justify-center rounded px-4 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white text-ink-900 shadow-sm"
                      : "text-ink-600 hover:text-ink-900"
                  }`}
                >
                  <input
                    type="radio"
                    name="leap-mode"
                    value={m}
                    checked={isActive}
                    onChange={() => {
                      setMode(m);
                      if (m === "next") syncUrl("next", null);
                    }}
                    className="peer absolute h-0 w-0 opacity-0"
                  />
                  <span className="rounded-sm px-1 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-500">
                    {m === "next" ? "Next leap year" : "Check a year"}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {mode === "next" ? (
          <NextMode
            countdownInitial={countdownInitial}
            countdownTargetLabel={countdownTargetLabel}
          />
        ) : (
          <CheckMode
            yearInput={yearInput}
            setYearInput={setYearInput}
            parsedYear={parsedYear}
            syncUrl={syncUrl}
          />
        )}
      </div>
    </section>
  );
}

function NextMode({
  countdownInitial,
  countdownTargetLabel,
}: {
  countdownInitial: CountdownInitial;
  countdownTargetLabel: string;
}) {
  const nextYear = nextLeapYear(new Date().getUTCFullYear() - 1); // robust even at Jan 1
  const upcoming = upcomingLeapYears(nextYear, UPCOMING_COUNT);
  return (
    <div className="mt-6 card p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        The next leap year is
      </p>
      <p className="mt-1 text-5xl sm:text-6xl font-semibold tabular-nums text-ink-950 leading-none">
        {upcoming[0]}
      </p>
      <p className="mt-3 text-base text-ink-700">
        The next February 29 is{" "}
        <strong>{countdownTargetLabel}</strong>.
      </p>

      <LeapCountdown
        initial={countdownInitial}
        targetLabel={countdownTargetLabel}
      />

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
          Upcoming leap years
        </p>
        <ul className="mt-2 flex flex-wrap gap-2 text-sm">
          {upcoming.map((y) => (
            <li
              key={y}
              className="rounded-md bg-ink-50 px-3 py-1 font-medium tabular-nums text-ink-800"
            >
              {y}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CheckMode({
  yearInput,
  setYearInput,
  parsedYear,
  syncUrl,
}: {
  yearInput: string;
  setYearInput: (v: string) => void;
  parsedYear: number | null;
  syncUrl: (mode: "next" | "check", year: string | null) => void;
}) {
  const malformed = yearInput.length > 0 && parsedYear === null;
  return (
    <div className="mt-6">
      <form
        className="card p-6 sm:p-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (parsedYear !== null) syncUrl("check", String(parsedYear));
        }}
      >
        <label
          htmlFor="leap-year-input"
          className="text-xs font-semibold uppercase tracking-wider text-ink-500"
        >
          Enter a year
        </label>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <input
            id="leap-year-input"
            type="number"
            inputMode="numeric"
            min={MIN_YEAR}
            max={MAX_YEAR}
            step={1}
            value={yearInput}
            onChange={(e) => setYearInput(e.target.value.replace(/[^\d]/g, ""))}
            placeholder="e.g. 2028"
            className="w-40 rounded-md border border-ink-200 bg-white px-3 py-3 text-2xl font-semibold tabular-nums text-ink-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
          />
          <button type="submit" className="btn-primary">
            Calculate
          </button>
        </div>
        <p className="mt-2 text-xs text-ink-500">
          Range {MIN_YEAR}–{MAX_YEAR}. The Gregorian calendar began in
          October 1582; pre-{MIN_YEAR} years used the Julian rule (every
          four years, no century exception).
        </p>
        {malformed ? (
          <p className="mt-2 text-sm text-accent-700">
            Enter a year between {MIN_YEAR} and {MAX_YEAR}.
          </p>
        ) : null}
      </form>

      <div className="mt-6 min-h-[140px]">
        {parsedYear !== null ? <CheckResult year={parsedYear} /> : null}
      </div>
    </div>
  );
}

function CheckResult({ year }: { year: number }) {
  const leap = isLeapYear(year);
  const branch = leapRuleBranch(year);
  const explanation = branchExplanation(branch, year);
  const nowMs = Date.now();
  const isPast = year < new Date(nowMs).getUTCFullYear();
  const isFuture = !isPast && feb29MsForYear(year) > nowMs;
  const next = nextLeapYear(year);
  const prev = previousLeapYear(year);

  // Future-leap mini countdown — STATIC day count (not a second live ticker).
  let futureDays = 0;
  if (leap && isFuture) {
    const target = feb29MsForYear(year);
    futureDays = Math.max(0, Math.ceil((target - nowMs) / 86_400_000));
  }

  return (
    <div className="card p-6 sm:p-8 space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        Result for {year}
      </p>
      <p className="text-4xl sm:text-5xl font-semibold leading-tight text-ink-950">
        {year}{" "}
        <span className={leap ? "text-accent-600" : "text-ink-600"}>
          {leap ? "IS" : "is NOT"}
        </span>{" "}
        a leap year
      </p>
      <p className="text-base text-ink-700">{explanation}</p>

      {leap && isPast ? (
        <LeaplingBlock birthYear={year} nowMs={nowMs} />
      ) : null}
      {leap && isFuture ? (
        <p className="rounded-md bg-ink-50 px-4 py-3 text-sm text-ink-700">
          February 29, {year} is about{" "}
          <strong className="tabular-nums">
            {futureDays.toLocaleString()}
          </strong>{" "}
          days away.
        </p>
      ) : null}
      {!leap ? (
        <p className="rounded-md bg-ink-50 px-4 py-3 text-sm text-ink-700">
          The previous leap year was{" "}
          <strong className="tabular-nums">{prev}</strong>; the next is{" "}
          <strong className="tabular-nums">{next}</strong>.
        </p>
      ) : null}

      <ProfileMesh year={year} leap={leap} />
    </div>
  );
}

function LeaplingBlock({
  birthYear,
  nowMs,
}: {
  birthYear: number;
  nowMs: number;
}) {
  const count = feb29CountSince(birthYear, nowMs);
  const age = leaplingAge(birthYear, nowMs);
  const nextFeb29 = nextLeapYear(birthYear);
  return (
    <div className="rounded-md bg-accent-100/40 px-4 py-4 text-sm text-ink-800">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-600">
        If you were born on Feb 29, {birthYear}
      </p>
      <ul className="mt-2 space-y-1">
        <li>
          You have lived through{" "}
          <strong className="tabular-nums">{count}</strong> actual February
          29s.
        </li>
        <li>
          Your real age is{" "}
          <strong className="tabular-nums">{age}</strong>, but you've only
          had a "real" birthday on a leap day{" "}
          <strong className="tabular-nums">{count}</strong> times — about
          one every four years.
        </li>
        <li>
          The next Feb 29 falls in{" "}
          <strong className="tabular-nums">{nextLeapYear(new Date(nowMs).getUTCFullYear() - 1)}</strong>
          . In common years, leaplings typically celebrate on Feb 28 or
          Mar 1 — see{" "}
          <Link
            href={`/age-calculator?dob=${birthYear}-02-29`}
            className="underline decoration-ink-300 hover:decoration-ink-700"
          >
            the Age Calculator
          </Link>{" "}
          for the exact-age + jurisdiction notes.
        </li>
      </ul>
    </div>
  );
}

function ProfileMesh({ year, leap }: { year: number; leap: boolean }) {
  return (
    <div className="mt-4 border-t border-ink-100 pt-4 text-sm text-ink-600">
      <p>
        See how a Feb 29 birthday ranks on the{" "}
        <Link
          href="/"
          className="underline decoration-ink-300 hover:decoration-ink-700"
        >
          Birthday Rarity Calculator
        </Link>
        {leap ? (
          <>
            , or check the exact age for a{" "}
            <Link
              href={`/age-calculator?dob=${year}-02-29`}
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Feb 29, {year} birth date
            </Link>
            .
          </>
        ) : (
          <>
            . The rarity tool also handles any other date in {year}.
          </>
        )}
      </p>
    </div>
  );
}
