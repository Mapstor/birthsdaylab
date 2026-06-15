/**
 * Static answer-first capsule for /age-calculator. ~80 words, every figure
 * traceable: SSA period life table, the borrow algorithm, the Korean-age
 * law's June 28, 2023 effective date.
 */
export default function AgeAnswerCapsule() {
  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            Enter your date of birth and this calculator returns your{" "}
            <strong>exact age</strong> in years, months, and days — plus how
            many days, hours, and minutes you've been alive, the weekday you
            were born, your generation, and how your age compares with
            average life expectancy at that age. Age is computed by counting
            whole years, then months, then days across calendar months of
            different lengths — never by dividing total days by 365.25, which
            drifts.
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            Life-expectancy figures come from the U.S. Social Security
            Administration's <strong>2023 period life table</strong>, a
            population average — not a personal prediction. Note that some
            cultures (including South Korea until June 28, 2023) count age
            differently; this calculator uses the standard international
            convention.
          </p>
        </div>
      </div>
    </section>
  );
}
