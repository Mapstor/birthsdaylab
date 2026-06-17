# DOSSIER — Leap Year ("next leap year" + leap-day birthdays)  ·  URL: /leap-year  ·  Template: 1 (tool)

> Pure computation (calendar math) — facts verified against authoritative sources (US Naval Observatory, NIST). The tool answers "when's the next leap year?", "is [year] a leap year?", and the leapling angle ("born Feb 29 → how many real birthdays?"). docs/08 signature = a LIVE countdown to the next leap day (Feb 29, 2028) — a rate/time element, so apt. CC builds only from the verified facts below.

## 1. Intent & keywords
- Primary (1–3): next leap year (27,100) · how often is a leap year (8,100) · leap year birthday (2,400)
- Secondary: leap day birthday (1,900) · february 29 birthday (1,900) · is 2028 a leap year · leap year rules
- Tertiary / question-variants (H2/H3 + FAQ): leapling birthday · non leap year birthday · when is the next leap year · why do we have leap years · how many people are born on february 29
- Intent: mixed — "when is the next leap year" (fact/tool), "leap year birthday" (leapling curiosity), "how often / rules" (explainer). Lead with the next leap year + the rule, then the leapling angle. Tool handles any year + the leapling math.

## 2. Sources
- **Leap-year rule + next leap year:** computed; the Gregorian rule is authoritative per the **U.S. Naval Observatory**. Cite USNO for the rule.
- **Why leap years (year length):** the tropical (solar) year ≈ **365.2422 days** (NIST: 365.24219). Cite NIST.
- **Leapling count:** ~5 million worldwide is a commonly cited estimate (AP) — frame as an estimate, ~0.06% of people.
- **Feb 29 observed rarity:** REUSE our rarity data — observed US Feb 29 share 0.0613% (already on `/`), slightly below the theoretical 1/1461.

## 3. Verified facts & figures
- **Next leap year: 2028** (Feb 29, 2028). Then 2032, 2036, 2040, 2044, 2048. (2024 was the last; 2026 is not.)
- **Gregorian leap-year rule (USNO):** a year is a leap year if divisible by 4 — EXCEPT century years (divisible by 100), which are leap years only if also divisible by 400. So 1700/1800/1900 were NOT leap years; 1600 and 2000 WERE; 2100/2200/2300 will NOT be; 2400 will be.
- **How often:** roughly every 4 years, but 97 leap years per 400-year cycle (not 100), because 3 century years per 400 are skipped. The Gregorian average year = **365.2425 days**.
- **Why:** Earth's tropical year ≈ **365.2422 days** (~365 days, 5 h, 48 min, 45 s); without the leap day the calendar would drift ~1 day every 4 years and seasons would slip (NIST).
- **Leap-day birthday odds: 1 in 1,461** (3×365 + 366 = 1,461 days) ≈ **0.0684%** — about 4× rarer than any normal date.
- **Leaplings:** ~5 million worldwide (estimate, ~0.06% of people); known as leaplings/leapers. In common years they mark their birthday on **Feb 28 or Mar 1** — which is "official" varies by jurisdiction (see `/age-calculator`).
- **Observed vs theoretical:** our US data shows Feb 29 at **0.0613%** of births — even rarer than the 1/1461 theoretical, partly because scheduled deliveries avoid the date (link `/`).
- Folklore (brief): the "women propose on leap day" tradition (Bachelor's/Sadie Hawkins Day, Irish/Scottish origin); Rare Disease Day falls on Feb 29 (Feb 28 in common years).

## 4. The narrative (prose-able — 3–4 sentence paragraphs)
- **Capsule (draft):** "The next leap year is 2028 — the next February 29 lands on Tuesday, February 29, 2028. Leap years come almost every four years to keep the calendar lined up with Earth's orbit, which takes about 365.2422 days, not a tidy 365. The rule has a twist: century years are leap years only if divisible by 400, so 1900 was skipped but 2000 wasn't. And anyone born on February 29 — about 1 in 1,461 people — only gets a 'real' birthday once every four years."
- **When's the next leap year:** 2028 + the list; the tool answers any year.
- **The rule and its century twist:** the divisible-by-4 / except-100 / unless-400 rule, with 1900-vs-2000 as the concrete example (USNO).
- **Why leap years exist:** the tropical year ~365.2422 days and the drift it prevents (NIST); the 97-per-400 correction.
- **Leap-day birthdays:** the 1/1461 odds, ~5M leaplings, the Feb 28/Mar 1 question (link `/age-calculator`), the quadrennial-"age" quirk; tie to `/` (Feb 29 is the rarest birthday, observed even rarer than theory).
- Light folklore close (leap-day proposals, Rare Disease Day) — one or two sentences, clearly framed as tradition.

## 5. Tool spec
- **Modes (one tool, tabbed or combined):**
  1. **Next leap year** (default): shows 2028 + the upcoming list, and a LIVE countdown to Feb 29, 2028.
  2. **Is [year] a leap year?**: enter a year → yes/no + the reason (which rule branch applied).
  3. **Leap-day birthday**: enter a Feb-29 birth year → how many Feb-29 birthdays have actually occurred, "real age" vs leap-birthday count, and the next Feb 29.
- **Computation:** the Gregorian rule in code; countdown via the shared rAF. Consistent SSR/hydration (UTC). 
- **docs/08 signature: a LIVE countdown to the next leap day** (days/hours/min/sec to Feb 29, 2028) — apt because it's a real time-to-event. aria-hidden ticker + sr-only static ("the next leap day is February 29, 2028"); reduced-motion shows the static date; tabular-nums, zero CLS; one rAF (shared driver).
- **Deep-link:** `/leap-year?year=YYYY`. **OG:** "The next leap year is 2028."

## 6. SVGs (2–3, docs/08)
- SVG 1: **the century-rule diagram** — a strip of century years (1600/1700/1800/1900/2000/2100/…) marked leap/not-leap, making the "divisible by 400" twist visual. Draws in on scroll.
- SVG 2: **the 1-in-1461 rarity** visual — a 4-year calendar block (1,461 days) with the single Feb 29 highlighted, conveying the leap-day odds. (Plus the live countdown is the third dynamic element.)
- All accessible (title/desc/role), reduced-motion final state.

## 7. FAQ (genuine, sourced)
- Q: When is the next leap year? A: 2028 — the next February 29 is Tuesday, February 29, 2028.
- Q: How often is a leap year? A: almost every 4 years — but century years are skipped unless divisible by 400, so there are 97 leap years every 400 years.
- Q: Why do we have leap years? A: Earth's year is ~365.2422 days, not 365; the extra day every four years keeps the calendar aligned with the seasons (NIST).
- Q: Is 2100 a leap year? A: no — it's divisible by 100 but not 400, so it's skipped, unlike 2000.
- Q: How rare is a February 29 birthday? A: about 1 in 1,461 (~0.07%); ~5 million people worldwide are "leaplings," and in common years they celebrate on Feb 28 or March 1.

## 8. Interlinks
- Out to: /age-calculator (leapling age / Feb 28 vs Mar 1), / (Feb 29 the rarest birthday), /birthday-countdown (days to your birthday), /birthday-paradox (the 366-people-guarantee leap-day edge). 
- Linked in from: / (Feb 29 mentions), /age-calculator (leapling note), nav/related.
- Breadcrumb: Home > Leap Year (flat — it's a tool/explainer).

## 9. Meta
- Title: "When Is the Next Leap Year? (2028) + Leap Day Birthdays" — tighten ≤~60: "When Is the Next Leap Year? + Leap Day Facts"
- Meta description: "The next leap year is 2028. See the leap-year rule, why we have leap years, the next February 29, and how rare a leap-day birthday is (about 1 in 1,461)."
- Schema: WebApplication + Article + sitewide. (No Dataset — facts, not a dataset.) FAQ mirrors visible FAQ.
- Depth: tight tool page, ~1,400–1,800 words. The rule + the why + leaplings carry it; don't pad.

## 10. QA Gate sign-off
- [x] rule + next leap year verified (USNO)  [x] year length verified (NIST)  [x] leapling odds/count + Feb-29 observed rarity (reuse `/`)
- [ ] answer-first capsule  [ ] every figure in prose  [ ] 3–4 sentence paragraphs  [ ] docs/08 live countdown to Feb 29 2028 (aria-hidden + sr-only static, reduced-motion fallback)
- [ ] WebApplication+Article schema matches content  [ ] OG  [ ] interlinks + breadcrumb  [ ] tight, not padded
- [ ] century-rule twist correct (1900 no / 2000 yes / 2100 no)  [ ] folklore framed as tradition  [ ] no double-render of any chart across states
```
