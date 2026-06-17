import type { Metadata } from "next";
import Link from "next/link";
import ParadoxAnswerCapsule from "@/components/paradox/ParadoxAnswerCapsule";
import ParadoxTool from "@/components/paradox/ParadoxTool";
import PairsMisconceptionSVG from "@/components/paradox/PairsMisconceptionSVG";
import {
  CLASSIC_TABLE_ROWS,
  REAL,
  formatProb,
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
    a: "A cryptographic technique that uses the same combinatorics. A collision in a b-bit hash is expected after roughly 2^(b/2) tries — far fewer than the 2^b you might naively expect. This is why hash output sizes are chosen with the birthday bound in mind (the NIST CSRC glossary describes the technique formally).",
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
              and subtract from one. Imagine adding people to the room one
              at a time. Person 1 takes some date; person 2 has 364 of 365
              acceptable dates, person 3 has 363 of 365, and so on:
            </p>
            <p className="mt-3 font-mono text-sm bg-ink-50 border border-ink-100 rounded-md px-3 py-3 leading-7">
              P(no shared) = (365/365) × (364/365) × (363/365) × … × ((365 −
              n + 1) / 365)
              <br />
              P(at least two share) = 1 − P(no shared)
            </p>
            <p className="mt-3">
              Each factor is the chance the next person picks a date no one
              has yet. The product shrinks fast as n grows, because the
              numerators are falling while the denominators stay at 365.
              Worked at <strong>n = 5</strong>, you get P(no shared) ≈ 0.973,
              so P(at least two share) ≈ {formatProb(pAtLeastTwoShare(5))}.
              At <strong>n = 23</strong> the product has crossed 0.5; the
              complement is{" "}
              <strong>{formatProb(p23)}</strong>.
            </p>
            <p>
              The same probability ladder is in the capsule above and the
              chart in the tool. The landmarks are <strong>n = 23</strong>{" "}
              (first past 50%, {formatProb(p23)}), <strong>n = 41</strong>{" "}
              (first past 90%, {formatProb(p41)}), <strong>n = 57</strong>{" "}
              (first past 99%, {formatProb(p57)}), and{" "}
              <strong>n = 70</strong> (first past 99.9%, {formatProb(p70)}).
              Past about n = 80 the curve flattens against the ceiling.
            </p>
            {/* The probability curve lives in the tool's result block above
                (always present because the slider is live) — no duplicate
                rendering here. */}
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

          <section aria-labelledby="crypto">
            <h2 id="crypto" className="h2-section">
              Where it matters: the birthday attack
            </h2>
            <p className="mt-3">
              The combinatorics shows up in cryptography under the name{" "}
              <em>birthday attack</em>. If a hash function produces b-bit
              outputs (so 2<sup>b</sup> possible values), a collision is
              expected after only about{" "}
              <strong>
                2<sup>b/2</sup>
              </strong>{" "}
              random inputs — the square root of the output space, not the
              full space. The mechanism is the same one: every pair of
              hashes you've computed is a chance to match.
            </p>
            <p>
              For a 128-bit hash, that's <strong>≈2<sup>64</sup></strong>{" "}
              (about 1.8 × 10<sup>19</sup>) hashes for a roughly 50%
              collision chance — astronomically fewer than the 2
              <sup>128</sup> you'd naively expect, but still well out of
              practical reach for unstructured search. Cryptographic hash
              sizes are chosen with this bound in mind, which is one
              reason 128-bit hashes are considered deprecated for
              collision-resistance and modern hashes use 256 bits or more.
              The standard reference is the{" "}
              <a
                href="https://csrc.nist.gov/glossary/term/birthday_attack"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                NIST Computer Security Resource Center glossary entry for
                "birthday attack"
              </a>
              .
            </p>
            <p className="text-sm text-ink-500">
              A related consequence shows up wherever hash tables size
              themselves: the chance of a collision rises with the square
              root of the number of entries, not linearly with it.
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
