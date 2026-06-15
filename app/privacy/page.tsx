import type { Metadata } from "next";
import Link from "next/link";
import { LAST_UPDATED, SITE_NAME, SITE_URL } from "@/lib/constants";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

const TITLE = "Privacy policy";
const DESCRIPTION =
  "What BirthdayLab stores, what third-party services we use, and how cookies work on this site.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/privacy` },
};

export default function PrivacyPage() {
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Privacy", url: `${SITE_URL}/privacy` },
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
            <span aria-hidden>›</span> Privacy
          </nav>
          <h1 className="mt-3 h1-hero">Privacy policy</h1>
          <p className="mt-4 lede">
            Plain-language summary of what {SITE_NAME} collects, what third
            parties we use, and how cookies behave on this site.
          </p>
        </div>
      </section>

      <article className="container-page mt-10">
        <div className="mx-auto max-w-prose prose-body space-y-6">
          <h2 className="h2-section">What we collect on the site itself</h2>
          <p>
            {SITE_NAME} does not require an account, does not store
            user-submitted dates on a server, and does not track individual
            visitors across the site. The Birthday Rarity Calculator runs
            entirely in your browser: the date you enter is used to look up
            an entry in a static JSON file shipped with the page, and the URL
            updates to a shareable deep link (e.g.{" "}
            <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
              /?d=09-09
            </code>
            ) so the same result can be reproduced or shared.
          </p>

          <h2 className="h2-section">Third-party services</h2>
          <p>
            The site is hosted on Vercel, which processes a standard web
            access log (IP address, timestamp, requested URL, user agent) as
            a normal part of serving a request. We use that log only for
            availability and abuse monitoring.
          </p>
          <p>
            We do not currently run advertising, analytics, or any third-party
            tracking scripts. When that changes, we will update this page
            before turning the integration on. If we run Google AdSense in
            the future, Google may use cookies (including the DoubleClick DART
            cookie) to serve ads based on your visit to this site and other
            sites — you can opt out at{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              google.com/settings/ads
            </a>
            . If we run analytics, we will list the provider and the data it
            collects here.
          </p>

          <h2 className="h2-section">Children</h2>
          <p>
            {SITE_NAME} is a general-audience reference site and does not
            knowingly collect personal information from children under 13.
          </p>

          <h2 className="h2-section">Contact</h2>
          <p>
            For privacy questions or removal requests, use the address on the{" "}
            <Link
              href="/contact"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              contact page
            </Link>
            .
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
