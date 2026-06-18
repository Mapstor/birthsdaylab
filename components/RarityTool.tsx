"use client";

import { useMemo, useState } from "react";
import {
  MONTH_DAYS,
  MONTH_NAMES,
  formatMMDD,
  isValidYear,
  lookupByMMDD,
} from "@/lib/rarity";
import { SITE_URL } from "@/lib/constants";
import ResultBlock from "./ResultBlock";

type FormState = { month: number; day: number; year: string };

type InitialResult = {
  month: number;
  day: number;
  year: number | null;
} | null;

export default function RarityTool({
  initialResult = null,
}: {
  initialResult?: InitialResult;
}) {
  const [form, setForm] = useState<FormState>({
    month: initialResult?.month ?? 9,
    day: initialResult?.day ?? 9,
    year:
      initialResult?.year !== null && initialResult?.year !== undefined
        ? String(initialResult.year)
        : "",
  });
  const [submitted, setSubmitted] = useState<{
    month: number;
    day: number;
    year: number | null;
  } | null>(initialResult);

  const days = useMemo(() => {
    const max = MONTH_DAYS[form.month - 1];
    return Array.from({ length: max }, (_, i) => i + 1);
  }, [form.month]);

  const onCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const yearNum = form.year ? Number(form.year) : NaN;
    const validYear = Number.isFinite(yearNum) && isValidYear(yearNum);
    const next = {
      month: form.month,
      day: Math.min(form.day, MONTH_DAYS[form.month - 1]),
      year: validYear ? yearNum : null,
    };
    setSubmitted(next);

    // Update URL without polluting history
    const mmdd = formatMMDD(next.month, next.day);
    const qs = new URLSearchParams({ d: mmdd });
    if (next.year !== null) qs.set("y", String(next.year));
    const newUrl = `${window.location.pathname}?${qs.toString()}`;
    window.history.replaceState({}, "", newUrl);

    // Scroll into view
    requestAnimationFrame(() => {
      document
        .getElementById("rarity-result")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const submittedMmdd = submitted
    ? formatMMDD(submitted.month, submitted.day)
    : null;
  const entry = submittedMmdd ? lookupByMMDD(submittedMmdd) ?? null : null;
  const shareUrl = submitted
    ? `${SITE_URL}/?d=${submittedMmdd}${submitted.year !== null ? `&y=${submitted.year}` : ""}`
    : `${SITE_URL}/`;

  return (
    <section
      aria-labelledby="tool-h"
      className="container-page mt-10 sm:mt-14"
    >
      <div className="mx-auto max-w-3xl">
        <form
          onSubmit={onCalculate}
          className="card p-6 sm:p-8 shadow-toolPanel ring-1 ring-ink-100"
        >
          <h2
            id="tool-h"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-950"
          >
            Enter your birthday
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            We'll rank it against the other 365 dates of the year — with
            February 29 set apart as the 366th — using{" "}
            <strong className="font-semibold text-ink-700">
              85.4 million U.S. births
            </strong>
            , the most complete public record of when Americans are born by
            date (CDC/NCHS + SSA via FiveThirtyEight, 1994–2014). Year is
            optional, used only for the weekday.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="month" className="field-label">
                Month
              </label>
              <select
                id="month"
                name="month"
                value={form.month}
                onChange={(e) =>
                  setForm((f) => ({ ...f, month: Number(e.target.value) }))
                }
                className="select-field"
              >
                {MONTH_NAMES.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="day" className="field-label">
                Day
              </label>
              <select
                id="day"
                name="day"
                value={Math.min(form.day, MONTH_DAYS[form.month - 1])}
                onChange={(e) =>
                  setForm((f) => ({ ...f, day: Number(e.target.value) }))
                }
                className="select-field"
              >
                {days.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="year" className="field-label">
                Year{" "}
                <span className="font-normal text-ink-500">(optional)</span>
              </label>
              <input
                id="year"
                name="year"
                type="text"
                inputMode="numeric"
                pattern="\d{4}"
                maxLength={4}
                placeholder="1990"
                value={form.year}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    year: e.target.value.replace(/[^0-9]/g, "").slice(0, 4),
                  }))
                }
                className="select-field"
              />
            </div>
          </div>

          <div className="mt-6">
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Calculate rarity
            </button>
          </div>
        </form>

        {/* Reserved result container — min-height keeps the page from jumping
            on first reveal (CLS = 0). */}
        <div
          id="rarity-result"
          aria-live="polite"
          aria-atomic="true"
          className="min-h-[120px]"
        >
          {entry && submitted ? (
            <ResultBlock
              entry={entry}
              year={submitted.year}
              shareUrl={shareUrl}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
