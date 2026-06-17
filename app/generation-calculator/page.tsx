import type { Metadata } from "next";
import Link from "next/link";
import GenAnswerCapsule from "@/components/gen/GenAnswerCapsule";
import GenTool from "@/components/gen/GenTool";
import GenTable from "@/components/gen/GenTable";
import GenTimelineSVG from "@/components/gen/GenTimelineSVG";
import OverlapDetailSVG from "@/components/gen/OverlapDetailSVG";
import FAQ from "@/components/FAQ";
import { LAST_UPDATED, SITE_URL } from "@/lib/constants";
import {
  GENERATIONS,
  parseGenYearParam,
} from "@/lib/generations";
import { buildGenerationMetadata } from "@/lib/seo";
import {
  articleGeneration,
  breadcrumbList,
  faqPage,
  jsonLdGraph,
  webApplicationGeneration,
} from "@/lib/schema";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ year?: string | string[] }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildGenerationMetadata(sp);
}

const TITLE = "What Generation Am I? (Generation Calculator)";
const DESCRIPTION =
  "Enter your birth year to find your generation. Boomer, Gen X, Millennial, Gen Z (Pew Research Center) or Gen Alpha / Gen Beta (McCrindle Research) — with the real birth-year ranges and where they overlap.";
const PAGE_URL = `${SITE_URL}/generation-calculator`;

const FAQ_ITEMS = [
  {
    q: "What generation am I?",
    a: "Enter your birth year in the tool above. The lookup maps it to a Pew Research Center range (Silent through Gen Z) or a McCrindle Research range (Gen Alpha 2010–2024, Gen Beta 2025–2039).",
  },
  {
    q: "What are the generation birth years?",
    a: "Silent 1928–1945, Baby Boomers 1946–1964, Gen X 1965–1980, Millennials 1981–1996, Gen Z 1997–2012 (all Pew Research Center). Gen Alpha 2010–2024 and Gen Beta 2025–2039 (both McCrindle Research, not Pew). The Greatest / G.I. Generation is informally placed at roughly 1901–1927.",
  },
  {
    q: "Is Gen Alpha an official generation?",
    a: "No. Gen Alpha is a convention introduced by McCrindle Research, an Australian social-research firm. It is not defined by the Pew Research Center, the U.S. Census Bureau, or any government body. Gen Beta (2025–2039) is the same — useful shorthand, not an official classification.",
  },
  {
    q: "What comes after Gen Z?",
    a: "Generation Alpha (2010–2024), then Generation Beta (2025–2039), both per McCrindle Research. The Pew Research Center has not officially named Gen Z's successors. That's the reason there are two visible naming systems on this page.",
  },
  {
    q: "What's a Zillennial?",
    a: "An informal label for people born around 1993–1998, on the cusp between Millennials and Gen Z. Like 'Xennial' (the Gen X / Millennial cusp, ~1977–1983), it's popular conversational shorthand — not an official generation.",
  },
];

export default async function GenerationCalculatorPage({
  searchParams,
}: {
  searchParams: Promise<{ year?: string | string[] }>;
}) {
  const sp = await searchParams;
  const rawYear = Array.isArray(sp.year) ? sp.year[0] : sp.year;
  const initialYear = parseGenYearParam(rawYear);

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Generation Calculator", url: PAGE_URL },
    ]),
    webApplicationGeneration(),
    articleGeneration({ title: TITLE, description: DESCRIPTION, url: PAGE_URL }),
    faqPage(FAQ_ITEMS),
  ];

  return (
    <>
      <section className="container-page pt-10 sm:pt-16">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>{" "}
            <span aria-hidden>›</span> Generation Calculator
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Generation Calculator
            </p>
            <h1 className="mt-2 h1-hero">What Generation Am I?</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              Enter your birth year and we'll map it to a generation —
              with each range attributed to its actual source, the
              2010–2012 Gen Z / Gen Alpha overlap explained, and the
              Xennial / Zillennial cusps clearly labeled informal.
            </p>
          </div>
        </div>
      </section>

      <GenAnswerCapsule />

      <GenTool initialYear={initialYear} />

      <section className="container-page mt-12">
        <div className="mx-auto max-w-3xl">
          <GenTable />
        </div>
      </section>

      {/* Body timeline — suppressed when result is active (the result
          block carries the marked version). Standing T1 rule: never
          render the same chart twice on screen. */}
      {initialYear === null ? (
        <section className="container-page mt-12">
          <div className="mx-auto max-w-4xl">
            <GenTimelineSVG />
          </div>
        </section>
      ) : null}

      {/* Editorial body */}
      <article id="explainer" className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-prose prose-body space-y-12">
          <section aria-labelledby="ranges">
            <h2 id="ranges" className="h2-section">
              What are the generation birth years?
            </h2>
            <p className="mt-3">
              The widely used ranges, in order, are the Silent Generation
              (1928–1945), <strong>Baby Boomers</strong> (1946–1964),{" "}
              <strong>Generation X</strong> (1965–1980),{" "}
              <strong>Millennials</strong> (1981–1996), and{" "}
              <strong>Generation Z</strong> (1997–2012). All five come
              from the Pew Research Center, which set the Millennial
              endpoint at 1996 in 2018 and the Gen Z range as its
              working definition.
            </p>
            <p>
              After that, the labels switch sources.{" "}
              <strong>Generation Alpha</strong> (2010–2024) and{" "}
              <strong>Generation Beta</strong> (2025–2039) come from
              McCrindle Research, an Australian social-research firm —
              not Pew, not a government body. The full attributed table
              sits above this section; the visual timeline shows the
              same ranges with Pew and McCrindle distinguished.
            </p>
            <p>
              The Boomer span is the longest on the table at 19 years; a
              typical Pew generation runs around 15 to 18 years. Pew has
              noted that boundaries are not crisp and that generation
              labels are most useful as a tool for comparing people at
              similar life stages, not as a fixed classification.
            </p>
          </section>

          <section aria-labelledby="official">
            <h2 id="official" className="h2-section">
              Who defines these — and is Gen Alpha official?
            </h2>
            <p className="mt-3">
              The short answer:{" "}
              <strong>
                Pew Research Center defines Silent through Gen Z;
                Generation Alpha and Generation Beta come from McCrindle
                Research, not Pew, and not any government body
              </strong>
              . That distinction matters because most generation calculators
              flatten it — they print "Gen Alpha (2010–2024)" alongside
              the Pew ranges as if it were the same kind of fact.
            </p>
            <p>
              Pew Research Center is the United States' most widely cited
              source for generational analysis; its ranges (Silent
              through Gen Z) are the de-facto standard in U.S. journalism
              and policy work. McCrindle Research is an Australian firm
              that coined "Generation Alpha" and later "Generation Beta"
              as conventions to extend the alphabet after Gen Z. Both
              are reputable; they are not equivalent in scope.
            </p>
            <p>
              There is also a real overlap. Pew runs Gen Z through 2012,
              while McCrindle starts Gen Alpha in 2010. For births in
              2010, 2011, or 2012, two equally valid framework labels
              apply: Gen Z under Pew, Gen Alpha under McCrindle. We show
              both in the tool's result rather than pick one — the
              dossier's signature framing of "two frameworks, both
              right."
            </p>
            <OverlapDetailSVG />
            <p className="mt-4">
              No generation labels in this set are U.S. government
              classifications, the way age cohorts in Census tables are.
              The Census Bureau has occasionally used "Baby Boom" as a
              demographic descriptor (births 1946–1964) but does not
              maintain the rest of the names. "Generation X," "Gen Z,"
              and the McCrindle labels are research conventions that
              became popular shorthand.
            </p>
          </section>

          <section aria-labelledby="cusps">
            <h2 id="cusps" className="h2-section">
              What's a Zillennial / Xennial?
            </h2>
            <p className="mt-3">
              <strong>Xennials</strong> are an informal cusp identity for
              people born roughly{" "}
              <strong>1977 to 1983</strong>, on the Gen X / Millennial
              boundary. <strong>Zillennials</strong> (sometimes
              "Zennials") sit on the Millennial / Gen Z cusp, roughly{" "}
              <strong>1993 to 1998</strong>. Both cusp ranges are popular
              conversational shorthand — they are not official Pew or
              McCrindle ranges.
            </p>
            <p>
              When the tool above shows a cusp label, it appears as a
              note alongside the primary Pew classification — never as
              the headline. A 1981 birth year is a Millennial (Pew),
              with a Xennial cusp note. A 1996 birth year is a
              Millennial (Pew), with a Zillennial cusp note. We don't
              reclassify the primary attribution because the cusp
              identity is a folk term, useful as identity, not as a
              category.
            </p>
          </section>

          <section aria-labelledby="fuzzy">
            <h2 id="fuzzy" className="h2-section">
              Why are the boundaries fuzzy?
            </h2>
            <p className="mt-3">
              Generation boundaries shift over time. Pew set Millennials
              at 1981–1996 in 2018; before then various organizations
              had used different endpoints. Pew's Gen Z range is its
              working definition, not a final word. The boundaries are
              research conventions that have to balance two competing
              needs: enough years to form a meaningfully shared
              experience, and enough crispness to compare cohorts in
              data.
            </p>
            <p>
              In a May 2023 statement, the Pew Research Center stepped
              back from rigid generational labelling. It said it would
              use generational analysis only where the historical data
              allows meaningful same-life-stage comparisons; it would
              not default to generational framing as a primary lens; and
              it has not named Gen Z's successors. Generation Alpha and
              Generation Beta come from McCrindle, not from Pew picking
              up where it left off.
            </p>
            <p>
              That's the honest framing: <strong>generations are
              comparison tools, not rigid categories</strong>. Two
              people one year apart on either side of any boundary share
              almost everything. Two people fifteen years apart inside
              the same generation often share very little. The label is
              a starting point for asking questions, not a final answer.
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
            The lookup is a pure table — no dataset, no runtime fetch.
            Every range comes from one of two sources:{" "}
            <strong>the Pew Research Center</strong> for Silent through
            Gen Z, and <strong>McCrindle Research</strong> for Gen Alpha
            and Gen Beta. The Greatest / G.I. Generation is a pre-Pew
            naming convention with no single canonical authority; it's
            included for completeness with that caveat.
          </p>
          <p className="mt-3 prose-body">
            Both authorities are cited by name without an inline link —
            the same rule we apply elsewhere on the site when canonical
            URLs cannot be verified at build time. Pew's 2023 statement
            on stepping back from rigid generational framing is
            paraphrased above, not quoted; we don't print quotations we
            can't verify against a stable URL.
          </p>
          <p className="mt-3 prose-body">
            All data — the eight ranges, the two cusps, the source
            attributions — lives in a single file (
            <code>lib/generations.ts</code>). The tool result, the
            attributed table, the timeline SVG, the per-result OG card,
            and the JSON-LD schema all read from that one source, so a
            range can't accidentally drift between the headline and the
            citation.
          </p>
          <p className="mt-3 text-sm text-ink-500">
            See{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              full methodology
            </Link>{" "}
            for the source registry. Page last reviewed{" "}
            <time dateTime={LAST_UPDATED} className="font-medium text-ink-700">
              {formatHuman(LAST_UPDATED)}
            </time>
            .
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq" className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq" className="h2-section">
            Frequently asked questions
          </h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Interlinks */}
      <section className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="h2-section">Related on BirthdayLab</h2>
          <p className="mt-3 prose-body">
            For an exact age in years, months and days from any date of
            birth — plus life expectancy at that age — use{" "}
            <Link
              href="/age-calculator"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Age Calculator
            </Link>
            . For the day-level rarity of a specific date, see{" "}
            <Link
              href="/"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              the Birthday Rarity Calculator
            </Link>
            .
          </p>
          <p className="mt-3 prose-body">
            The Baby Boom that gave one of these generations its name is
            the centerpiece of{" "}
            <Link
              href="/birth-rate-trends"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Birth-Rate Trends
            </Link>{" "}
            (1909–present, with the peak and the long fall). For the
            weekday and the leap-year math behind any specific date of
            birth, see{" "}
            <Link
              href="/day-of-week-born"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Day of the Week Born
            </Link>{" "}
            and{" "}
            <Link
              href="/leap-year"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              Leap Year
            </Link>
            .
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
