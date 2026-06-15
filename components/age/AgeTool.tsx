"use client";

import { useState } from "react";
import {
  type DateParts,
  formatISO,
  parseISODate,
  todayUTC,
} from "@/lib/age";
import { SITE_URL } from "@/lib/constants";
import AgeResultBlock from "./AgeResultBlock";

type InitialResult = {
  dob: DateParts;
  asOf: DateParts;
  emphasis: "both" | "male" | "female";
} | null;

export default function AgeTool({
  initialResult = null,
  defaultAsOf,
}: {
  initialResult?: InitialResult;
  /** ISO string for today (UTC) — passed from the server so SSR and CSR
   *  agree on the default asOf and no hydration mismatch occurs. */
  defaultAsOf: string;
}) {
  const todayIso = defaultAsOf;
  const [dobInput, setDobInput] = useState<string>(
    initialResult ? formatISO(initialResult.dob) : ""
  );
  const [asOfInput, setAsOfInput] = useState<string>(
    initialResult ? formatISO(initialResult.asOf) : ""
  );
  const [emphasis, setEmphasis] = useState<"both" | "male" | "female">(
    initialResult?.emphasis ?? "both"
  );
  const [submitted, setSubmitted] = useState<InitialResult>(initialResult);
  const [error, setError] = useState<string | null>(null);

  const onCalculate = (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    const dob = parseISODate(dobInput);
    if (!dob) {
      setError("Please enter a valid date of birth.");
      return;
    }
    const asOf = parseISODate(asOfInput) ?? todayUTC();
    const dobMs = dob.year * 10000 + dob.month * 100 + dob.day;
    const asOfMs = asOf.year * 10000 + asOf.month * 100 + asOf.day;
    if (dobMs > asOfMs) {
      setError("Date of birth must be on or before the 'as of' date.");
      return;
    }
    const result = { dob, asOf, emphasis };
    setSubmitted(result);

    // Update URL without polluting history
    const qs = new URLSearchParams({ dob: formatISO(dob) });
    if (asOfInput && formatISO(asOf) !== todayIso) qs.set("asOf", formatISO(asOf));
    const newUrl = `${window.location.pathname}?${qs.toString()}`;
    window.history.replaceState({}, "", newUrl);

    requestAnimationFrame(() => {
      document
        .getElementById("age-result")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const shareUrl = submitted
    ? `${SITE_URL}/age-calculator?dob=${formatISO(submitted.dob)}${
        formatISO(submitted.asOf) !== todayIso
          ? `&asOf=${formatISO(submitted.asOf)}`
          : ""
      }`
    : `${SITE_URL}/age-calculator`;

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
            Enter your date of birth
          </h2>
          <p className="mt-1 text-sm text-ink-500">
            We compute your exact age locally — no data leaves your browser.
            "As of" defaults to today (UTC).
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
              <label htmlFor="asOf" className="field-label">
                Age at this date{" "}
                <span className="font-normal text-ink-500">(optional)</span>
              </label>
              <input
                id="asOf"
                name="asOf"
                type="date"
                min="1900-01-01"
                placeholder={todayIso}
                value={asOfInput}
                onChange={(e) => setAsOfInput(e.target.value)}
                className="select-field"
              />
            </div>
          </div>

          <fieldset className="mt-4">
            <legend className="field-label">
              Life-expectancy emphasis{" "}
              <span className="font-normal text-ink-500">(optional)</span>
            </legend>
            <div className="mt-1 flex flex-wrap gap-2 text-sm">
              {(["both", "male", "female"] as const).map((opt) => (
                <label
                  key={opt}
                  className={`cursor-pointer rounded-lg border px-3 py-2 ${
                    emphasis === opt
                      ? "border-accent bg-accent-100/60 text-ink-950"
                      : "border-ink-200 bg-white text-ink-700 hover:border-ink-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="emphasis"
                    value={opt}
                    checked={emphasis === opt}
                    onChange={() => setEmphasis(opt)}
                    className="sr-only"
                  />
                  {opt === "both" ? "Show both" : opt === "male" ? "Men" : "Women"}
                </label>
              ))}
            </div>
            <p className="mt-1 text-xs text-ink-500">
              Both life-expectancy lines are drawn either way; this only
              changes which is emphasised.
            </p>
          </fieldset>

          <div className="mt-6">
            <button type="submit" className="btn-primary w-full sm:w-auto">
              Calculate age
            </button>
            {error && (
              <p className="mt-3 text-sm text-accent-600" role="alert">
                {error}
              </p>
            )}
          </div>
        </form>

        {/* Reserved result container — min-height keeps the page from jumping
            on first reveal (CLS = 0; reveal is user-triggered so excluded
            from the CLS window anyway). */}
        <div
          id="age-result"
          aria-live="polite"
          aria-atomic="true"
          className="min-h-[120px]"
        >
          {submitted ? (
            <AgeResultBlock
              dob={submitted.dob}
              asOf={submitted.asOf}
              emphasis={submitted.emphasis}
              shareUrl={shareUrl}
            />
          ) : null}
        </div>
      </div>
    </section>
  );
}
