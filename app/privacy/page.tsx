import type { Metadata } from "next";
import Link from "next/link";
import {
  LAST_UPDATED,
  OPERATOR_CONTACT_EMAIL,
  OPERATOR_JURISDICTION,
  OPERATOR_LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
  SUPERVISORY_AUTHORITY,
} from "@/lib/constants";
import {
  breadcrumbList,
  jsonLdGraph,
  siteGraph,
  webPageNode,
} from "@/lib/schema";

const TITLE = "Privacy policy";
const DESCRIPTION =
  "What BirthdayLab collects, how the tools handle your inputs, and the services we plan to use for analytics and advertising at launch.";
const PAGE_URL = `${SITE_URL}/privacy`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
};

export default function PrivacyPage() {
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Privacy", url: PAGE_URL },
    ]),
    webPageNode({
      type: "WebPage",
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
            <span aria-hidden>›</span> Privacy
          </nav>
          <h1 className="mt-3 h1-hero">Privacy policy</h1>
          <p className="mt-4 lede">
            This page describes how {SITE_NAME} handles your information.
            It is written in present tense for what we do <em>today</em>{" "}
            and clearly marked future tense for services we plan to add
            (analytics, advertising, an EU/EEA consent banner). When those
            services are wired up, this page will be updated in the same
            deploy.
          </p>
        </div>
      </section>

      <article className="container-page mt-10">
        <div className="mx-auto max-w-prose prose-body space-y-10">
          <section aria-labelledby="who">
            <h2 id="who" className="h2-section">
              Who we are
            </h2>
            <p className="mt-3">
              {SITE_NAME} is operated by{" "}
              <strong>{OPERATOR_LEGAL_NAME}</strong>, a company
              registered in {OPERATOR_JURISDICTION}. For the purposes of
              EU data-protection law,{" "}
              {OPERATOR_LEGAL_NAME} is the data controller for this site.
              Contact for any privacy question or request is{" "}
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
              .
            </p>
          </section>

          <section aria-labelledby="what">
            <h2 id="what" className="h2-section">
              What we collect today
            </h2>
            <p className="mt-3">
              <strong>Tool inputs are processed in your browser.</strong>{" "}
              Every calculator on this site — the Birthday Rarity
              Calculator, Age Calculator, Day of the Week Born, Leap Year,
              Generation Calculator, Birthday Countdown, Birthday Twins,
              and the Birthday Paradox simulator — runs as client-side
              JavaScript. The date or year you enter is computed in your
              browser and is never sent to or stored by our application.
            </p>
            <p>
              When you press Calculate (or load a shared deep-link like{" "}
              <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
                ?d=08-15
              </code>
              ), the URL in your address bar updates so the result is
              shareable and reproducible. We don't capture that input on
              our application servers — there are no application servers
              that receive it.
            </p>
            <p>
              <strong>Standard hosting logs.</strong> The site is served
              from Vercel. As with any web service, the hosting provider's
              standard HTTP request logs may record requested URLs (which
              can include the query parameters of a shared deep-link),
              along with timestamp, IP address, and user agent. These
              logs exist for operational and security purposes only —
              they are not joined to identity, not used for analytics, and
              not used for advertising.
            </p>
            <p>
              <strong>No accounts, no logins, no submitted PII.</strong>{" "}
              We do not run user accounts, comment systems, or forms that
              store personal information. The only personal information
              that reaches us is what you choose to put in the body of an
              email when you write to the contact address above.
            </p>
          </section>

          <section aria-labelledby="cookies">
            <h2 id="cookies" className="h2-section">
              Cookies and similar technologies
            </h2>
            <p className="mt-3">
              At the moment, {SITE_NAME} does not set any first-party
              cookies and does not embed any third-party analytics or
              advertising scripts. The sections below describe the
              categories we plan to use at launch.
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1.5 text-base">
              <li>
                <strong>Essential.</strong> None today. We do not use any
                cookies that would qualify as strictly necessary for the
                site to function.
              </li>
              <li>
                <strong>Analytics (planned).</strong> See "Analytics" below.
              </li>
              <li>
                <strong>Advertising (planned).</strong> See "Advertising"
                below.
              </li>
            </ul>
            <p className="mt-3">
              Non-essential cookies will only fire after the visitor's
              consent in regions that require it (see the consent section).
            </p>
          </section>

          <section aria-labelledby="analytics">
            <h2 id="analytics" className="h2-section">
              Analytics (planned)
            </h2>
            <p className="mt-3">
              {SITE_NAME} <strong>will</strong> use Google Analytics 4 to
              understand site usage in aggregate. When analytics is
              enabled, GA4 will set cookies and collect device and browser
              information and approximate location derived from your IP
              address. This page will be updated to describe the live
              behaviour at that point, including the specific Google
              property and the retention period.
            </p>
            <p>
              When analytics goes live, EU/EEA visitors will be asked for
              consent before any analytics cookie is set (see "Consent
              management" below).
            </p>
          </section>

          <section aria-labelledby="advertising">
            <h2 id="advertising" className="h2-section">
              Advertising (planned)
            </h2>
            <p className="mt-3">
              {SITE_NAME} <strong>will</strong> display ads through
              Google AdSense. When advertising is enabled, third-party
              vendors, <strong>including Google, will use cookies to
              serve ads based on a user's prior visits</strong> to this
              and other websites. Google's use of advertising cookies will
              enable it and its partners to serve ads to users based on
              their visit to this site and/or other sites on the internet.
            </p>
            <p>
              You can opt out of personalised advertising by visiting{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Google Ads Settings
              </a>
              . Information about how Google uses data from sites and apps
              that use its services is published at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                policies.google.com/technologies/partner-sites
              </a>
              . You can also opt out of many third-party vendors' cookies
              at{" "}
              <a
                href="https://www.aboutads.info"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                aboutads.info
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="additional-partners">
            <h2 id="additional-partners" className="h2-section">
              Additional advertising partners (placeholder)
            </h2>
            <p className="mt-3">
              When Raptive becomes an additional advertising partner for{" "}
              {SITE_NAME}, this section will name Raptive and its
              advertising partners and link to Raptive's published privacy
              and consent resources. Until then, the disclosures in the
              "Advertising" section above cover all planned advertising
              activity.
            </p>
          </section>

          <section aria-labelledby="consent">
            <h2 id="consent" className="h2-section">
              Consent management
            </h2>
            <p className="mt-3">
              When we begin serving ads or analytics to visitors in the
              EU/EEA, a Google-certified Consent Management Platform (CMP)
              banner <strong>will</strong> let you accept or reject
              non-essential cookies and change your choice at any time.
              No banner is shown today because no non-essential cookies
              are currently set.
            </p>
          </section>

          <section aria-labelledby="gdpr">
            <h2 id="gdpr" className="h2-section">
              Your rights under the GDPR
            </h2>
            <p className="mt-3">
              Because {OPERATOR_LEGAL_NAME} is established in the EU, the
              EU General Data Protection Regulation (GDPR) applies. You
              have the right to access information we hold about you, to
              request rectification or erasure, to object to processing,
              and to withdraw any consent you previously gave. You may
              exercise any of these rights by writing to{" "}
              <a
                href={`mailto:${OPERATOR_CONTACT_EMAIL}`}
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                {OPERATOR_CONTACT_EMAIL}
              </a>
              .
            </p>
            <p>
              You also have the right to lodge a complaint with a
              supervisory authority. The relevant authority for{" "}
              {OPERATOR_LEGAL_NAME} is the{" "}
              <strong>{SUPERVISORY_AUTHORITY.nameEn}</strong>{" "}
              ({SUPERVISORY_AUTHORITY.nameSl}).
            </p>
          </section>

          <section aria-labelledby="retention">
            <h2 id="retention" className="h2-section">
              Data retention and sharing
            </h2>
            <p className="mt-3">
              We do not sell personal data. When analytics and advertising
              are live, the data collected by those services is handled
              under Google's (and, where applicable, Raptive's) own
              policies for the periods they specify. We will link those
              policies from this page when the services begin.
            </p>
          </section>

          <section aria-labelledby="children">
            <h2 id="children" className="h2-section">
              Children
            </h2>
            <p className="mt-3">
              {SITE_NAME} is a general-audience reference site and is not
              directed to children under 13 (or under 16 in jurisdictions
              that apply that age). We do not knowingly collect personal
              information from children.
            </p>
          </section>

          <section aria-labelledby="transfers">
            <h2 id="transfers" className="h2-section">
              International data transfers
            </h2>
            <p className="mt-3">
              Hosting (Vercel) and the planned analytics and advertising
              services (Google) are provided by U.S.-based companies. Any
              processing of personal data they perform on our behalf is
              subject to their own published safeguards, including
              applicable Standard Contractual Clauses and adequacy
              mechanisms.
            </p>
          </section>

          <section aria-labelledby="changes">
            <h2 id="changes" className="h2-section">
              Changes to this policy
            </h2>
            <p className="mt-3">
              The most important moment for this page is when analytics
              and advertising go live. At that point the relevant
              "planned" / "will" sections will be rewritten in present
              tense to describe the live behaviour, and the
              "last reviewed" date below will be bumped in the same
              deploy. We may also make smaller revisions for clarity at
              any time.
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
