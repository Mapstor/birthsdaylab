"use client";

import { useMemo, useState } from "react";
import {
  COHORT_MIN_BIRTH_YEAR,
  COHORT_REFERENCE_YEAR,
  LIFE,
  cohortSurvivalFraction,
} from "@/lib/lifeExpectancy";

type Props = { className?: string };

/**
 * Cohort-survival picker for /birthday-twins §5.
 *
 * Non-morbid framing throughout: "X% estimated alive today" / "still
 * living" / "remaining cohort". The forbidden-phrase grep on the
 * rendered section must return 0 hits for "have died", "died by",
 * "are gone", "lost cohort" — same standard as /age-calculator.
 *
 * Reference year is COHORT_REFERENCE_YEAR (2026 at time of build);
 * data is the SSA 2023 period life table already vendored for
 * /age-calculator. Sex-combined 50/50 average. Period basis means the
 * estimate OVER-estimates mortality for older birth years; true cohort
 * survival is somewhat higher.
 *
 * Year range: [COHORT_MIN_BIRTH_YEAR, COHORT_REFERENCE_YEAR]. Out-of-range
 * input clamps gracefully — older than 1920 is rendered as "at the
 * table's cap; true survival is somewhat higher than this period estimate"
 * (the period table peaks at age 100 = ~2% survival).
 */
export default function CohortSurvivalPicker({ className }: Props) {
  const maxYear = COHORT_REFERENCE_YEAR;
  const [yearInput, setYearInput] = useState<string>("1990");

  const parsed = useMemo(() => {
    const n = Number(yearInput);
    if (!Number.isFinite(n) || !Number.isInteger(n)) {
      return { valid: false as const };
    }
    const year = n;
    const clampedYear = Math.max(
      COHORT_MIN_BIRTH_YEAR,
      Math.min(maxYear, year)
    );
    const wasClamped = clampedYear !== year;
    const age = maxYear - clampedYear;
    const fraction = cohortSurvivalFraction(clampedYear);
    const pct = fraction * 100;
    return {
      valid: true as const,
      enteredYear: year,
      year: clampedYear,
      wasClamped,
      age,
      pct,
    };
  }, [yearInput, maxYear]);

  // Reference table — picked to span the curve at recognizable decade
  // markers. Recomputed at render time so it always tracks the SSA
  // table (the underlying numbers update with each table refresh).
  const REFERENCE_YEARS = [1950, 1970, 1990, 2000, 2010] as const;
  const referenceRows = REFERENCE_YEARS.map((y) => ({
    year: y,
    age: maxYear - y,
    pct: cohortSurvivalFraction(y) * 100,
  }));

  return (
    <div className={className}>
      {/* Picker */}
      <div className="rounded-xl border border-ink-100 bg-white p-4 sm:p-5">
        <label className="text-sm font-semibold text-ink-900">
          Pick a birth year (between {COHORT_MIN_BIRTH_YEAR} and {maxYear})
        </label>
        <div className="mt-2 flex items-center gap-3">
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            value={yearInput}
            onChange={(e) => setYearInput(e.target.value)}
            className="w-28 rounded-lg border border-ink-300 px-3 py-2 text-base font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label="Birth year"
            placeholder="e.g. 1985"
          />
          <span className="text-sm text-ink-600">
            (reference year: {maxYear})
          </span>
        </div>

        <div
          aria-live="polite"
          className="mt-4 min-h-[3.5rem] text-base"
        >
          {parsed.valid ? (
            parsed.age === 0 ? (
              <p>
                For someone born in{" "}
                <strong>{parsed.year}</strong> (reference age 0):
                roughly <strong>100%</strong> of the cohort is still
                living — newborns have only just entered the table.
              </p>
            ) : (
              <p>
                Of everyone born on your exact date in{" "}
                <strong>{parsed.year}</strong> in the U.S. (reference
                age {parsed.age}), an estimated{" "}
                <strong>{parsed.pct.toFixed(1)}%</strong> of the
                original cohort are alive today — a sex-combined
                population average from the SSA 2023 period life
                table.
                {parsed.wasClamped &&
                parsed.enteredYear < COHORT_MIN_BIRTH_YEAR ? (
                  <>
                    {" "}
                    (Years before {COHORT_MIN_BIRTH_YEAR} are clamped
                    to the table's cap at age 100 — true cohort
                    survival is somewhat higher than this period
                    estimate.)
                  </>
                ) : null}
                {parsed.wasClamped && parsed.enteredYear > maxYear ? (
                  <>
                    {" "}
                    (Years after {maxYear} are clamped to the
                    reference year, age 0.)
                  </>
                ) : null}
              </p>
            )
          ) : (
            <p className="text-ink-500">
              Enter a year between {COHORT_MIN_BIRTH_YEAR} and {maxYear}.
            </p>
          )}
        </div>
      </div>

      {/* Reference table — always visible so the curve is legible without
          interaction (citable content, like the paradox's n=1..100 table). */}
      <div className="mt-6">
        <p className="text-sm font-semibold text-ink-900">
          Reference points across the curve
        </p>
        <div className="mt-2 overflow-x-auto">
          <table className="data-table">
            <caption className="sr-only">
              Estimated share of an original U.S. cohort still alive in{" "}
              {maxYear}, at five reference birth years, from the SSA
              2023 period life table.
            </caption>
            <thead>
              <tr>
                <th>Birth year</th>
                <th className="text-right">Age in {maxYear}</th>
                <th className="text-right">Estimated alive today</th>
              </tr>
            </thead>
            <tbody>
              {referenceRows.map((r) => (
                <tr key={r.year}>
                  <td className="tabular-nums">{r.year}</td>
                  <td className="text-right tabular-nums">{r.age}</td>
                  <td className="text-right tabular-nums">
                    {r.pct.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-500">
          Sex-combined population average from the SSA 2023 period life
          table (the same data set used by the Age Calculator's full
          survivor curve, see below). Period-basis caveat in the prose
          above.
        </p>
      </div>
    </div>
  );
}
