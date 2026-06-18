import {
  RARITY,
  getLeapEntry,
  getLeastCommonDayBornOn,
  getMostCommon,
} from "@/lib/rarity";

/**
 * The answer-first capsule. Static HTML, present in the initial document — the
 * single highest-leverage element for both featured snippets and AI Overview
 * citation. Every figure inside this block is verified in the dossier.
 */
export default function AnswerCapsule() {
  const most = getMostCommon();
  const least = getLeastCommonDayBornOn();
  const leap = getLeapEntry();
  const mean = Math.round(RARITY.totals.meanPerDay / 100) * 100;

  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            The most common birthday in the United States is{" "}
            <strong>September 9</strong>, and the rarest is{" "}
            <strong>February 29</strong> — among the other 365 dates, the
            least common day to be born on is <strong>December 25</strong>.
            The rankings come from{" "}
            <strong>85.4 million U.S. births</strong> — the most complete
            public record of when Americans are born by calendar date,
            compiled from CDC/NCHS and Social Security Administration
            records (1994–2014, via FiveThirtyEight, CC BY 4.0).
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            Exact date-of-birth counts aren't available in CDC's public
            natality data — they're held in restricted-use files for
            confidentiality — so this 21-year series remains the most
            granular public record of when Americans are born by date.
            The relative rankings are stable across decades, so the
            ordering doesn't go stale.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            On a typical day about <strong>{mean.toLocaleString()}</strong>{" "}
            Americans are born; on September 9 it's over{" "}
            <strong>{most.avgPerYear.toLocaleString()}</strong>; on Christmas
            it's barely{" "}
            <strong>{least.avgPerYear.toLocaleString()}</strong>. February 29
            occurs only once every four years, so just{" "}
            <strong>~{(leap.share * 100).toFixed(2)}%</strong> of people have
            it — about a quarter of a typical date's share.
          </p>
        </div>
      </div>
    </section>
  );
}
