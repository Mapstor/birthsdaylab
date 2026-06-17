import type { Metadata } from "next";
import Link from "next/link";
import BirthdayCountdownTool from "@/components/birthday/BirthdayCountdownTool";
import FAQ from "@/components/FAQ";
import { LAST_UPDATED, SITE_URL } from "@/lib/constants";
import { parseBirthdayParams } from "@/lib/countdown";
import { buildBirthdayCountdownMetadata } from "@/lib/seo";
import {
  articleBirthdayCountdown,
  breadcrumbList,
  faqPage,
  jsonLdGraph,
  webApplicationBirthdayCountdown,
} from "@/lib/schema";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ d?: string | string[]; y?: string | string[] }>;
}): Promise<Metadata> {
  const sp = await searchParams;
  return buildBirthdayCountdownMetadata(sp);
}

const TITLE = "Birthday Countdown — Days Until My Birthday";
const DESCRIPTION =
  "Count down to your next birthday — days, hours, minutes, and seconds. See the exact date, the day of the week it falls on, and the age you'll turn.";
const PAGE_URL = `${SITE_URL}/birthday-countdown`;

const FAQ_ITEMS = [
  {
    q: "How many days until my birthday?",
    a: "Enter your birthday above and the live timer counts the days, hours, minutes, and seconds until midnight on your next one — this year if the date is still ahead, otherwise next year.",
  },
  {
    q: "What day of the week will my next birthday be?",
    a: "The result block shows the weekday of your next birthday. The wider weekday-of-birth pattern (Tuesday is the most common U.S. birth day) is on the Day of the Week Born page.",
  },
  {
    q: "How does the countdown handle Feb 29 birthdays?",
    a: "If you enter Feb 29 and the current year isn't a leap year, you can choose whether to count to the next leap day (2028) or to your observed birthday on Feb 28 or March 1. See the Leap Year Calculator for the math.",
  },
  {
    q: "How is the countdown calculated?",
    a: "From your browser's current moment to midnight (UTC) on the target date. The hour and minute math comes from the wall clock — the day count is the number of full days between them.",
  },
];

export default async function BirthdayCountdownPage({
  searchParams,
}: {
  searchParams: Promise<{ d?: string | string[]; y?: string | string[] }>;
}) {
  const sp = await searchParams;
  const rawD = Array.isArray(sp.d) ? sp.d[0] : sp.d;
  const rawY = Array.isArray(sp.y) ? sp.y[0] : sp.y;
  const initialBirthday = parseBirthdayParams({
    d: rawD ?? null,
    y: rawY ?? null,
  });
  const ssrNowMs = Date.now();

  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Birthday Countdown", url: PAGE_URL },
    ]),
    webApplicationBirthdayCountdown(),
    articleBirthdayCountdown({
      title: TITLE,
      description: DESCRIPTION,
      url: PAGE_URL,
    }),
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
            <span aria-hidden>›</span> Birthday Countdown
          </nav>
          <div className="mt-3 text-center">
            <p className="text-sm font-semibold uppercase tracking-wider text-accent-600">
              Birthday Countdown
            </p>
            <h1 className="mt-2 h1-hero">Birthday Countdown</h1>
            <p className="mt-4 lede mx-auto max-w-2xl">
              Enter your birthday and we'll count down to it live — days,
              hours, minutes, and seconds — plus the exact date, the
              weekday it falls on, and the age you'll turn.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-label="Answer summary"
        className="container-page mt-6 sm:mt-10"
      >
        <div className="mx-auto max-w-3xl">
          <div className="card p-6 sm:p-8">
            <p className="lede">
              This page is a live countdown to your next birthday. Once
              you've entered your birth month and day, it shows the days,
              hours, minutes, and seconds until midnight on the date —
              alongside the day of the week it falls on and (if you add a
              birth year) the age you'll turn.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-800">
              If you were born on February 29, the tool offers a small
              choice — count to the next leap day (2028) or to February
              28 or March 1 in the years between. Everything is pure
              calendar math; nothing is sent to a server.
            </p>
          </div>
        </div>
      </section>

      <BirthdayCountdownTool
        initialBirthday={initialBirthday}
        ssrNowMs={ssrNowMs}
      />

      {/* Brief editorial */}
      <article className="container-page mt-16 sm:mt-20">
        <div className="mx-auto max-w-prose prose-body space-y-10">
          <section aria-labelledby="how">
            <h2 id="how" className="h2-section">
              How the countdown works
            </h2>
            <p className="mt-3">
              Your next birthday is this year's occurrence of your birth
              month and day if it's still ahead; otherwise it's next
              year's. The timer counts down to midnight (UTC) on that
              date. The day count is the number of full days between
              now and the target — the hour, minute, and second figures
              come from the same wall-clock arithmetic in your browser.
            </p>
          </section>

          <section aria-labelledby="leap-day">
            <h2 id="leap-day" className="h2-section">
              Leap-day birthdays
            </h2>
            <p className="mt-3">
              If you were born on February 29, the next calendar February
              29 is the next leap year — 2028, then 2032, 2036. In common
              years between, leaplings often observe their birthday on
              February 28 or March 1 (the legal date varies by
              jurisdiction). The toggle in the result block lets you
              choose which date the countdown targets.
            </p>
            <p>
              The wider leap-year math — the divisible-by-400 rule, the
              1-in-1,461 odds, the live countdown to Feb 29, 2028 — is on{" "}
              <Link
                href="/leap-year"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Leap Year Calculator
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="more">
            <h2 id="more" className="h2-section">
              What else your birthday tells you
            </h2>
            <p className="mt-3">
              For an exact age in years, months, and days from your date
              of birth — plus life expectancy at that age — use{" "}
              <Link
                href="/age-calculator"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Age Calculator
              </Link>
              . For how rare your specific date is across U.S. births,{" "}
              <Link
                href="/"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Birthday Rarity Calculator
              </Link>{" "}
              ranks it against the other 365 dates of the year.
            </p>
            <p>
              For the weekday-of-birth pattern (Tuesday is the most
              common U.S. birth day; weekends are quietest), see{" "}
              <Link
                href="/day-of-week-born"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Day of the Week Born
              </Link>
              . The generation a birth year maps to — Pew through Gen Z,
              McCrindle's Gen Alpha and Beta — is on{" "}
              <Link
                href="/generation-calculator"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                the Generation Calculator
              </Link>
              .
            </p>
          </section>
        </div>
      </article>

      {/* FAQ */}
      <section aria-labelledby="faq" className="container-page mt-16">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq" className="h2-section">
            Frequently asked questions
          </h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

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
            Pure calendar arithmetic — no dataset, no external API. The
            countdown target is computed UTC-side so the server-rendered
            HTML and the client-side hydration agree to the second; the
            live ticker runs against your browser's wall clock from
            there. Nothing is logged or sent off-device.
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
