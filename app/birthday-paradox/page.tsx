import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import ParadoxAnswerCapsule from "@/components/paradox/ParadoxAnswerCapsule";
import ParadoxTool from "@/components/paradox/ParadoxTool";
import PairsMisconceptionSVG from "@/components/paradox/PairsMisconceptionSVG";
import VariantsCurveSVG from "@/components/paradox/VariantsCurveSVG";
import HashAttackScaleSVG from "@/components/paradox/HashAttackScaleSVG";
import {
  CLASSIC_TABLE_ROWS,
  HASH_ROWS,
  NEAR_MATCH_TABLE_ROWS,
  REAL,
  SHATTERED_COST,
  TRIPLE_TABLE_ROWS,
  formatProb,
  pAtLeastNearMatch,
  pAtLeastTriple,
  pAtLeastTwoShare,
  parseN,
} from "@/lib/paradox";
import { LAST_UPDATED, SITE_URL } from "@/lib/constants";
import { buildParadoxMetadata } from "@/lib/seo";
import {
  articleParadox,
  breadcrumbList,
  faqPage,
  jsonLdGraph,
  webApplicationParadox,
} from "@/lib/schema";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ n?: string | string[] }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildParadoxMetadata(sp);
}

const FAQ_ITEMS = [
  {
    q: "Why does 23 people give a 50% chance?",
    a: "23 people form 253 possible pairs (23 × 22 / 2), and each pair is a separate chance to match. The classic problem counts pairs, not people — so the threshold lands where the number of pairs is enough to make a match more likely than not.",
  },
  {
    q: "How many people do you need for a 99% chance?",
    a: "57 people (P ≈ 99.01%). 70 people takes the probability past 99.9% (P ≈ 99.92%).",
  },
  {
    q: "How many people guarantee a shared birthday?",
    a: "367. With 366 possible dates including February 29, the pigeonhole principle says any 367-person group must contain at least two people who share a date.",
  },
  {
    q: "How many people share MY specific birthday?",
    a: "That's a different and much harder question. You'd need about 253 other people for a 50% chance someone matches your exact date — using 1 − (364/365)^n. The 23-person paradox feels surprising precisely because it sounds like this question but isn't.",
  },
  {
    q: "What is a birthday attack?",
    a: "A cryptographic technique that uses the same combinatorics. A collision in an n-bit hash is expected after roughly 2^(n/2) tries — far fewer than the 2^n you might naively expect. SHA-1 (160-bit) has a 2^80 birthday bound; the 2017 SHAttered attack (Google + CWI Amsterdam) found a real SHA-1 collision at ~2^63.1 via cryptanalysis, well below the birthday floor, ending SHA-1 for secure use.",
  },
  {
    q: "What about three people sharing a birthday?",
    a: "Around 88 people for a 50% chance — about 3.8× more than the pair version, because the event needs a coincidence of coincidences, not just any pair. Computed in-house and dual-path verified against an independent state-space DP at build time.",
  },
  {
    q: "What if two birthdays count as a match when they're within a day of each other?",
    a: "On a linear 365-day calendar (Jan 1 and Dec 31 not adjacent), 14 people give about a 53.7% chance. Relaxing 'exact match' to 'within 1 day' effectively triples each person's claimed calendar slot, so the threshold collapses from 23 to 14. Other variants in the literature (circular calendar, 366 days, within zero) give slightly different numbers.",
  },
];

export default async function ParadoxPage({
  searchParams,
}: {
  searchParams: Promise<{ n?: string | string[] }>;
}) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.n) ? sp.n[0] : sp.n;
  const parsedN = parseN(raw);
  const initialN = parsedN ?? 23;

  const pageUrl = `${SITE_URL}/birthday-paradox`;
  const title = "The Birthday Paradox";
  const description =
    "In a room of 23 people there's a 50.7% chance two share a birthday. See the math, an interactive simulator, the 23-vs-253 misconception, and the cryptographic birthday attack.";

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Birthday Paradox", url: pageUrl },
    ]),
    webApplicationParadox(),
    articleParadox({ title, description, url: pageUrl }),
    faqPage(FAQ_ITEMS),
  ];

  // Pre-computed table for the math section (already in the capsule, but we
  // also reference specific anchors in body prose).
  const p23 = pAtLeastTwoShare(23);
  const p41 = pAtLeastTwoShare(41);
  const p57 = pAtLeastTwoShare(57);
  const p70 = pAtLeastTwoShare(70);

  return (
    <>
      <section className="container-page pt-10 sm:pt-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>{" "}
            <span aria-hidden>›</span> Birthday Paradox
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Birthday Paradox
            </p>
            <h1 className="mt-2 h1-hero">The birthday paradox</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              Why a room of just <strong>23 people</strong> is a coin-flip
              for sharing a birthday — and why your intuition that this
              sounds wrong is wrong.
            </p>
          </div>
        </div>
      </section>

      <ParadoxAnswerCapsule />

      <ParadoxTool initialN={initialN} />

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-20 sm:mt-24">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="pairs">
            <h2 id="pairs" className="h2-section">
              Why does 23 people give 50% odds?
            </h2>
            <p className="mt-3">
              The paradox feels like a paradox because the question sounds
              like a different question. When someone asks "what are the
              odds two of us share a birthday?" the mind reaches for "what
              are the odds someone shares <em>mine</em>?" — and that really
              is a small number. The classic problem isn't asking that.
            </p>
            <p>
              The classic problem counts <strong>pairs</strong>, not
              people. A room of 23 contains{" "}
              <strong>C(23, 2) = 253</strong> possible pairs, and each pair
              is a fresh chance to match. Once you reframe the question as
              "is any one of those 253 pairs a match?" the threshold at 23
              becomes intuitive: enough pairs, even with 365 possible dates,
              that a hit is more likely than a miss.
            </p>
            <PairsMisconceptionSVG />
            <p className="mt-4">
              The right-hand panel is the "matches you" version, the one
              the intuition mishears. You'd need about{" "}
              <strong>253 other people</strong> for a 50% chance one of them
              shares your specific date. Both 253s come from the same
              combinatorics — the binomial coefficient is the engine in
              both directions, just attached to different events.
            </p>
          </section>

          <section aria-labelledby="math">
            <h2 id="math" className="h2-section">
              The math, step by step
            </h2>
            <p className="mt-3">
              The cleanest path is to compute the <em>opposite</em> event —
              the probability that <em>no two</em> people share a birthday —
              and subtract from one. Four steps:
            </p>

            <h3 id="math-step-1" className="h3-sub mt-6">
              1. Why use the complement
            </h3>
            <p className="mt-3">
              "At least two share" is a union of overlapping pair-events:
              persons 1 and 2 match, persons 1 and 3 match, persons 2 and
              3 match, and so on. Adding these probabilities directly
              double-counts the cases where more than one pair matches.
              "No two share" is a single, clean event — much easier to
              compute, and its complement is what we want.
            </p>

            <h3 id="math-step-2" className="h3-sub mt-6">
              2. Product form for "no shared"
            </h3>
            <p className="mt-3">
              Imagine adding people to the room one at a time. Person 1
              takes some date; person 2 has 364 of 365 acceptable dates;
              person 3 has 363 of 365; the k-th person has 365 − k + 1 of
              365 acceptable dates:
            </p>
            <p className="mt-3 font-mono text-sm bg-ink-50 border border-ink-100 rounded-md px-3 py-3 leading-7">
              P(no shared) = (365/365) × (364/365) × (363/365) × … × ((365 −
              n + 1) / 365)
            </p>

            <h3 id="math-step-3" className="h3-sub mt-6">
              3. Rewrite as factorials
            </h3>
            <p className="mt-3">
              The numerator is a falling factorial: 365 × 364 × … ×
              (365 − n + 1) = 365! / (365 − n)!. The denominator is
              365 × 365 × … × 365 = 365ⁿ. Combine:
            </p>
            <p className="mt-3 font-mono text-sm bg-ink-50 border border-ink-100 rounded-md px-3 py-3 leading-7">
              P(no shared) = 365! / [(365 − n)! · 365<sup>n</sup>]
              <br />
              P(at least two share) = 1 − 365! / [(365 − n)! · 365<sup>n</sup>]
            </p>

            <h3 id="math-step-4" className="h3-sub mt-6">
              4. Worked at n = 5
            </h3>
            <p className="mt-3">
              P(no shared) = (365 × 364 × 363 × 362 × 361) / 365⁵.
              Numerator = 6,303,659,184,720. Denominator = 365⁵ =
              6,478,348,728,125. Ratio ≈ 0.9729, so P(at least two share,
              n = 5) ≈ {formatProb(pAtLeastTwoShare(5))} — the
              landmark figure for a 5-person room.
            </p>
            <p className="mt-4">
              The same probability ladder is in the capsule above and the
              chart in the tool. The landmarks are <strong>n = 23</strong>{" "}
              (first past 50%, {formatProb(p23)}), <strong>n = 41</strong>{" "}
              (first past 90%, {formatProb(p41)}), <strong>n = 57</strong>{" "}
              (first past 99%, {formatProb(p57)}), and{" "}
              <strong>n = 70</strong> (first past 99.9%, {formatProb(p70)}).
              Past about n = 80 the curve flattens against the ceiling.
            </p>
          </section>

          <section aria-labelledby="full-table">
            <h2 id="full-table" className="h2-section">
              The full probability table, n = 1 to 100
            </h2>
            <p className="mt-3">
              Every value computed at request time from the formula above —
              no hard-coded ladder. Threshold rows (n = 23, 41, 57, 70)
              are bolded.
            </p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-sm" aria-label="P(at least two share a birthday) for every group size from 1 to 100">
                <thead>
                  <tr className="text-ink-500 text-xs uppercase tracking-wider">
                    {[0, 1, 2, 3, 4].map((c) => (
                      <th key={c} className="text-left font-medium py-1">
                        n
                      </th>
                    )).flatMap((th, i) => [
                      th,
                      <th key={`p-${i}`} className="text-right font-medium py-1">
                        P(shared)
                      </th>,
                    ])}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 20 }, (_, row) => row).map((row) => (
                    <tr
                      key={row}
                      className="border-t border-ink-100 last:border-b"
                    >
                      {Array.from({ length: 5 }, (_, col) => col).map((col) => {
                        const n = col * 20 + row + 1;
                        const p = pAtLeastTwoShare(n);
                        const bold =
                          n === 23 || n === 41 || n === 57 || n === 70;
                        return (
                          <React.Fragment key={col}>
                            <td
                              className={`py-1 pr-1 tabular-nums ${bold ? "font-bold text-accent-700" : "text-ink-700"}`}
                            >
                              {n}
                            </td>
                            <td
                              className={`py-1 pr-4 text-right tabular-nums ${bold ? "font-bold text-accent-700" : "text-ink-700"}`}
                            >
                              {formatProb(p)}
                            </td>
                          </React.Fragment>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-500">
              Five columns × twenty rows = all 100 group sizes. Probabilities
              shown to the precision that distinguishes them: roughly 2 to 3
              decimals through n ≈ 50, then 3 decimals near the 99% ceiling,
              and a truncated five-decimal form near n = 100 (where naively
              rounding would tip "100%" — the value is{" "}
              {formatProb(pAtLeastTwoShare(100))}, not 100%).
            </p>
          </section>

          <section aria-labelledby="real">
            <h2 id="real" className="h2-section">
              Does the real world match?
            </h2>
            <p className="mt-3">
              The textbook calculation assumes <strong>365 equally
              likely</strong> birth dates. Real U.S. births aren't quite
              uniform — September is a peak month and Christmas Day a dip,
              as the{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birthday Rarity Calculator
              </Link>{" "}
              page documents in full. Does that clustering change the
              answer?
            </p>
            <p>
              Slightly, and in one direction only. Using the actual U.S.
              date frequencies (1994–2014, FiveThirtyEight rarity dataset;
              February 29 set aside and the remaining 365 dates
              renormalised), the probability at <strong>n = 23</strong> is{" "}
              <strong>≈{(REAL.pSharedRealDist * 100).toFixed(1)}%</strong>{" "}
              ({REAL.trials.toLocaleString()}-trial seeded Monte Carlo) —
              about{" "}
              <strong>
                {REAL.liftPp >= 0 ? "+" : ""}
                {REAL.liftPp.toFixed(2)} percentage points
              </strong>{" "}
              higher than the 50.73% textbook figure.
            </p>
            <p>
              That's not a fluke of one sample. A standard result in
              probability says a uniform distribution{" "}
              <strong>minimises</strong> the collision probability over any
              alphabet of the same size — Schur-convexity of the per-pair
              match rate, with a clean proof — so any real-world clustering
              can only push the figure up, never down. A September peak and
              a Christmas dip both make matching pairs slightly more likely
              than the textbook count, never less. The lift is small here
              because U.S. births are close to uniform; in a population
              with sharper clustering, the lift would be larger.
            </p>
          </section>

          <section aria-labelledby="variants">
            <h2 id="variants" className="h2-section">
              Variations on the problem
            </h2>
            <p className="mt-3">
              The classic problem is one event in a family. Two natural
              variants change the threshold dramatically — one upward
              (requiring three matches instead of two pushes it past 80),
              one downward (relaxing to "within a day" pulls it below
              15). Both are computed in-house and dual-path verified at
              build time against the closed-form derivation.
            </p>
            <VariantsCurveSVG />

            <h3 id="variant-triple" className="h3-sub mt-8">
              At least three people share a birthday
            </h3>
            <p className="mt-3">
              The closed form sums over the number of dates that host an
              exact pair. With i such double-dates and n − 2i remaining
              singleton-dates among 365:
            </p>
            <p className="mt-3 font-mono text-sm bg-ink-50 border border-ink-100 rounded-md px-3 py-3 leading-7">
              P(no triple) = Σ<sub>i=0..⌊n/2⌋</sub> [ C(365, i) · C(365−i,
              n−2i) · n! / 2<sup>i</sup> ] / 365<sup>n</sup>
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Probability that at least three people in a group of n
                  share a birthday.
                </caption>
                <thead>
                  <tr>
                    <th className="text-left">n people</th>
                    <th className="text-right">P(at least 3 share)</th>
                  </tr>
                </thead>
                <tbody>
                  {TRIPLE_TABLE_ROWS.map((row) => {
                    const p = pAtLeastTriple(row.n);
                    return (
                      <tr
                        key={row.n}
                        className={row.emphasis ? "font-bold" : ""}
                      >
                        <td className="tabular-nums">{row.n}</td>
                        <td className="text-right tabular-nums">
                          {formatProb(p)}
                          {row.emphasis ? " (first past 50%)" : ""}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              The triple version needs about 3.8× more people than the
              pair version (88 vs 23) because the event requires a
              coincidence of coincidences — three matches against the
              same date, not just any pair. The threshold matches the
              published value in the Wikipedia "Birthday problem"
              extensions article.
            </p>

            <h3 id="variant-near-match" className="h3-sub mt-8">
              Birthdays within one day of each other (near-match)
            </h3>
            <p className="mt-3">
              <strong>Variant definition:</strong> "within one calendar
              day, non-circular, 365-day year." Two people count as a
              near-match if their birthdays differ by 0 or 1 day, where
              days are integers from 1 to 365 on a linear calendar (Jan 1
              and Dec 31 are NOT treated as adjacent). Other variants in
              the literature (within zero, circular calendar, 366 days)
              give different numbers — this page commits to one and
              labels it.
            </p>
            <p>
              Counting ordered n-tuples of days with all pairwise gaps ≥
              2 gives n! · C(365 − n + 1, n) configurations, which
              simplifies to:
            </p>
            <p className="mt-3 font-mono text-sm bg-ink-50 border border-ink-100 rounded-md px-3 py-3 leading-7">
              P(no two within 1 day) = (365 − n + 1)! / [(365 − 2n + 1)! ·
              365<sup>n</sup>]
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Probability that at least two people in a group of n
                  have birthdays within one calendar day of each other,
                  non-circular 365-day calendar.
                </caption>
                <thead>
                  <tr>
                    <th className="text-left">n people</th>
                    <th className="text-right">P(any pair within 1 day)</th>
                  </tr>
                </thead>
                <tbody>
                  {NEAR_MATCH_TABLE_ROWS.map((row) => {
                    const p = pAtLeastNearMatch(row.n);
                    return (
                      <tr
                        key={row.n}
                        className={row.emphasis ? "font-bold" : ""}
                      >
                        <td className="tabular-nums">{row.n}</td>
                        <td className="text-right tabular-nums">
                          {formatProb(p)}
                          {row.emphasis ? " (first past 50%)" : ""}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              Relaxing "exact match" to "within one day" collapses the
              threshold from 23 to 14 — each person effectively claims
              three calendar days instead of one, so the room fills up
              faster. Cited threshold: Wikipedia "Birthday problem —
              Near matches", originally Abramson and Moser (1970).
            </p>
          </section>

          <section aria-labelledby="crypto">
            <h2 id="crypto" className="h2-section">
              Where it matters: the birthday attack
            </h2>
            <p className="mt-3">
              The combinatorics shows up in cryptography under the name{" "}
              <em>birthday attack</em>. For a hash function with an n-bit
              output (so 2<sup>n</sup> possible values), a collision is
              expected after roughly{" "}
              <strong>
                2<sup>n/2</sup>
              </strong>{" "}
              attempts — the square root of the output space, not the
              full space.<sup className="text-xs">[1]</sup> The mechanism
              is the same one as the room of 23: every pair of hashes
              you've computed is a fresh chance to match, and C(k, 2)
              grows like k² / 2.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="data-table">
                <caption className="sr-only">
                  Output sizes and theoretical birthday bounds for three
                  production hash functions.
                </caption>
                <thead>
                  <tr>
                    <th className="text-left">Hash</th>
                    <th className="text-right">Output bits</th>
                    <th className="text-right">Naive search</th>
                    <th className="text-right">Birthday bound</th>
                  </tr>
                </thead>
                <tbody>
                  {HASH_ROWS.map((h) => (
                    <tr key={h.name}>
                      <td className="font-semibold">{h.name}</td>
                      <td className="text-right tabular-nums">{h.bits}</td>
                      <td className="text-right tabular-nums">
                        ~2<sup>{h.bits}</sup>
                      </td>
                      <td className="text-right tabular-nums font-semibold text-accent-700">
                        ~2<sup>{h.birthdayExp}</sup>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4">
              <strong>The real-world hook — SHAttered (2017).</strong> A
              team at Google and CWI Amsterdam (Marc Stevens, Elie
              Bursztein, Pierre Karpman, Ange Albertini, Yarik Markov)
              published the first practical SHA-1 collision: two
              different PDF files that produce identical SHA-1 hashes.
              Reported attack cost:{" "}
              <strong>{SHATTERED_COST}</strong>. The result ended SHA-1
              for security use — browsers dropped SHA-1 certificate
              support, Git issued warnings on SHA-1 collisions, and TLS
              deprecated it.
            </p>

            <HashAttackScaleSVG />

            <h3 id="crypto-caveat" className="h3-sub mt-8">
              Theoretical birthday bound is not "broken in practice"
            </h3>
            <p className="mt-3">
              The birthday bound is a <strong>floor</strong> on
              generic-attack cost — it assumes the attacker can only
              hash random inputs and look for collisions. Real hash
              functions have algebraic structure that cryptanalysts
              exploit, and the practical collision cost can be much
              lower than the birthday bound suggests:
            </p>
            <ul className="mt-3 list-disc pl-6 space-y-2">
              {HASH_ROWS.map((h) => (
                <li key={h.name}>
                  <strong>{h.name}</strong> — birthday bound ~2
                  <sup>{h.birthdayExp}</sup>. {h.practical}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              The page's framing: distinguish the <em>theoretical
              birthday bound</em> (the easiest possible generic attack,
              the floor) from <em>broken in practice</em> (a specific
              cryptanalytic weakness in a specific hash that does much
              better than the birthday bound). Both numbers matter, and
              they answer different questions.
            </p>
            <p className="text-sm text-ink-500">
              Standard references: the{" "}
              <a
                href="https://csrc.nist.gov/glossary/term/birthday_attack"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                NIST Computer Security Resource Center glossary entry for
                "birthday attack"
              </a>
              , the Wikipedia "Birthday attack" article, and the SHAttered
              announcement (shattered.io).
            </p>
            <p className="mt-4 text-xs text-ink-500">
              [1] We use the standard 2<sup>n/2</sup> approximation; a
              more exact treatment gives roughly 1.25× that, which
              doesn't change the security picture.
            </p>
          </section>

          <section aria-labelledby="guarantee">
            <h2 id="guarantee" className="h2-section">
              How many people guarantee a match?
            </h2>
            <p className="mt-3">
              <strong>367.</strong> The calendar has 366 possible dates
              (including February 29). The pigeonhole principle —
              n + 1 pigeons in n holes — says any group of 367 people must
              contain at least two who share a date. At 366 a perfect
              non-collision is still mathematically possible (everyone gets
              their own unique calendar slot); at 367 it isn't.
            </p>
            <p>
              In practice the curve hits "near-certainty" much earlier than
              the guarantee — 99.9% by 70 people — which is the more
              practically useful number for, say, room-sizing intuitions.
            </p>
          </section>
        </div>
      </article>

      {/* Methodology */}
      <section
        aria-labelledby="methodology"
        className="container-page mt-16 border-t border-ink-100 pt-10"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="methodology" className="h2-section">
            How this page is built
          </h2>
          <p className="mt-3 prose-body">
            The classical probabilities on this page are computed directly
            in the browser using the closed-form complement P(no shared) =
            ∏ (365 − k) / 365 for k = 0..n−1. No table is hard-coded; every
            figure is computed. A build-time sanity gate cross-checks the
            implementation against the dossier's verified anchors at
            n = 5, 22, 23, 41, 57, 70 and 253 (for the "matches you"
            variant), plus the smallest-n thresholds at 50%, 99% and 99.9%.
            The build refuses to ship if any drifts.
          </p>
          <p className="mt-3 prose-body">
            The two variants — triple-birthday and "within 1 day" — are
            each computed two ways at build time, and the build fails if
            the paths disagree. The triple closed form is checked at every
            n from 2 to 100 against a state-space DP over
            (people-placed, dates-with-2-people), agreement to within
            ±10<sup>−12</sup>. The near-match closed form is checked
            against exhaustive brute-force enumeration of all 365<sup>n</sup>{" "}
            ordered tuples at n = 2 (133K tuples) and n = 3 (48.6M
            tuples) — agreement to within ±10<sup>−12</sup>. The cited
            50% thresholds (n = 88 for triple, n = 14 for near-match)
            match the values published in the Wikipedia "Birthday
            problem" extensions.
          </p>
          <p className="mt-3 prose-body">
            The cryptographic figures are dossier-locked and tripwire-asserted
            at build time: MD5 = 128 bits, SHA-1 = 160 bits, SHA-256 = 256 bits;
            any drift fails the build. The SHAttered attack cost is treated
            as a quoted figure from the SHAttered team's announcement
            (committed as a frozen string literal); no derived claim on
            the page depends on the exact exponent.
          </p>
          <p className="mt-3 prose-body">
            The real-distribution figure (~{(REAL.pSharedRealDist * 100).toFixed(1)}%
            at n = 23) comes from a seeded Monte Carlo over the BirthdayLab
            rarity dataset: {REAL.trials.toLocaleString()} trials, seed{" "}
            {REAL.seed}, February 29 excluded and the remaining 365-day
            weights renormalised so they sum to one. The Monte Carlo is
            deterministic across builds. The single number is committed to
            <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded ml-1">
              data/paradox-realworld.json
            </code>{" "}
            for SSR. The underlying rarity data is the FiveThirtyEight
            U.S. births series (CC BY 4.0); the cross-link goes back to{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the rarity calculator
            </Link>{" "}
            for the source notes.
          </p>
          <p className="mt-3 prose-body">
            The "Simulate a room" button uses a small client-side
            Mulberry32 PRNG (seeded per session) to roll fresh birthdays.
            The empirical / theoretical counter is intended to demonstrate
            convergence — given enough simulations the empirical rate
            settles within a percentage point of the closed-form value. The
            simulator is illustrative, not the source of any figure quoted
            elsewhere on the page.
          </p>
          <p className="mt-3 prose-body text-sm text-ink-500">
            Page last reviewed{" "}
            <time
              dateTime={LAST_UPDATED}
              className="font-medium text-ink-700"
            >
              {formatHuman(LAST_UPDATED)}
            </time>
            . See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the dataset registry and refresh cadence.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq" className="h2-section">
            Frequently asked questions
          </h2>
          <div className="mt-6 divide-y divide-ink-100 border-y border-ink-100">
            {FAQ_ITEMS.map((it) => (
              <details key={it.q} className="group py-4">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-lg font-semibold text-ink-950">
                  <span>{it.q}</span>
                  <span
                    aria-hidden
                    className="mt-1 inline-block w-5 h-5 shrink-0 rounded-full bg-ink-100 text-ink-700 text-sm leading-5 text-center group-open:bg-accent group-open:text-white"
                  >
                    ?
                  </span>
                </summary>
                <div className="mt-3 prose-body">
                  <p>{it.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Interlinks */}
      <section className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2-section">Related on BirthdayLab</h2>
          <p className="mt-3 prose-body">
            For the real US birth-date distribution that drives the ≈
            {(REAL.pSharedRealDist * 100).toFixed(1)}% figure above, see the{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Rarity Calculator
            </Link>
            . To work in the other direction — from a date of birth to an
            exact age and life expectancy — use the{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Age Calculator
            </Link>
            . Source notes and refresh cadence live on the{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              methodology page
            </Link>
.
          </p>
          <p className="mt-3 prose-body">
            For the monthly view of the same data — the 12-month
            ranking and the two-senses "most common birth month"
            answer — see{" "}
            <Link
              href="/birth-month"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth Month
            </Link>
            .{" "}
            <Link
              href="/birthday-twins"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birthday Twins
            </Link>{" "}
            estimates the count of people who share a specific date
            (~22M worldwide on a typical date; scaled by U.S.
            birth-frequency).
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdGraph(graph) }}
      />
    </>
  );
}

function formatHuman(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${months[m - 1]} ${d}, ${y}`;
}
