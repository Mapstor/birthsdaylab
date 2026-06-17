"use client";

import { useEffect, useState } from "react";
import GenResult from "@/components/gen/GenResult";
import { MAX_YEAR, MIN_YEAR } from "@/lib/generations";

type Props = {
  /** When the URL carries ?year=YYYY, the page passes the parsed value so
   *  the tool SSRs the result (crawler-correct, no flicker). */
  initialYear: number | null;
};

/**
 * Year input + gated Calculate button (T1 default — the result is hidden
 * until pressed). Differs from /leap-year (instant-on-valid) because a
 * year→generation lookup is a discrete "answer me" action, not a
 * continuous value you'd scrub.
 *
 * Deep-link ?year=YYYY pre-fills + pre-reveals the result via SSR.
 */
export default function GenTool({ initialYear }: Props) {
  const [yearInput, setYearInput] = useState<string>(
    initialYear !== null ? String(initialYear) : ""
  );
  const [resolved, setResolved] = useState<number | null>(initialYear);

  function parse(value: string): number | null {
    if (!/^\d{1,4}$/.test(value)) return null;
    const n = Number(value);
    if (!Number.isInteger(n)) return null;
    if (n < MIN_YEAR || n > MAX_YEAR) return null;
    return n;
  }

  // Keep the URL in sync after a Calculate. We only push state on
  // resolve, not on every keystroke, so back-button history stays sane.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (resolved !== null) {
      url.searchParams.set("year", String(resolved));
    } else {
      url.searchParams.delete("year");
    }
    window.history.replaceState(null, "", url.toString());
  }, [resolved]);

  const malformed = yearInput.length > 0 && parse(yearInput) === null;
  const todayYear = new Date().getUTCFullYear();
  const placeholder = String(todayYear - 30);

  return (
    <section className="container-page mt-10 sm:mt-12">
      <div className="mx-auto max-w-3xl">
        <form
          className="card p-6 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const y = parse(yearInput);
            if (y !== null) setResolved(y);
          }}
        >
          <label
            htmlFor="gen-year-input"
            className="text-xs font-semibold uppercase tracking-wider text-ink-500"
          >
            Enter your birth year
          </label>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <input
              id="gen-year-input"
              type="number"
              inputMode="numeric"
              min={MIN_YEAR}
              max={MAX_YEAR}
              step={1}
              value={yearInput}
              onChange={(e) =>
                setYearInput(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder={`e.g. ${placeholder}`}
              className="w-40 rounded-md border border-ink-200 bg-white px-3 py-3 text-2xl font-semibold tabular-nums text-ink-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
            />
            <button type="submit" className="btn-primary">
              Calculate
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-500">
            Range {MIN_YEAR}–{MAX_YEAR}. Pre-Pew naming convention starts
            in {MIN_YEAR}; McCrindle Research's most recent label
            (Generation Beta) runs through {MAX_YEAR}.
          </p>
          {malformed ? (
            <p className="mt-2 text-sm text-accent-700">
              Enter a year between {MIN_YEAR} and {MAX_YEAR}.
            </p>
          ) : null}
        </form>

        {/* Reserve space so the layout doesn't shift when the result
            mounts on Calculate. */}
        <div className="mt-6 min-h-[200px]">
          {resolved !== null ? <GenResult year={resolved} /> : null}
        </div>
      </div>
    </section>
  );
}
