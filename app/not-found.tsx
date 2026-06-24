import Link from "next/link";
import { SITE_NAME } from "@/lib/constants";

// A lost visitor's recovery surface. The root layout supplies the Header and
// Footer chrome (app/layout.tsx wraps not-found), so this file renders the
// page body only — no duplicate Header/Footer. The homepage (the birthday-
// rarity tool) is the primary CTA; these are the highest-intent pages to
// route a stray visitor into.
const KEY_LINKS = [
  {
    href: "/age-calculator",
    label: "Age Calculator",
    blurb: "Your exact age, down to the day",
  },
  {
    href: "/birthday-paradox",
    label: "Birthday Paradox",
    blurb: "Why 23 people is enough for a match",
  },
  {
    href: "/birth-statistics",
    label: "Birth Statistics",
    blurb: "How many babies are born each day",
  },
  {
    href: "/methodology",
    label: "Methodology & sources",
    blurb: "Where every figure on the site comes from",
  },
];

export default function NotFound() {
  return (
    <>
      <section className="container-page pt-10 sm:pt-14">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold tracking-wide text-accent">404</p>
          <h1 className="mt-2 h1-hero">This page couldn't be found</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">
            The link may be broken, or the page may have moved. Nothing here is
            lost — head back to the {SITE_NAME} homepage, or jump straight to one
            of the tools below.
          </p>
          <p className="mt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl bg-ink-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-ink-800"
            >
              Go to the homepage
              <span aria-hidden>→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="container-page mt-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm font-semibold text-ink-900">Popular pages</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {KEY_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="block rounded-xl border border-ink-100 bg-white p-4 hover:border-ink-300 hover:bg-ink-50"
                >
                  <span className="font-medium text-ink-950">{l.label}</span>
                  <span className="mt-1 block text-sm text-ink-500">
                    {l.blurb}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
