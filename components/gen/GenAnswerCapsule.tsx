import { GENERATIONS } from "@/lib/generations";

/**
 * Static SSR capsule. Pew through Gen Z; McCrindle Alpha/Beta clearly
 * marked; "boundaries are tools, not laws" framing. Every figure in this
 * block is in lib/generations.ts — no inline magic numbers.
 */
export default function GenAnswerCapsule() {
  const boomers = GENERATIONS.find((g) => g.id === "boomers")!;
  const genx = GENERATIONS.find((g) => g.id === "genx")!;
  const mil = GENERATIONS.find((g) => g.id === "millennials")!;
  const genz = GENERATIONS.find((g) => g.id === "genz")!;
  const alpha = GENERATIONS.find((g) => g.id === "alpha")!;
  const beta = GENERATIONS.find((g) => g.id === "beta")!;

  return (
    <section
      aria-label="Answer summary"
      className="container-page mt-6 sm:mt-10"
    >
      <div className="mx-auto max-w-3xl">
        <div className="card p-6 sm:p-8">
          <p className="lede">
            Enter your birth year and this tool tells you your generation.
            The widely used ranges come from the{" "}
            <strong>Pew Research Center</strong>: Baby Boomers (
            {boomers.startYear}–{boomers.endYear}), Gen X ({genx.startYear}–
            {genx.endYear}), Millennials ({mil.startYear}–{mil.endYear}),
            and Gen Z ({genz.startYear}–{genz.endYear}).
          </p>
          <p className="mt-3 text-base leading-relaxed text-ink-800">
            The newer labels — <strong>Gen Alpha</strong> (
            {alpha.startYear}–{alpha.endYear}) and{" "}
            <strong>Gen Beta</strong> ({beta.startYear}–{beta.endYear}) —
            come from <strong>McCrindle Research</strong>, not Pew, and the
            boundaries between any two generations are fuzzy by design:
            they're tools for comparing people at similar life stages, not
            hard rules.
          </p>
        </div>
      </div>
    </section>
  );
}
