import { RARITY } from "@/lib/rarity";

/**
 * Dual-sense answer-first capsule for /birth-month. Static SSR; sits in the
 * initial HTML so featured-snippet and AI-Overview extraction picks up the
 * full answer (both senses) in the first ~100 words.
 *
 * Every figure here is sanity-gated in scripts/build-rarity-data.ts.
 */
export default function MonthAnswerCapsule() {
  const months = RARITY.monthly;
  const sep = months.find((m) => m.month === 9)!;
  const aug = months.find((m) => m.month === 8)!;
  const jan = months.find((m) => m.month === 1)!;
  const total = RARITY.totals.totalBirths;

  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            The most common month to be born in the United States is{" "}
            <strong>September</strong>, with about{" "}
            <strong>{Math.round(sep.avgPerDay).toLocaleString()}</strong> babies
            born on an average September day — more than any other month. The
            lowest is <strong>January</strong>, at about{" "}
            <strong>{Math.round(jan.avgPerDay).toLocaleString()}</strong> per
            day.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            By <em>total count</em>, however,{" "}
            <strong>August</strong> edges ahead at{" "}
            <strong>{(aug.share * 100).toFixed(2)}%</strong> of all births —
            simply because August has 31 days and a near-top daily rate.
            Both answers are right; they measure different things. Figures
            from <strong>{(total / 1_000_000).toFixed(0)} million U.S.
            births</strong> recorded between <strong>1994 and 2014</strong>{" "}
            (FiveThirtyEight, from CDC/NCHS and SSA data, CC BY 4.0).
          </p>
        </div>
      </div>
    </section>
  );
}
