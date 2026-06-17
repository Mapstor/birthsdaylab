"use client";

import { MONTH_NAMES } from "@/lib/rarity";

type Props = {
  month: number | null;
  day: number | null;
  year: number | null;
  onMonthChange: (m: number | null) => void;
  onDayChange: (d: number | null) => void;
  onYearChange: (y: number | null) => void;
  /** When false, the year field is hidden — used on /birthday-twins where
   *  only month + day are needed. Default true (/birthday-countdown uses it). */
  showYear?: boolean;
};

const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/**
 * Birthday input — month select + day number + optional year. Two
 * separate inputs because year is genuinely optional (used for the
 * age-they'll-turn line) and `<input type="date">` would force a year
 * + behaves inconsistently on mobile.
 *
 * Feb 29 is always selectable (the day max for Feb is 29 here) so
 * leaplings can enter their date — the result block surfaces the
 * leapling-mode toggle when month=2, day=29.
 */
export default function BirthdayInput({
  month,
  day,
  year,
  onMonthChange,
  onDayChange,
  onYearChange,
  showYear = true,
}: Props) {
  const todayYear = new Date().getUTCFullYear();
  const maxDay = month === null ? 31 : DAYS_IN_MONTH[month - 1];

  return (
    <div
      className={
        showYear
          ? "grid gap-4 sm:grid-cols-[1fr_120px_140px]"
          : "grid gap-4 sm:grid-cols-[1fr_120px]"
      }
    >
      <div>
        <label
          htmlFor="bd-month"
          className="text-xs font-semibold uppercase tracking-wider text-ink-500"
        >
          Month
        </label>
        <select
          id="bd-month"
          value={month ?? ""}
          onChange={(e) => {
            const v = e.target.value === "" ? null : Number(e.target.value);
            onMonthChange(v);
            // Re-clamp day if the new month has fewer days.
            if (v !== null && day !== null && day > DAYS_IN_MONTH[v - 1]) {
              onDayChange(DAYS_IN_MONTH[v - 1]);
            }
          }}
          className="mt-2 block w-full rounded-md border border-ink-200 bg-white px-3 py-3 text-lg text-ink-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
        >
          <option value="">Select month</option>
          {MONTH_NAMES.map((m, i) => (
            <option key={m} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor="bd-day"
          className="text-xs font-semibold uppercase tracking-wider text-ink-500"
        >
          Day
        </label>
        <input
          id="bd-day"
          type="number"
          inputMode="numeric"
          min={1}
          max={maxDay}
          step={1}
          value={day ?? ""}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/[^\d]/g, "");
            if (cleaned === "") {
              onDayChange(null);
              return;
            }
            const v = Number(cleaned);
            if (Number.isInteger(v) && v >= 1 && v <= maxDay) {
              onDayChange(v);
            } else if (Number.isInteger(v) && v >= 1 && v <= 31) {
              // Tentatively accept while typing; the tool re-validates
              // before showing the result.
              onDayChange(v);
            }
          }}
          placeholder="DD"
          className="mt-2 block w-full rounded-md border border-ink-200 bg-white px-3 py-3 text-lg tabular-nums text-ink-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
        />
      </div>
      {showYear ? (
      <div>
        <label
          htmlFor="bd-year"
          className="text-xs font-semibold uppercase tracking-wider text-ink-500"
        >
          Year <span className="font-normal lowercase">(optional)</span>
        </label>
        <input
          id="bd-year"
          type="number"
          inputMode="numeric"
          min={1900}
          max={todayYear}
          step={1}
          value={year ?? ""}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/[^\d]/g, "");
            if (cleaned === "") {
              onYearChange(null);
              return;
            }
            const v = Number(cleaned);
            if (Number.isInteger(v)) onYearChange(v);
          }}
          placeholder="YYYY"
          className="mt-2 block w-full rounded-md border border-ink-200 bg-white px-3 py-3 text-lg tabular-nums text-ink-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-500"
        />
      </div>
      ) : null}
    </div>
  );
}
