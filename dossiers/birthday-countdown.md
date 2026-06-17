# DOSSIER — Birthday Countdown ("How many days until my birthday?")  ·  URL: /birthday-countdown  ·  Template: 1 (tool)

> Pure date math — no dataset. **Thin-by-nature: the value IS the live countdown, not the prose.** The discipline here is a tight, excellent utility — do NOT pad it into a fake long-form article. The live countdown generalizes the existing `LeapCountdown` component. CC builds only from verified facts; keep it lean.

## 1. Intent & keywords
- Primary (1–3): birthday countdown (8,100) · how many days until my birthday (8,100)
- Secondary: birthday countdown clock (1,600) · how many more days until my birthday (1,600) · birthday countdown calendar (320) · days until my birthday
- Tertiary / question-variants (H2/H3 + FAQ): how long until my birthday · birthday countdown timer · how many weeks until my birthday · what day is my next birthday
- Intent: purely transactional and immediate — "show me the countdown." Satisfy it instantly with a beautiful live timer. Minimal editorial (how it works, the Feb 29 case, what else your date tells you). This is a utility, not an article.

## 2. Sources
- All computed (calendar/date math) — no external data, no licensing. Explain the simple logic in prose; no sourcing needed.

## 3. Verified facts & figures (computed)
- Next-birthday logic: if this year's month/day is still ahead → next birthday is this year; else next year. Days until = difference in whole days (UTC, consistent SSR/hydration).
- **Feb 29 birthdays:** the next *calendar* Feb 29 is the next leap year (2028 from 2026); in common years, the countdown should let the user pick Feb 28 or Mar 1 as their "observed" birthday (default to one with a clear note; link `/leap-year` + `/age-calculator`).
- Derived context (all computed from the date): the **weekday** the next birthday falls on (link `/day-of-week-born`); the **age** they'll turn; optionally days since their last birthday and the share of the year elapsed.
- Optional: the **next milestone birthday** (e.g. next of 18, 21, 30, 40, 50, 65, 100, or the next decade) and its countdown — a small genuinely-useful extra, not padding.

## 4. The narrative (prose-able — minimal, 3–4 sentence paragraphs, NO padding)
- **Capsule (draft):** "Enter your birthday and this page counts down to it live — days, hours, minutes, and seconds until your next one. It also tells you the exact date of your next birthday, the day of the week it falls on, and the age you'll turn. If you were born on February 29, you can choose whether to count to the next leap day or to February 28 / March 1 in common years."
- **How the countdown works:** one short paragraph — next birthday is this year if the date is still ahead, otherwise next year; the timer ticks to midnight on that date.
- **Leap-day birthdays:** the Feb 29 option, link `/leap-year`.
- **What else your birthday tells you:** 2–3 sentences pointing to the related tools (rarity `/`, weekday `/day-of-week-born`, age `/age-calculator`, who shares it `/birthday-twins`). This doubles as the interlink hub and keeps the page useful without inflating it.
- That's it. Resist adding filler "history of birthdays" or padding sections — the keyword map explicitly flags this page as thin-by-nature.

## 5. Tool spec
- **Input:** birthday (month + day; year optional — used for the age-they'll-turn and milestone features). Live by default (it's a countdown) — the value updates continuously; per the T1 standing exception, continuous/time tools may run live, and key facts (next date, weekday) are in SSR HTML.
- **Output (the core):** a LIVE countdown — days · hours · minutes · seconds to the next birthday; the next birthday's full date + weekday; the age they'll turn; (optional) a year-progress indication; the Feb 29 option for leaplings.
- **docs/08 signature: the live birthday countdown** — generalize `LeapCountdown` to an arbitrary target date. Guardrails (identical to the leap-year/seconds-alive tickers): one shared rAF; aria-hidden ticker + sr-only static summary ("Your next birthday is [Mon DD, YYYY], N days away"); reduced-motion shows the static "N days until [date]" with no ticking; tabular-nums + reserved dims = zero CLS; pause offscreen; SSR computes the initial values so crawlers/no-JS see a real countdown.
- **Deep-link:** `/birthday-countdown?d=MM-DD` (+ optional `&y=YYYY`). **OG:** "N days until your birthday."

## 6. SVGs (1–2, docs/08 — keep lean)
- SVG 1 (signature visual beside the timer): a **year-progress ring** — a circular arc filling from the last birthday to the next, showing how far through the personal year the user is; the ring animates to position on calculate (scroll-draw on the bare page). Accessible (title/desc/role), reduced-motion final state.
- SVG 2 (optional): a small **calendar marker** highlighting the next birthday's date/weekday — only if it adds clarity; cut if it clutters. Don't force a third visual on a utility page.
- The live countdown itself is the primary dynamic element.

## 7. FAQ (genuine, computed — keep to ~4)
- Q: How many days until my birthday? A: enter your birthday above; the live timer counts the days, hours, minutes, and seconds to your next one.
- Q: What day of the week will my next birthday be? A: the tool shows it — and you can explore the pattern on the day-of-the-week page.
- Q: How does the countdown handle February 29 birthdays? A: you choose whether to count to the next leap day (2028) or to Feb 28 / Mar 1 in common years.
- Q: How is the countdown calculated? A: from today to midnight on your next birthday — this year if it's still ahead, otherwise next year.

## 8. Interlinks
- Out to: /age-calculator (exact age), /day-of-week-born (weekday of your birthday), / (how rare your birthday is), /leap-year (Feb 29 birthdays), /birthday-twins (who shares it). 
- Linked in from: / profile mesh ("countdown to your birthday"), /age-calculator (next-birthday line already links here), nav/related.
- Breadcrumb: Home > Birthday Countdown (flat — utility).

## 9. Meta
- Title: "Birthday Countdown: How Many Days Until My Birthday?" — tighten ≤~60: "Birthday Countdown — Days Until My Birthday"
- Meta description: "Count down to your next birthday — days, hours, minutes, and seconds. See the exact date, the day of the week it falls on, and the age you'll turn."
- Schema: WebApplication + sitewide (+ a light Article for the explainer if it has real prose). NO Dataset. FAQ schema mirrors the visible FAQ.
- **Depth: deliberately tight — ~900–1,300 words.** This is the one Phase-1 page where short is correct. Padding it would violate the content rules; the keyword map flags it thin-by-nature. A beautiful, accurate, fast countdown is the whole job.

## 10. QA Gate sign-off
- [x] pure computation, no data needed  [ ] answer-first capsule  [ ] minimal prose, every line useful (NO padding)
- [ ] docs/08 live countdown (generalize LeapCountdown): aria-hidden + sr-only static, reduced-motion static fallback, zero CLS, one rAF, SSR initial values
- [ ] 1–2 lean SVGs (year-progress ring), explained briefly  [ ] WebApplication schema matches content  [ ] OG  [ ] interlinks + breadcrumb
- [ ] Feb 29 handled (leap-day option, link /leap-year)  [ ] tight ~900–1,300 words — do NOT pad  [ ] no double-render of any visual across states
```
