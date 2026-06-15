import type { Metadata } from "next";
import Link from "next/link";
import { LAST_UPDATED, SITE_NAME, SITE_URL } from "@/lib/constants";
import { breadcrumbList, jsonLdGraph } from "@/lib/schema";

const TITLE = "Contact";
const DESCRIPTION =
  "How to reach BirthdayLab about corrections, source questions, or removal requests.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/contact` },
};

export default function ContactPage() {
  const graph = [
    breadcrumbList([
      { name: "Home", url: `${SITE_URL}/` },
      { name: "Contact", url: `${SITE_URL}/contact` },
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
            <span aria-hidden>›</span> Contact
          </nav>
          <h1 className="mt-3 h1-hero">Contact {SITE_NAME}</h1>
        </div>
      </section>

      <article className="container-page mt-8">
        <div className="mx-auto max-w-prose prose-body space-y-6">
          <p>
            The best way to reach us is by email at{" "}
            <a
              href="mailto:hello@birthdaylab.com"
              className="underline decoration-ink-300 hover:decoration-ink-700"
            >
              hello@birthdaylab.com
            </a>
            . We read every message that isn't an obvious form submission.
            Common reasons people write in:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Corrections.</strong> A figure on a page doesn't match
              the source you're looking at. Include the page URL and the
              specific number so we can check the dossier and the build.
            </li>
            <li>
              <strong>Source questions.</strong> You want the citation for a
              specific claim, or you want a dataset we used in machine-readable
              form.
            </li>
            <li>
              <strong>Privacy / removal.</strong> See the{" "}
              <Link
                href="/privacy"
                className="underline decoration-ink-300 hover:decoration-ink-700"
              >
                privacy page
              </Link>
              ; the same address handles privacy requests.
            </li>
            <li>
              <strong>Press &amp; partnerships.</strong> If you're a
              journalist or researcher and the underlying data on a page
              would be useful for your work, write in.
            </li>
          </ul>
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
