"use client";

import { useEffect, useMemo, useState } from "react";
import BirthdayInput from "@/components/birthday/BirthdayInput";
import TwinsResult from "@/components/twins/TwinsResult";

const DAYS_IN_MONTH = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

type Props = {
  /** SSR-parsed deep-link, if `?d=MM-DD` was present. */
  initialBirthday: { month: number; day: number } | null;
};

/**
 * Gated Calculate (T1 default — result hidden until pressed). The
 * /birthday-countdown "live by default" exception doesn't apply here:
 * twin count is a stock, not a rate. SSR rendering kicks in only on
 * deep-link.
 */
export default function TwinsTool({ initialBirthday }: Props) {
  const [month, setMonth] = useState<number | null>(initialBirthday?.month ?? null);
  const [day, setDay] = useState<number | null>(initialBirthday?.day ?? null);
  // The committed result — what's actually shown. Updates only on Calculate.
  const [resolved, setResolved] = useState<{
    month: number;
    day: number;
  } | null>(initialBirthday);

  const valid = useMemo(() => {
    if (month === null || day === null) return false;
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > DAYS_IN_MONTH[month - 1]) return false;
    return true;
  }, [month, day]);

  // URL sync — only when a result is committed (not on every keystroke).
  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (resolved) {
      const mm = String(resolved.month).padStart(2, "0");
      const dd = String(resolved.day).padStart(2, "0");
      url.searchParams.set("d", `${mm}-${dd}`);
    } else {
      url.searchParams.delete("d");
    }
    window.history.replaceState(null, "", url.toString());
  }, [resolved]);

  return (
    <section className="container-page mt-10 sm:mt-12">
      <div className="mx-auto max-w-3xl">
        <form
          className="card p-6 sm:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) setResolved({ month: month!, day: day! });
          }}
        >
          <BirthdayInput
            month={month}
            day={day}
            year={null}
            onMonthChange={setMonth}
            onDayChange={setDay}
            onYearChange={() => {}}
            showYear={false}
          />
          <div className="mt-4">
            <button
              type="submit"
              className="btn-primary"
              disabled={!valid}
            >
              Calculate
            </button>
          </div>
          <p className="mt-2 text-xs text-ink-500">
            Every number on the result page is an estimate (
            <span className="font-medium text-ink-700">~</span> means
            approximate). February 29 leaplings are handled as a special
            case.
          </p>
        </form>

        <div className="mt-6 min-h-[260px]">
          {resolved ? (
            <TwinsResult month={resolved.month} day={resolved.day} />
          ) : null}
        </div>
      </div>
    </section>
  );
}
