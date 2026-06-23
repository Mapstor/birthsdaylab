"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/birth-statistics", label: "Birth Statistics" },
  { href: "/age-calculator", label: "Age Calculator" },
  { href: "/birthday-paradox", label: "Birthday Paradox" },
  { href: "/methodology", label: "Methodology" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape (standard keyboard affordance for
  // any toggleable overlay).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="relative border-b border-ink-100 bg-white/80 backdrop-blur sticky top-0 z-10">
      <div className="container-page flex items-center justify-between h-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-semibold text-ink-950 tracking-tight"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden
            className="inline-block w-6 h-6 rounded-full bg-accent"
          />
          BirthdayLab
        </Link>

        {/* Desktop nav — visible md+ */}
        <nav
          aria-label="Primary"
          className="hidden md:flex text-sm text-ink-700 items-center gap-5"
        >
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-ink-950">
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Mobile hamburger — visible only below md.
            44px touch target; aria-expanded/controls pair the button
            with the dropdown so screen-reader users know it's a toggle. */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls="primary-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 rounded-md text-ink-800 hover:bg-ink-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {open ? (
            <svg
              aria-hidden
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          ) : (
            <svg
              aria-hidden
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="7" x2="21" y2="7" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="17" x2="21" y2="17" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown — full-bleed background (sits inside the
          relative <header>, not the inner container, so the background
          extends to the window edges while the list content respects
          container-page padding). */}
      <nav
        id="primary-mobile-nav"
        aria-label="Primary"
        hidden={!open}
        className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-ink-100 shadow-sm"
      >
        <ul className="container-page py-2 text-sm text-ink-800">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-3 px-2 -mx-2 rounded-md hover:bg-ink-50 hover:text-ink-950"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
