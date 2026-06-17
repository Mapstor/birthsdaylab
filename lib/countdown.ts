/**
 * Generic countdown helpers — shared by /leap-year and /birthday-countdown.
 *
 * Moved here from lib/leap.ts when /birthday-countdown was added; the
 * countdown logic is page-agnostic. lib/leap.ts re-exports breakdownToTarget
 * for back-compat so existing call sites don't break.
 */

import { MONTH_DAYS } from "./rarity";

/** Days/hours/minutes/seconds between `nowMs` and `targetMs`. All clamped
 *  to non-negative; the consumer handles past-target via deltaMs sign. */
export function breakdownToTarget(
  nowMs: number,
  targetMs: number
): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  deltaMs: number;
} {
  const deltaMs = targetMs - nowMs;
  const totalSec = Math.max(0, Math.floor(deltaMs / 1000));
  const days = Math.floor(totalSec / 86_400);
  const hours = Math.floor((totalSec % 86_400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, deltaMs };
}

/** Feb-29 observed mode. Only meaningful when the user enters Feb 29 AND
 *  the current calendar year is NOT a leap year. */
export type LeaplingMode = "next-leap" | "feb-28" | "mar-1";

/**
 * Compute the UTC-midnight millisecond timestamp for the user's next
 * birthday. "Next" = the next occurrence of (month, day) that is strictly
 * in the future. If today IS the birthday, we still count to the NEXT one
 * (today's countdown is 0d 0h 0m 0s — better than counting to "today" and
 * showing negative seconds during the day).
 *
 * Feb-29 special-casing:
 *   - "next-leap" (default): the next Feb 29, which is the next leap year.
 *   - "feb-28": this year's Feb 28 if still ahead, otherwise next year's.
 *   - "mar-1":  this year's Mar 1 if still ahead, otherwise next year's.
 *
 * "Today's birthday" rule: if month/day matches today, return next year's
 * occurrence — so the countdown is honest at exactly the birthday moment.
 */
export function nextBirthdayTargetMs(
  month: number,
  day: number,
  nowMs: number,
  mode: LeaplingMode = "next-leap"
): number {
  const now = new Date(nowMs);
  const y = now.getUTCFullYear();

  // Feb 29 path. If we want the "next Feb 29" (i.e. the next leap year),
  // iterate forward from this year.
  if (month === 2 && day === 29 && mode === "next-leap") {
    let candidate = y;
    while (true) {
      if (isLeapYearLocal(candidate)) {
        const ms = Date.UTC(candidate, 1, 29);
        if (ms > nowMs) return ms;
      }
      candidate += 1;
    }
  }

  // Observed-Feb-29 modes substitute the target month/day.
  let targetMonth = month;
  let targetDay = day;
  if (month === 2 && day === 29) {
    if (mode === "feb-28") {
      targetMonth = 2;
      targetDay = 28;
    } else if (mode === "mar-1") {
      targetMonth = 3;
      targetDay = 1;
    }
  }

  // Try this year's occurrence; if not strictly future, advance one year.
  let yr = y;
  while (true) {
    const candidate = Date.UTC(yr, targetMonth - 1, targetDay);
    if (candidate > nowMs) return candidate;
    yr += 1;
  }
}

/**
 * Previous occurrence of the chosen observed birthday (or Feb 29 in
 * "next-leap" mode → previous Feb 29, i.e. previous leap year). Used by
 * YearProgressRingSVG to anchor the "fraction of personal year elapsed".
 */
export function previousBirthdayMs(
  month: number,
  day: number,
  nowMs: number,
  mode: LeaplingMode = "next-leap"
): number {
  const now = new Date(nowMs);
  const y = now.getUTCFullYear();

  if (month === 2 && day === 29 && mode === "next-leap") {
    let candidate = y;
    while (true) {
      if (isLeapYearLocal(candidate)) {
        const ms = Date.UTC(candidate, 1, 29);
        if (ms <= nowMs) return ms;
      }
      candidate -= 1;
    }
  }

  let targetMonth = month;
  let targetDay = day;
  if (month === 2 && day === 29) {
    if (mode === "feb-28") {
      targetMonth = 2;
      targetDay = 28;
    } else if (mode === "mar-1") {
      targetMonth = 3;
      targetDay = 1;
    }
  }

  let yr = y;
  while (true) {
    const candidate = Date.UTC(yr, targetMonth - 1, targetDay);
    if (candidate <= nowMs) return candidate;
    yr -= 1;
  }
}

/** True if the calendar year currently in progress is a leap year. */
export function isLeapYearLocal(year: number): boolean {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}

/** UTC day-of-week 1..7 (Mon=1 … Sun=7). Matches dayOfWeekFor() in
 *  lib/rarity, restated here so /birthday-countdown doesn't reach across
 *  the rarity module for one function. */
export function utcDayOfWeek(ms: number): number {
  const js = new Date(ms).getUTCDay(); // 0..6, Sun=0
  return ((js + 6) % 7) + 1;
}

const WEEKDAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function formatLongDateFromMs(ms: number): string {
  const d = new Date(ms);
  return `${MONTH_NAMES[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`;
}

export function formatLongWeekdayFromMs(ms: number): string {
  return WEEKDAY_NAMES[utcDayOfWeek(ms) - 1];
}

export function formatShortDate(month: number, day: number): string {
  return `${MONTH_NAMES[month - 1]} ${day}`;
}

/** Parse `?d=MM-DD` (+ optional `?y=YYYY`) into a birthday tuple, with
 *  light validation against month length (Feb gets 29 always — leaplings
 *  may enter their date in any year). Returns `null` for malformed input. */
export function parseBirthdayParams(raw: {
  d?: string | null;
  y?: string | null;
}): { month: number; day: number; year?: number } | null {
  if (!raw.d) return null;
  const m = /^(\d{1,2})-(\d{1,2})$/.exec(raw.d);
  if (!m) return null;
  const month = Number(m[1]);
  const day = Number(m[2]);
  if (!Number.isInteger(month) || !Number.isInteger(day)) return null;
  if (month < 1 || month > 12) return null;
  // Allow Feb 29 always (leapling birthdays). For other months, clamp.
  const maxDay = MONTH_DAYS[month - 1]; // [31, 29, 31, ...] — Feb already 29
  if (day < 1 || day > maxDay) return null;
  if (raw.y) {
    if (!/^\d{4}$/.test(raw.y)) return null;
    const year = Number(raw.y);
    if (year < 1900 || year > new Date().getUTCFullYear()) return null;
    return { month, day, year };
  }
  return { month, day };
}

/** Age the user will turn on their next birthday. Requires a birth year. */
export function ageOnNextBirthday(birthYear: number, nextBirthdayMs: number): number {
  const nextYear = new Date(nextBirthdayMs).getUTCFullYear();
  return nextYear - birthYear;
}

/** Ordinal English suffix for small whole numbers ("1st", "2nd", "21st", "100th"). */
export function ordinalSuffix(n: number): string {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return s[(v - 20) % 10] ?? s[v] ?? s[0];
}
