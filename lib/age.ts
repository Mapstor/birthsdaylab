/**
 * Pure date math for the Age Calculator. No dataset; just calendar
 * arithmetic. The borrow algorithm in exactAge() is the canonical way to
 * compute years/months/days across real month lengths — never naive
 * total-days ÷ 365.25, which drifts because months and years vary in length.
 */

import { dayOfWeekFor, MONTH_NAMES } from "./rarity";

export type DateParts = { year: number; month: number; day: number };

export function parseISODate(s: string | undefined): DateParts | null {
  if (!s) return null;
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  if (year < 1900 || year > 2100) return null;
  if (month < 1 || month > 12) return null;
  if (day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

export function isLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  // month is 1..12
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [31, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][
    month === 1 ? 0 : month - 2
  ];
}

export function toUTCms(d: DateParts): number {
  return Date.UTC(d.year, d.month - 1, d.day);
}

export function todayUTC(): DateParts {
  const now = new Date();
  return {
    year: now.getUTCFullYear(),
    month: now.getUTCMonth() + 1,
    day: now.getUTCDate(),
  };
}

export function compare(a: DateParts, b: DateParts): number {
  return toUTCms(a) - toUTCms(b);
}

/**
 * Exact age via year→month→day borrowing across real month lengths.
 * The borrow uses the *previous* calendar month's length when asOf.day <
 * dob.day — that's the correct number of completed days into the current
 * year-month.
 */
export function exactAge(
  dob: DateParts,
  asOf: DateParts
): { years: number; months: number; days: number } {
  if (compare(asOf, dob) < 0) {
    throw new Error("DOB is after asOf — cannot compute age");
  }
  let years = asOf.year - dob.year;
  let months = asOf.month - dob.month;
  let days = asOf.day - dob.day;
  if (days < 0) {
    // Borrow from previous month.
    const prevYear = asOf.month === 1 ? asOf.year - 1 : asOf.year;
    const prevMonth = asOf.month === 1 ? 12 : asOf.month - 1;
    days += daysInMonth(prevYear, prevMonth);
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }
  return { years, months, days };
}

export function daysAlive(dob: DateParts, asOf: DateParts): number {
  // Whole UTC days between midnight(dob) and midnight(asOf).
  return Math.floor((toUTCms(asOf) - toUTCms(dob)) / 86_400_000);
}

/**
 * Next birthday on or after asOf. For a Feb-29 DOB in a non-leap year,
 * returns the upcoming Feb 29 (leap year) — the prose layer surfaces the
 * Feb-28/Mar-1 legal note separately.
 */
export function nextBirthday(
  dob: DateParts,
  asOf: DateParts
): { date: DateParts; daysUntil: number; weekday: string } {
  let year = asOf.year;
  let candidate: DateParts;
  if (dob.month === 2 && dob.day === 29) {
    // Find next leap year (this year or later) where the birthday hasn't
    // passed.
    while (!isLeapYear(year) || compare({ year, month: 2, day: 29 }, asOf) < 0) {
      year += 1;
    }
    candidate = { year, month: 2, day: 29 };
  } else {
    candidate = { year, month: dob.month, day: dob.day };
    if (compare(candidate, asOf) < 0) {
      candidate = { year: year + 1, month: dob.month, day: dob.day };
    }
  }
  const daysUntil = Math.round(
    (toUTCms(candidate) - toUTCms(asOf)) / 86_400_000
  );
  const wd = dayOfWeekFor(candidate.year, candidate.month, candidate.day);
  const names = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];
  return { date: candidate, daysUntil, weekday: names[wd - 1] };
}

export function weekdayName(d: DateParts): string {
  const w = dayOfWeekFor(d.year, d.month, d.day);
  return [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ][w - 1];
}

export function formatHumanDate(d: DateParts): string {
  return `${MONTH_NAMES[d.month - 1]} ${d.day}, ${d.year}`;
}

export function formatISO(d: DateParts): string {
  return `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
}

/**
 * Generation lookup by birth year. Pew ranges where possible (Silent through
 * Gen Z); McCrindle for Gen Alpha/Beta. Each returns its source so the page
 * can render an attribution badge per [[reference-ssa-period-life-table]]
 * sibling principle: every figure carries its source.
 */
export type Generation = {
  name: string;
  range: string;
  source: "Pew" | "McCrindle";
};

export function generationFor(year: number): Generation | null {
  if (year >= 1928 && year <= 1945)
    return { name: "Silent Generation", range: "1928–1945", source: "Pew" };
  if (year >= 1946 && year <= 1964)
    return { name: "Baby Boomers", range: "1946–1964", source: "Pew" };
  if (year >= 1965 && year <= 1980)
    return { name: "Generation X", range: "1965–1980", source: "Pew" };
  if (year >= 1981 && year <= 1996)
    return { name: "Millennials", range: "1981–1996", source: "Pew" };
  if (year >= 1997 && year <= 2009)
    return { name: "Generation Z", range: "1997–2012", source: "Pew" };
  if (year >= 2010 && year <= 2024)
    return {
      name: "Generation Alpha",
      range: "2010–2024",
      source: "McCrindle",
    };
  if (year >= 2025)
    return { name: "Generation Beta", range: "2025–", source: "McCrindle" };
  return null;
}
