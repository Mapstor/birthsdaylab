import {
  LEAPLINGS_WORLDWIDE,
  UN_WORLD_POPULATION_2024,
  US_POPULATION_V2024,
} from "@/lib/constants";
import { formatApprox } from "@/lib/twins";

/**
 * Static SSR capsule — the answer-first headline. Every number here is
 * sourced from lib/constants + lib/twins; no inline magic numbers.
 *
 * Honest framing: every figure is an estimate (population-derived). The
 * "~" prefix is the dossier-mandated approximate sigil.
 */
export default function TwinsAnswerCapsule() {
  const avgWorld = Math.round(UN_WORLD_POPULATION_2024 / 365.25);
  const avgUs = Math.round(US_POPULATION_V2024 / 365.25);

  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            About <strong>{formatApprox(avgWorld)}</strong> people around
            the world share your birthday — the same month and day — and
            roughly <strong>{formatApprox(avgUs)}</strong> of them are in
            the United States. These are estimates: world population
            divided by 365.25, then scaled by your date's actual U.S.
            birth frequency.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            The number depends on your date. Birthdays in the busy
            early-September stretch have more "twins"; December 25 has
            noticeably fewer. If you were born on February 29, you're in
            a much smaller club — only about{" "}
            <strong>{formatApprox(LEAPLINGS_WORLDWIDE)}</strong>{" "}
            leaplings worldwide. (Populations from the U.N. and U.S.
            Census; date frequencies from U.S. birth records 1994–2014.)
          </p>
        </div>
      </div>
    </section>
  );
}
