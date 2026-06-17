import type { Metadata } from "next";
import Link from "next/link";
import {
  LAST_UPDATED,
  OPERATOR_CONTACT_EMAIL,
  OPERATOR_JURISDICTION,
  OPERATOR_LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import {
  breadcrumbList,
  jsonLdGraph,
  siteGraph,
  webPageNode,
} from "@/lib/schema";

const TITLE = `About ${SITE_NAME}`;
const DESCRIPTION =
  "What BirthdayLab is, who runs it, the primary sources it draws on, and how every figure is computed, verified, and reviewed before a page ships.";
const PAGE_URL = `${SITE_URL}/about`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
};

export default function AboutPage() {
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "About", url: PAGE_URL },
    ]),
    webPageNode({
      type: "AboutPage",
      url: PAGE_URL,
      title: TITLE,
      description: DESCRIPTION,
    }),
    ...siteGraph(),
  ];

  return (
    <>
      <section className="container-page pt-10 sm:pt-14">
        <div className="mx-auto max-w-3xl">
          <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
            <Link href="/" className="hover:text-ink-900">
              Home
            </Link>{" "}
            <span aria-hidden>›</span> About
          </nav>
          <h1 className="mt-3 h1-hero">About {SITE_NAME}</h1>
        </div>
      </section>

      <article className="container-page mt-8">
        <div className="mx-auto max-w-prose prose-body space-y-10">
          <section aria-labelledby="what">
            <h2 id="what" className="h2-section">
              What {SITE_NAME} is
            </h2>
            <p className="mt-3">
              {SITE_NAME} is a focused data-and-tools site about everything
              encoded in a date of birth — how rare it is, the day of the
              week it fell on, the month and the generation it belongs to,
              whether it's a leap day, how many people share it, and the
              demographics behind when people are born. The audience is
              anyone curious about the data behind their own birthday or
              someone else's.
            </p>
            <p>
              The site is small by design. A tight cluster of substantial,
              interactive pages — each built from primary data — does the
              work that thousands of thin per-date pages cannot. Every
              tool computes its answer in your browser; no inputs are
              sent to or stored on our application servers.
            </p>
          </section>

          <section aria-labelledby="who">
            <h2 id="who" className="h2-section">
              Who runs it
            </h2>
            <p className="mt-3">
              {SITE_NAME} is operated by{" "}
              <strong>{OPERATOR_LEGAL_NAME}</strong>, a company registered
              in {OPERATOR_JURISDICTION}.{" "}
              {OPERATOR_LEGAL_NAME} is an independent operator of
              data-driven reference sites. The Organization metadata on
              every page links back to this page as the human-readable
              counterpart of the sitewide schema.
            </p>
            <p>
              Day-to-day editorial and engineering work — the dossiers,
              the prose, the SVG visualisations, the build-time sanity
              gates — is done by a small team. We don't outsource writing
              or republish other sites' tables; we don't run a content
              farm.
            </p>
          </section>

          <section aria-labelledby="sourcing">
            <h2 id="sourcing" className="h2-section">
              How {SITE_NAME} is built — the sourcing standard
            </h2>
            <p className="mt-3">
              This is the most important section on the page, because it
              describes the line that separates {SITE_NAME} from
              auto-generated or spun content. Everything on the site is
              built from <strong>primary, authoritative sources</strong>{" "}
              that we name in plain text on each page.
            </p>
            <p>
              The primary sources we draw on:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-base">
              <li>
                <strong>U.S. CDC / NCHS National Vital Statistics System</strong>{" "}
                — final U.S. births by year, the natality data brief
                series (Data Brief 535 for the 2024 final), and the
                Natality Trends data-visualisation series for the
                1909–present arc. Used on the Birth Statistics hub, the
                Birth-Rate Trends page, and the per-day figure on Birthday
                Twins.
              </li>
              <li>
                <strong>U.S. Social Security Administration — Period Life Table, 2023</strong>{" "}
                (2026 Trustees Report) — life expectancy by age, used on
                the Age Calculator.
              </li>
              <li>
                <strong>United Nations World Population Prospects, 2024 Revision</strong>{" "}
                — global births and population. Used on Birth Statistics,
                Birth-Rate Trends, and Birthday Twins.
              </li>
              <li>
                <strong>U.S. Census Bureau</strong> — population estimates
                used on Birthday Twins.
              </li>
              <li>
                <strong>FiveThirtyEight U.S. births by date dataset</strong>{" "}
                — 1994–2014 daily birth records (CDC/NCHS 1994–2003 + SSA
                2004–2014), used under the Creative Commons Attribution
                4.0 licence. Underlies the Birthday Rarity Calculator,
                Day of the Week Born, Birth Month, and the
                date-frequency scaling on Birthday Twins.
              </li>
              <li>
                <strong>U.S. Naval Observatory + NIST</strong> — for the
                Gregorian leap-year rule and the length of the tropical
                year. Used on the Leap Year Calculator.
              </li>
              <li>
                <strong>Pew Research Center + McCrindle Research</strong>{" "}
                — for the generation birth-year ranges. Pew is credited
                for Silent through Gen Z; McCrindle for Gen Alpha and Gen
                Beta. The Generation Calculator names each attribution
                explicitly.
              </li>
            </ul>
            <p className="mt-3">
              <strong>Figures are computed, not copied.</strong> The
              rarity dataset is reduced from 85.4 million daily birth
              records by code in the repository, not from a third-party
              summary table. A build-time sanity gate cross-checks every
              page's anchor figures against the dossier — if a number
              drifts beyond tolerance, the build refuses to ship.
            </p>
            <p>
              <strong>Verified-or-omitted.</strong> If a number can't be
              traced to a primary source, it doesn't go on the site.
              Estimates (like the worldwide birthday-twin count on{" "}
              <Link
                href="/birthday-twins"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Birthday Twins
              </Link>
              ) are labelled as estimates and prefixed with a tilde so a
              reader can never mistake an approximation for an exact
              figure.
            </p>
            <p>
              <strong>Original tools and visualisations.</strong> Every
              calculator, every SVG chart, every count-up animation, every
              live ticker on the site was built specifically for{" "}
              {SITE_NAME}. We use no embedded third-party calculators, no
              charting libraries, and no spun text. The interactive
              experience is part of the substance, not decoration.
            </p>
          </section>

          <section aria-labelledby="tools">
            <h2 id="tools" className="h2-section">
              What you'll find on the site
            </h2>
            <p className="mt-3">
              A short tour of the main tools — each links to the methodology
              for its own page:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-base">
              <li>
                <Link
                  href="/"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Birthday Rarity Calculator
                </Link>{" "}
                — rank any date among the 365 + Feb 29.
              </li>
              <li>
                <Link
                  href="/age-calculator"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Age Calculator
                </Link>{" "}
                — exact age in years/months/days plus a life-expectancy
                module from the SSA period life table.
              </li>
              <li>
                <Link
                  href="/birthday-paradox"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Birthday Paradox
                </Link>{" "}
                — the 23-for-50.7% result, a real-distribution simulator,
                and the cryptographic twist.
              </li>
              <li>
                <Link
                  href="/birth-statistics"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Birth Statistics
                </Link>{" "}
                hub — U.S. and world births by day / hour / minute / second.
              </li>
              <li>
                <Link
                  href="/birth-rate-trends"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Birth-Rate Trends
                </Link>{" "}
                — the 1909–present U.S. arc, downloadable CSV.
              </li>
              <li>
                <Link
                  href="/day-of-week-born"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Day of the Week Born
                </Link>{" "}
                — Tuesday is the busiest U.S. birth day; weekends are
                quietest.
              </li>
              <li>
                <Link
                  href="/birth-month"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Birth Month
                </Link>{" "}
                — the per-day vs total split (September leads per day,
                August by total).
              </li>
              <li>
                <Link
                  href="/leap-year"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Leap Year
                </Link>{" "}
                — live countdown to Feb 29, 2028, plus the century-rule
                math.
              </li>
              <li>
                <Link
                  href="/generation-calculator"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Generation Calculator
                </Link>{" "}
                — Pew through Gen Z; McCrindle for Alpha and Beta, with
                the 2010–2012 overlap shown.
              </li>
              <li>
                <Link
                  href="/birthday-countdown"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Birthday Countdown
                </Link>{" "}
                — live ticker to your next birthday.
              </li>
              <li>
                <Link
                  href="/birthday-twins"
                  className="underline decoration-ink-300 hover:decoration-ink-700"
                >
                  Birthday Twins
                </Link>{" "}
                — how many people share a date, scaled by the date's
                actual U.S. birth frequency.
              </li>
            </ul>
          </section>

          <section aria-labelledby="corrections">
            <h2 id="corrections" className="h2-section">
              Accuracy and corrections
            </h2>
            <p className="mt-3">
              We aim to be wrong as rarely as possible and to fix it
              quickly when we are. If you find a figure that doesn't
              match its cited source, write to{" "}
              <a
                href={`mailto:${OPERATOR_CONTACT_EMAIL}`}
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                {OPERATOR_CONTACT_EMAIL}
              </a>
              {" "}with the page URL and the specific number. Verified
              corrections are applied promptly; the page's last-reviewed
              date is bumped in the same commit.
            </p>
          </section>

          <section aria-labelledby="contact">
            <h2 id="contact" className="h2-section">
              Contact
            </h2>
            <p className="mt-3">
              The contact address is{" "}
              <a
                href={`mailto:${OPERATOR_CONTACT_EMAIL}`}
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                {OPERATOR_CONTACT_EMAIL}
              </a>{" "}
              or via the{" "}
              <Link
                href="/contact"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                contact page
              </Link>
              . For data-handling and privacy questions, see the{" "}
              <Link
                href="/privacy"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                privacy page
              </Link>
              .
            </p>
            <p className="text-sm text-ink-500">
              Last reviewed{" "}
              <time dateTime={LAST_UPDATED} className="font-medium">
                {formatHuman(LAST_UPDATED)}
              </time>
              .
            </p>
          </section>
        </div>
      </article>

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
