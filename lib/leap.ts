/**
 * Leap-year helpers — pure computation, no dataset. The Gregorian rule is
 * authoritative per the U.S. Naval Observatory; the tropical year constant
 * (~365.2422 days) is per NIST. See dossiers/leap-year.md.
 *
 * Single source of truth for the page, the live countdown, and the per-result
 * OG card.
 */

import { NEXT_LEAP_TARGET_MS } from "./constants";

/** The 1582 Gregorian-calendar adoption boundary. Years before this used the
 *  Julian rule (every 4, no century exception). The tool clamps inputs to
 *  ≥1582 and the page surfaces the caveat in prose. */
export const GREGORIAN_START_YEAR = 1582;
export const MIN_YEAR = GREGORIAN_START_YEAR;
export const MAX_YEAR = 9999;

export type LeapBranch =
  /** Divisible by 400 → leap (the rare century exception that IS a leap). */
  | "div400"
  /** Divisible by 100 but not 400 → NOT leap (the century skip). */
  | "div100-not-leap"
  /** Divisible by 4 but not 100 → leap (the common case). */
  | "div4"
  /** Not divisible by 4 → NOT leap. */
  | "not-div4";

export function isLeapYear(year: number): boolean {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  return year % 4 === 0;
}

export function leapRuleBranch(year: number): LeapBranch {
  if (year % 400 === 0) return "div400";
  if (year % 100 === 0) return "div100-not-leap";
  if (year % 4 === 0) return "div4";
  return "not-div4";
}

/** Human prose for each branch. Used by the result panel + per-result OG. */
export function branchExplanation(branch: LeapBranch, year: number): string {
  switch (branch) {
    case "div400":
      return `${year} is divisible by 400 — a leap year (the rare century exception).`;
    case "div100-not-leap":
      return `${year} is divisible by 100 but not 400 — not a leap year (the century skip).`;
    case "div4":
      return `${year} is divisible by 4 (and not a century year) — a leap year.`;
    case "not-div4":
      return `${year} is not divisible by 4 — not a leap year.`;
  }
}

/** The next leap year strictly after `year`. */
export function nextLeapYear(after: number): number {
  let y = after + 1;
  while (!isLeapYear(y)) y += 1;
  return y;
}

/** The previous leap year strictly before `year`. */
export function previousLeapYear(before: number): number {
  let y = before - 1;
  while (!isLeapYear(y)) y -= 1;
  return y;
}

/** Up to `count` leap years starting at the first leap year >= `from`. */
export function upcomingLeapYears(from: number, count: number): number[] {
  const out: number[] = [];
  let y = from;
  while (out.length < count) {
    if (isLeapYear(y)) out.push(y);
    y += 1;
    if (y > MAX_YEAR) break;
  }
  return out;
}

/** A Feb-29-of-year UTC millisecond timestamp (midnight UTC). */
export function feb29MsForYear(year: number): number {
  return Date.UTC(year, 1, 29);
}

/** Days/hours/minutes/seconds between `nowMs` and `targetMs`. Negative if
 *  target is in the past; the consuming UI is responsible for the past-target
 *  fallback (countdown collapses to a static "next leap day" line). */
export function breakdownToTarget(
  nowMs: number,
  targetMs: number
): { days: number; hours: number; minutes: number; seconds: number; deltaMs: number } {
  const deltaMs = targetMs - nowMs;
  const totalSec = Math.max(0, Math.floor(deltaMs / 1000));
  const days = Math.floor(totalSec / 86_400);
  const hours = Math.floor((totalSec % 86_400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds, deltaMs };
}

/** True if the hard-coded NEXT_LEAP_TARGET has passed — the consuming UI
 *  should swap to a static "the next leap day is …" line and the constant
 *  needs bumping. Cheap safety insurance against silent breakage. */
export function isCountdownExpired(nowMs: number = Date.now()): boolean {
  return nowMs >= NEXT_LEAP_TARGET_MS;
}

/** How many Feb 29s have ACTUALLY occurred for someone born on Feb 29 of
 *  `birthYear`, as of `nowMs`. */
export function feb29CountSince(birthYear: number, nowMs: number): number {
  if (!isLeapYear(birthYear)) return 0;
  let count = 0;
  // Walk every leap year strictly after birthYear up through "now".
  const nowYear = new Date(nowMs).getUTCFullYear();
  for (let y = birthYear + 4; y <= nowYear; y += 4) {
    if (!isLeapYear(y)) continue;
    const ms = feb29MsForYear(y);
    if (ms <= nowMs) count += 1;
  }
  return count;
}

/** Whole-years age as of nowMs for someone born on a Feb 29 birthYear.
 *  (We don't try to split a "Feb 28 vs Mar 1" convention — see prose
 *   on the page; consumers asking for that exact-age can use /age-calculator.) */
export function leaplingAge(birthYear: number, nowMs: number): number {
  const now = new Date(nowMs);
  const y = now.getUTCFullYear();
  const m = now.getUTCMonth(); // 0..11
  const d = now.getUTCDate();
  // Birthday is Feb 29 → in common years, the "before Mar 1" check covers it.
  const beforeAnniversary = m < 2 || (m === 1 && d < 29);
  return y - birthYear - (beforeAnniversary ? 1 : 0);
}

/** Number of Feb 29s the world has seen between two years inclusive. */
export function leapYearCountBetween(fromYear: number, toYear: number): number {
  if (toYear < fromYear) return 0;
  let n = 0;
  for (let y = fromYear; y <= toYear; y += 1) if (isLeapYear(y)) n += 1;
  return n;
}

/** Validate + clamp a query-string year to the Gregorian range. Returns
 *  `null` for non-numeric / out-of-range strings (so the page falls back to
 *  the default tab). */
export function parseYearParam(raw: unknown): number | null {
  if (typeof raw !== "string") return null;
  if (!/^\d{1,4}$/.test(raw)) return null;
  const y = Number(raw);
  if (!Number.isInteger(y)) return null;
  if (y < MIN_YEAR || y > MAX_YEAR) return null;
  return y;
}
