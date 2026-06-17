"use client";

import Countdown from "@/components/countdown/Countdown";
import { NEXT_LEAP_TARGET_MS } from "@/lib/constants";

type Props = {
  /** SSR-computed countdown at request time so the initial paint shows
   *  the real numbers (crawlers + no-JS users get an accurate snapshot). */
  initial: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
  /** Static, full-prose date label — used by the static fallback AND the
   *  sr-only summary. */
  targetLabel: string;
};

/**
 * Thin wrapper around the generic <Countdown> primitive — keeps the
 * existing /leap-year call site stable while the underlying ticker is
 * shared with /birthday-countdown.
 *
 * Maintenance: NEXT_LEAP_TARGET_MS in lib/constants.ts must be bumped to
 * the next Feb 29 when 2028 passes; Countdown's own past-target guard
 * falls back to the static label if the operator forgets.
 */
export default function LeapCountdown({ initial, targetLabel }: Props) {
  return (
    <Countdown
      targetMs={NEXT_LEAP_TARGET_MS}
      initial={initial}
      heading="Time until the next leap day"
      staticLabel={`The next leap day is ${targetLabel}.`}
    />
  );
}
