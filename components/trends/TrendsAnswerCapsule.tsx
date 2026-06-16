import { TRENDS } from "@/lib/birthRateTrends";

/**
 * Static answer-first capsule for /birth-rate-trends. Every figure
 * in the initial HTML; matches dossier §4.
 */
export default function TrendsAnswerCapsule() {
  const pctBelow = Math.round(TRENDS.derived.peak2024PctBelow);
  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            U.S. births have fallen about{" "}
            <strong>{pctBelow}%</strong> from their 2007 all-time peak of{" "}
            <strong>{TRENDS.derived.peakBirths.toLocaleString()}</strong>{" "}
            to roughly <strong>3.6 million</strong> today, and the total
            fertility rate — <strong>1.62</strong> births per woman in
            2023 — is the lowest in the nation's history.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            The decline isn't new: fertility dropped below the
            replacement level of 2.1 in <strong>1972</strong> and has
            stayed there for over 50 years. What changed after 2007 is
            that the <em>number</em> of births started falling too — a
            distinction the chart below is built to show.
          </p>
        </div>
      </div>
    </section>
  );
}
