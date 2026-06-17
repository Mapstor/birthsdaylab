"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import BirthdayInput from "@/components/birthday/BirthdayInput";
import BirthdayResultBlock from "@/components/birthday/BirthdayResultBlock";
import type { LeaplingMode } from "@/lib/countdown";

const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

type Props = {
  /** SSR-parsed birthday from ?d=MM-DD (+ optional &y=YYYY). Null when the
   *  visitor lands without a deep-link → friendly empty-state placeholder. */
  initialBirthday: { month: number; day: number; year?: number } | null;
  /** Today's Date.now() at request time. Used for the SSR snapshot of the
   *  result; the live ticker re-reads Date.now() on hydration. */
  ssrNowMs: number;
};

/**
 * Live-by-default countdown tool. No Calculate button — once month + day
 * are both valid, the result block renders and the live <Countdown> takes
 * over. URL stays in sync via replaceState so a shared link reproduces
 * the same view (key facts are SSR'd into HTML for crawlers and no-JS).
 */
export default function BirthdayCountdownTool({
  initialBirthday,
  ssrNowMs,
}: Props) {
  const [month, setMonth] = useState<number | null>(
    initialBirthday?.month ?? null
  );
  const [day, setDay] = useState<number | null>(initialBirthday?.day ?? null);
  const [year, setYear] = useState<number | null>(
    initialBirthday?.year ?? null
  );
  const [leaplingMode, setLeaplingMode] = useState<LeaplingMode>("next-leap");
  const initialNowRef = useRef(ssrNowMs);

  const valid = useMemo(() => {
    if (month === null || day === null) return false;
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > DAYS_IN_MONTH[month - 1]) return false;
    return true;
  }, [month, day]);

  // Sync URL on valid input change. replaceState — no extra history entry.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (valid) {
      const mm = String(month).padStart(2, "0");
      const dd = String(day).padStart(2, "0");
      url.searchParams.set("d", `${mm}-${dd}`);
      if (year !== null) url.searchParams.set("y", String(year));
      else url.searchParams.delete("y");
    } else {
      url.searchParams.delete("d");
      url.searchParams.delete("y");
    }
    window.history.replaceState(null, "", url.toString());
  }, [month, day, year, valid]);

  return (
    <section className="container-page mt-10 sm:mt-12">
      <div className="mx-auto max-w-3xl">
        <form
          className="card p-6 sm:p-8"
          onSubmit={(e) => e.preventDefault()}
        >
          <BirthdayInput
            month={month}
            day={day}
            year={year}
            onMonthChange={setMonth}
            onDayChange={setDay}
            onYearChange={setYear}
          />
        </form>

        <div className="mt-6 min-h-[280px]">
          {valid ? (
            <BirthdayResultBlock
              month={month!}
              day={day!}
              year={year}
              leaplingMode={leaplingMode}
              setLeaplingMode={setLeaplingMode}
              ssrNowMs={initialNowRef.current}
            />
          ) : (
            <div className="card p-6 sm:p-8 text-center text-ink-500">
              <p className="text-sm">
                Enter your birthday above and the countdown appears here.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
