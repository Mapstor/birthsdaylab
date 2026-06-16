"use client";

import { useState } from "react";
import {
  type DateParts,
  formatISO,
  parseISODate,
} from "@/lib/age";
import { SITE_URL } from "@/lib/constants";
import DowResultBlock from "./DowResultBlock";

type Props = {
  /** SSR-pre-computed when ?dob= is set, so the result block is in
   *  initial HTML for crawlers + AI extractors. */
  initialResult?: { dob: DateParts } | null;
  /** Server-rendered "today" cap on the date input to avoid future DOBs. */
  todayIso: string;
};

export default function DowTool({ initialResult = null, todayIso }: Props) {
  const [dobInput, setDobInput] = useState<string>(
    initialResult ? formatISO(initialResult.dob) : ""
  );
  const [submitted, setSubmitted] = useState<{ dob: DateParts } | null>(
    initialResult
  );
  const [error, setError] = useState<string | null>(null);

  const onCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    const dob = parseISODate(dobInput);
    if (!dob) {
      setError("Please enter a valid date of birth.");
      return;
    }
    setSubmitted({ dob });
    const qs = new URLSearchParams({ dob: formatISO(dob) });
    window.history.replaceState({}, "", `${window.location.pathname}?${qs.toString()}`);
    requestAnimationFrame(() => {
      document
        .getElementById("dow-result")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const shareUrl = submitted
    ? `${SITE_URL}/day-of-week-born?dob=${formatISO(submitted.dob)}`
    : `${SITE_URL}/day-of-week-born`;

  return (
    <section
      aria-labelledby="dow-tool-h"
      className="container-page mt-10 sm:mt-14"
    >
      <div className="mx-auto max-w-3xl">
        <form
          onSubmit={onCalculate}
          className="card p-6 sm:p-8 shadow-toolPanel ring-1 ring-ink-100"
        >
          <h2
            id="dow-tool-h"
            className="text-xl sm:text-2xl font-semibold tracking-tight text-ink-950"
          >
            Enter your date of birth
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            The weekday is computed locally from your date — nothing
            leaves your browser. Use any year from 1900 onward.
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label htmlFor="dob" className="field-label">
                Date of birth
              </label>
              <input
                id="dob"
                name="dob"
                type="date"
                required
                min="1900-01-01"
                max={todayIso}
                value={dobInput}
                onChange={(e) => setDobInput(e.target.value)}
                className="select-field"
              />
            </div>
            <div>
              <button type="submit" className="btn-primary w-full sm:w-auto">
                Calculate
              </button>
            </div>
          </div>
          {error && (
            <p className="mt-3 text-sm text-accent-600" role="alert">
              {error}
            </p>
          )}
        </form>

        {/* Reserved result region — min-h keeps the page from jumping. */}
        <div
          id="dow-result"
          aria-live="polite"
          aria-atomic="true"
          className="min-h-[120px]"
        >
          {submitted ? (
            <DowResultBlock dob={submitted.dob} shareUrl={shareUrl} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
