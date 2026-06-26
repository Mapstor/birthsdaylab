import type { Metadata } from "next";
import Link from "next/link";
import {
  GA_MEASUREMENT_ID,
  OPERATOR_CONTACT_EMAIL,
  OPERATOR_JURISDICTION,
  OPERATOR_LEGAL_NAME,
  PRIVACY_LAST_UPDATED,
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
  "What BirthdayLab collects, how the tools handle your inputs, the Google Analytics 4 measurement we use, and how consent is handled for EU/EEA visitors.";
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
            It is written in present tense for what we do <em>today</em> —
            which now includes Google Analytics 4 — and clearly marked
            future tense for services we still plan to add (advertising and
            an EU/EEA consent banner). When those services are wired up,
            this page is updated in the same deploy.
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
              {SITE_NAME} sets no first-party cookies of its own. It does
              embed one third-party analytics script — Google Analytics 4 —
              which sets analytics cookies under the conditions described
              below. No advertising scripts are loaded yet.
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1.5 text-base">
              <li>
                <strong>Essential.</strong> None. We do not use any cookies
                that would qualify as strictly necessary for the site to
                function.
              </li>
              <li>
                <strong>Analytics (active).</strong> Google Analytics 4 sets
                cookies to measure aggregate usage. See "Analytics" below for
                the consent rules that govern when they are set.
              </li>
              <li>
                <strong>Advertising (planned).</strong> See "Advertising"
                below. No advertising cookies are set today.
              </li>
            </ul>
            <p className="mt-3">
              For visitors in the EU/EEA and the UK, analytics cookies are
              denied by default and are not set until consent is granted
              (see "Consent management"). Advertising cookies are denied for
              everyone until ads launch.
            </p>
          </section>

          <section aria-labelledby="analytics">
            <h2 id="analytics" className="h2-section">
              Analytics
            </h2>
            <p className="mt-3">
              {SITE_NAME} uses <strong>Google Analytics 4</strong> (property{" "}
              <code className="text-sm bg-ink-100 px-1.5 py-0.5 rounded">
                {GA_MEASUREMENT_ID}
              </code>
              ) to understand site usage in aggregate. Where it is allowed to
              run, GA4 sets cookies and collects device and browser
              information, pages viewed, and an approximate location derived
              from your IP address. Google processes this data on our behalf;
              we do not use it to identify you.
            </p>
            <p>
              We use <strong>Google Consent Mode v2</strong> to control when
              GA4 may use cookies. For visitors in the EU/EEA and the UK,
              analytics storage is <strong>denied by default</strong> — no
              analytics cookie is set, and GA4 runs only in a cookieless,
              consent-pending mode until consent is granted. For visitors
              elsewhere, analytics storage is granted and GA4 sets its
              cookies. Advertising consent signals are denied for everyone
              until advertising launches.
            </p>
            <p>
              Google retains GA4 event data for the period configured in the
              property; Google's available retention settings are 2 or 14
              months. You can read how Google uses information from sites that
              use its services at{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                policies.google.com/technologies/partner-sites
              </a>
              . You can also install the{" "}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                Google Analytics opt-out browser add-on
              </a>{" "}
              to stop your data being used by GA4 on any site.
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
              {SITE_NAME} uses <strong>Google Consent Mode v2</strong>.
              Today, EU/EEA and UK visitors have analytics and advertising
              storage <strong>denied by default</strong>, so no non-essential
              cookie is set for them — GA4 runs only in its cookieless,
              consent-pending mode in those regions.
            </p>
            <p>
              A Google-certified Consent Management Platform (CMP) banner is{" "}
              <strong>still planned</strong>. It will let EU/EEA and UK
              visitors actively grant or refuse analytics cookies and change
              that choice at any time. Until it ships, the safe default above
              applies and no analytics cookie is set in those regions;
              advertising consent stays denied for all visitors until ads
              launch.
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
              We do not sell personal data. The data collected by Google
              Analytics is handled under Google's own policies for the
              retention period configured in the property (see "Analytics").
              When advertising goes live, the data those services collect
              will likewise be handled under Google's (and, where applicable,
              Raptive's) own policies, which we will link here at that point.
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
              Hosting (Vercel), the analytics service (Google Analytics), and
              the planned advertising services (Google) are provided by
              U.S.-based companies. Any processing of personal data they
              perform on our behalf is subject to their own published
              safeguards, including applicable Standard Contractual Clauses
              and adequacy mechanisms.
            </p>
          </section>

          <section aria-labelledby="changes">
            <h2 id="changes" className="h2-section">
              Changes to this policy
            </h2>
            <p className="mt-3">
              Analytics is now live, and the sections above describe it in
              present tense. The next material change to this page will be
              when advertising and the consent banner go live: those
              "planned" sections will be rewritten in present tense and the
              "last reviewed" date below bumped in the same deploy. We may
              also make smaller revisions for clarity at any time.
            </p>
            <p className="text-sm text-ink-500">
              Last reviewed{" "}
              <time dateTime={PRIVACY_LAST_UPDATED} className="font-medium">
                {formatHuman(PRIVACY_LAST_UPDATED)}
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
