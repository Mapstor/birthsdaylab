import type { Metadata } from "next";
import Link from "next/link";
import { LAST_UPDATED, SITE_NAME, SITE_URL } from "@/lib/constants";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

const TITLE = "About BirthdayLab";
const DESCRIPTION =
  "What BirthdayLab is, how it's built, and the editorial rules behind every page.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutPage() {
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "About", url: `${SITE_URL}/about` },
    ]),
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
        <div className="mx-auto max-w-prose prose-body space-y-6">
          <p>
            {SITE_NAME} is a small, focused data site about everything
            encoded in a date of birth: how rare it is, what weekday it fell
            on, who shares it, and the demographics behind when people are
            born. We build a tight set of pages — interactive tools and
            explainers, sourced from primary natality data and published
            reference material — rather than a sprawling content farm.
          </p>
          <p>
            Everything you read on the site is verified to a primary source.
            We never fabricate a statistic, never invent personal experience,
            and never write something we can't trace back to a citation in
            the page's research dossier. When a fact can't be sourced, it
            doesn't appear; we don't fill space with hedging or padding.
          </p>
          <p>
            Phase 1 of the site is the rarity hero (this homepage) plus a
            small cluster of natality and date-math tools. Phase 2 expands
            into calendrical attributes — zodiac signs, birthstones, birth
            flowers, the Chinese zodiac — with each of the twelve pages in
            each set carrying its own genuinely distinct research dossier,
            not a templated paragraph with a variable swapped.
          </p>
          <p>
            The build is open about its constraints. See the{" "}
            <Link
              href="/methodology"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              methodology page
            </Link>{" "}
            for the source registry, the licensing, the refresh cadence, and
            the sanity gate that runs against every dossier-verified figure
            before a page ships.
          </p>
          <p className="text-sm text-ink-500">
            This page was last reviewed{" "}
            <time dateTime={LAST_UPDATED} className="font-medium">
              {formatHuman(LAST_UPDATED)}
            </time>
            .
          </p>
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
