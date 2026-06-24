import Link from "next/link";
import { LAST_UPDATED, OPERATOR_LEGAL_NAME, SITE_NAME } from "@/lib/constants";

// Every tool page, surfaced sitewide for discoverability and crawl depth. This
// is the only sitewide link to /birthday-countdown and /generation-calculator,
// which are otherwise reachable only from the rarity tool's result block after
// interaction.
const TOOL_LINKS = [
  { href: "/age-calculator", label: "Age Calculator" },
  { href: "/birthday-countdown", label: "Birthday Countdown" },
  { href: "/day-of-week-born", label: "Day of the Week Born" },
  { href: "/generation-calculator", label: "Generation Calculator" },
  { href: "/birthday-twins", label: "Birthday Twins" },
  { href: "/birthday-paradox", label: "Birthday Paradox" },
  { href: "/leap-year", label: "Leap Year" },
  { href: "/birth-month", label: "Birth Month" },
  { href: "/birth-statistics", label: "Birth Statistics" },
  { href: "/birth-rate-trends", label: "Birth Rate Trends" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink-100 bg-ink-50">
      <nav aria-label="All tools" className="container-page pt-10 text-sm">
        <p className="font-semibold text-ink-900">Tools</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-3 lg:grid-cols-5">
          {TOOL_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-ink-700 hover:text-ink-950">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-page py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-ink-950">{SITE_NAME}</p>
          <p className="mt-2 text-sm text-ink-700">
            Data and tools for everything encoded in a date of birth.
          </p>
        </div>
        <nav aria-label="Footer" className="text-sm">
          <p className="font-semibold text-ink-900">Site</p>
          <ul className="mt-2 space-y-1.5">
            <li>
              <Link href="/methodology" className="text-ink-700 hover:text-ink-950">
                Methodology &amp; data sources
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-ink-700 hover:text-ink-950">
                About
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-ink-700 hover:text-ink-950">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-ink-700 hover:text-ink-950">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div className="text-sm text-ink-700">
          <p className="font-semibold text-ink-900">Updated</p>
          <p className="mt-2">
            Page last reviewed{" "}
            <time dateTime={LAST_UPDATED}>{formatHuman(LAST_UPDATED)}</time>.
          </p>
          <p className="mt-2 text-ink-500">
            Some figures come from third-party data — see the methodology
            page for the full citation chain.
          </p>
        </div>
      </div>
      <div className="border-t border-ink-100">
        <div className="container-page py-4 text-xs text-ink-500 flex flex-wrap items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
            Operated by{" "}
            <span className="font-medium text-ink-700">
              {OPERATOR_LEGAL_NAME}
            </span>
            .
          </p>
          <p>Built with verified primary sources. No invented facts.</p>
        </div>
      </div>
    </footer>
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
