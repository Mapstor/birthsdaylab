import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-ink-100 bg-white/80 backdrop-blur sticky top-0 z-10">
      <div className="container-page flex items-center justify-between h-14">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-semibold text-ink-950 tracking-tight"
        >
          <span
            aria-hidden
            className="inline-block w-6 h-6 rounded-full bg-accent"
          />
          BirthdayLab
        </Link>
        <nav
          aria-label="Primary"
          className="text-sm text-ink-700 flex items-center gap-5"
        >
          <Link href="/birth-statistics" className="hover:text-ink-950">
            Birth Statistics
          </Link>
          <Link href="/age-calculator" className="hover:text-ink-950">
            Age Calculator
          </Link>
          <Link href="/birthday-paradox" className="hover:text-ink-950">
            Birthday Paradox
          </Link>
          <Link href="/methodology" className="hover:text-ink-950">
            Methodology
          </Link>
        </nav>
      </div>
    </header>
  );
}
