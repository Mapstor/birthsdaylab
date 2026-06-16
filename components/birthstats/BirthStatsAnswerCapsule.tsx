import {
  BIRTH_STATS,
  usPerDay,
  usSecondsPerBirth,
  worldDayMidpoint,
  worldYearMidpoint,
} from "@/lib/birthStats";

/**
 * Dual US/World answer-first capsule. Static SSR HTML — every key figure
 * is in the initial document, sourced inline, paragraphs kept short.
 */
export default function BirthStatsAnswerCapsule() {
  const us = BIRTH_STATS.us;
  const w = BIRTH_STATS.world;
  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            About <strong>{usPerDay().toLocaleString()}</strong> babies are
            born in the United States every day — roughly{" "}
            <strong>one every {usSecondsPerBirth().toFixed(1)} seconds</strong>{" "}
            — adding up to <strong>{us.final2024.toLocaleString()}</strong>{" "}
            births in 2024 (CDC/NCHS).
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            Worldwide the number is far larger:{" "}
            <strong>~{w.perDayLow.toLocaleString()}–{w.perDayHigh.toLocaleString()}</strong>{" "}
            births a day, about{" "}
            <strong>{w.perSecondApprox} every second</strong>, totalling
            roughly{" "}
            <strong>{(w.yearLow / 1_000_000).toFixed(0)}–{(w.yearHigh / 1_000_000).toFixed(0)} million</strong>{" "}
            a year (UN World Population Prospects, 2024 Revision).
          </p>
          <p className="mt-3 text-sm text-ink-500">
            The U.S. accounts for about{" "}
            <strong>{Math.round(us.pctOfWorld * 1000) / 10}%</strong> of
            global births. Both figures are averages — actual daily counts
            cluster on weekdays and weave around holidays, as the rarity
            page documents.
          </p>
        </div>
      </div>
    </section>
  );
}
