import { RARITY } from "@/lib/rarity";

/**
 * Static answer-first capsule for /day-of-week-born. ~80 words. Every
 * figure in the SSR HTML, traceable to the FiveThirtyEight 1994–2014
 * series.
 */
export default function DowAnswerCapsule() {
  const w = RARITY.weekday;
  const tue = w.bars.find((b) => b.dow === 2);
  const sun = w.bars.find((b) => b.dow === 7);
  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            Enter your date of birth and this tool tells you the exact
            day of the week you were born. It also shows something most
            people don't expect: in the U.S., far more babies are born
            on weekdays than weekends.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            <strong>Tuesday</strong> is the busiest day — about{" "}
            <strong>{Math.round(tue?.avgPerOccurrence ?? 0).toLocaleString()}</strong>{" "}
            births on an average Tuesday — while{" "}
            <strong>Sunday</strong> is the quietest at about{" "}
            <strong>{Math.round(sun?.avgPerOccurrence ?? 0).toLocaleString()}</strong>,
            roughly <strong>{Math.round(w.weekendGapPct)}%</strong>{" "}
            below the weekday average. The reason is scheduling, not
            nature: inductions and planned cesareans cluster on
            weekdays.
          </p>
        </div>
      </div>
    </section>
  );
}
