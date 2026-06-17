import { TROPICAL_YEAR_DAYS } from "@/lib/constants";

/**
 * Dual-purpose answer-first capsule. Static SSR — sits in the initial HTML so
 * featured-snippet and AI-Overview extractors pick up the answer in the first
 * ~100 words.
 *
 * Every figure here is verified in dossiers/leap-year.md: 2028 is the next
 * leap year (USNO); the tropical year is ~365.2422 days (NIST); the 1900-vs-
 * 2000 century twist; 1-in-1,461 leapling odds.
 */
export default function LeapAnswerCapsule() {
  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            The next leap year is <strong>2028</strong> — the next February
            29 lands on <strong>Tuesday, February 29, 2028</strong>. Leap
            years come almost every four years to keep the calendar lined
            up with Earth's orbit, which takes about{" "}
            <strong>{TROPICAL_YEAR_DAYS} days</strong>, not a tidy 365.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            The rule has a twist: century years are leap years only if
            divisible by 400, so <strong>1900 was skipped</strong> but{" "}
            <strong>2000 wasn't</strong>. And anyone born on February 29 —
            about <strong>1 in 1,461 people</strong> — only gets a "real"
            birthday once every four years. (Sources: the U.S. Naval
            Observatory for the rule, NIST for the year length.)
          </p>
        </div>
      </div>
    </section>
  );
}
