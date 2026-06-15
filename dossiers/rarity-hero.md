# DOSSIER — Birthday Rarity Calculator (HERO)  ·  URL: /  ·  Template: 1 (tool)

> All figures below were COMPUTED from the primary source (see §2) — not recalled. Reproducible. CC builds only from these. US data, 1994–2014.

## 1. Intent & keywords
- Primary (1–3): most common birthday (18,100) · rarest birthday (5,400) · how rare is my birthday (5,400)
- Secondary: most popular birthday (6,600) · how rare is your birthday (4,400) · least common birthday (3,600) · birthday popularity (1,300) · most common birthday in the world (1,300)
- Tertiary / question-variants (H2/H3 + FAQ): how common is my birthday · the rarest birthday · common birthday chart · what is the most common birthday · what is the rarest birthday · most/least common day to be born · how many people share my birthday
- Intent: a person wants to know how common/rare their specific birthday is, and the headline facts (most/least common dates). Mixed informational + tool intent → tool answers any date; static content owns the head terms.

## 2. Primary source
- **Dataset:** FiveThirtyEight `births` — `US_births_1994-2003_CDC_NCHS.csv` (CDC/NCHS) + `US_births_2000-2014_SSA.csv` (SSA). Columns: year, month, date_of_month, day_of_week (1=Mon…7=Sun), births.
- **Our series:** CDC 1994–2003 + SSA 2004–2014 = continuous 1994–2014, 21 years, no overlap. **Total births analysed: 85,386,227.**
- **License:** CC BY 4.0. **Required attribution (print on page):** "Birth-date frequency data: FiveThirtyEight, derived from CDC/NCHS (1994–2003) and SSA (2004–2014) records, used under CC BY 4.0. Figures computed by BirthdayLab."
- **Limits to state on-page:** US only; 1994–2014; relative rankings are highly stable over time (the data can't be refreshed because CDC's public natality no longer exposes day-of-month — note this in methodology as a transparency point).

## 3. Verified facts & figures

### Most common birthdays (by average births on that date per year it occurred)
| Rank | Date | Avg births/yr | 
|---|---|---|
| 1 | **September 9** | 12,301 |
| 2 | September 19 | 12,229 |
| 3 | September 12 | 12,224 |
| 4 | September 17 | 12,148 |
| 5 | September 10 | 12,143 |
| 6 | July 7 | 12,108 |
| 7 | September 20 | 12,107 |
- Of the 30 most common dates, **17 fall in September**, 5 in December, 4 in July. Mid-September is the clear peak.
- Mean across all dates: **~11,132 births/day**; median ~11,102.

### Rarest birthday — two distinct senses (explain BOTH in prose)
1. **Rarest birthday a person can have (probability someone has it): February 29.** Occurred ~5 times in 1994–2014; total 52,311 births; **share 0.0613% of all birthdays — about 22% of a normal day's share** (because it lands once every ~4 years). This is "the rarest birthday" most people mean.
2. **Least common date to be born, when it does occur (the scheduled-delivery dips):**
| Date | Avg births/yr | Why |
|---|---|---|
| **December 25** (Christmas) | 6,574 | far fewer scheduled inductions/C-sections on the holiday |
| January 1 (New Year's Day) | 7,792 | holiday |
| December 24 (Christmas Eve) | 8,069 | holiday |
| July 4 (Independence Day) | 8,796 | holiday |
| January 2 | 9,307 | holiday tail |
| December 26 | 9,543 | holiday tail |
| Nov 23–28 (Thanksgiving week) | 9,718–10,096 | holiday week |
| October 31 (Halloween) | 9,978 | minor avoidance/scheduling |
| April 1 (April Fools') | 10,300 | minor dip |
- Dec 25 sees **~47% fewer births than Sep 9** — one of the starkest patterns in the dataset.

### The weekday effect (a major, under-explained driver)
| Day | Avg births |
|---|---|
| Tuesday | 12,788 (peak) |
| Wednesday | 12,569 |
| Thursday | 12,503 |
| Friday | 12,304 |
| Monday | 11,563 |
| Saturday | 8,593 |
| Sunday | 7,610 (lowest) |
- **Weekends average 34% fewer births than weekdays;** Sunday is ~40% below Tuesday.
- Established explanation: elective inductions and scheduled C-sections cluster on weekdays; few are booked on weekends/holidays. (Causal claim — page should cite a CDC/NCHS data brief on weekday birth patterns. **RESEARCH TODO: add exact NVSR/NCHS citation before publish.**)

### Monthly pattern (context; links to /birth-month)
- By average births/day: **September highest (11,764/day)**, then August, July; **January lowest (10,678/day)**.
- By share of all births: August (8.90%) and July (8.78%) lead (more summer birth-days); September third by share but first per-day.

## 4. The narrative (prose-able — this is the moat; every number gets explained)
- **Capsule (draft):** "The most common birthday in the United States is September 9, and the rarest is February 29 — but for the other 365 dates, the least common is December 25. These rankings come from 85.4 million U.S. births recorded between 1994 and 2014 (FiveThirtyEight, from CDC and SSA data). On an average day about 11,100 Americans are born; on September 9 it's over 12,300, and on Christmas barely 6,600."
- **Why September peaks:** the late-summer/September cluster is real in the data; the leading (not proven) explanation is conception around the winter holidays roughly nine months earlier, plus seasonal patterns. Frame as the commonly cited explanation, not settled fact.
- **Why the holidays dip:** Christmas, New Year's, July 4th and Thanksgiving week are the lowest dates because a large share of modern US births are scheduled (inductions, C-sections), and almost none are scheduled on holidays — the same mechanism behind the weekday effect.
- **Two senses of "rare":** distinguish the rarest birthday to *have* (Feb 29, a calendar artifact) from the rarest day to be *born on* (Dec 25, a behavioral/scheduling artifact). Most "rarest birthday" searches mean the first; curious readers want both.
- **What "how many share my birthday" means:** for a typical date, ~11,100 Americans are born that day each year; the tool should translate a date into its rank, percentile, and a plain-language share.

## 5. Tool spec
- **Input:** month + day picker (year optional, used only for weekday/leap context). Big, friendly, mobile-first. Prominent **Calculate** button.
- **Computation:** look up the date's avg births/yr from the precomputed table (ship a static JSON of all 366 dates: avg, total, rank, percentile, share). Feb 29 flagged specially. No live data call.
- **Result reveal (on Calculate):** headline ("Your birthday ranks #N of 366 — Xx more/less common than average"); SVG 1 = full-year distribution curve with the user's date marked; SVG 2 = rank gauge / percentile bar; table = rank, avg births/yr, % vs mean, most/least common for comparison; secondary line = "~N Americans share your birthday each year" + weekday note if year entered.
- **Deep-link:** `/?d=MM-DD`. **OG image:** per-result card ("September 9 is the #1 most common birthday in the US").

## 6. FAQ (genuine, sourced)
- Q: What is the most common birthday? A: September 9 in the US (1994–2014 data), ~12,300 births/yr; mid-September holds most of the top 30.
- Q: What is the rarest birthday? A: February 29 — it occurs once every ~4 years, so only ~0.06% of people have it. Excluding it, December 25 is the least common date to be born.
- Q: Why are so many birthdays in September? A: a real late-summer peak; most commonly attributed to winter-holiday conception ~9 months earlier (an explanation, not a proven cause).
- Q: Why is Christmas the least common birthday? A: most US births today are scheduled, and inductions/C-sections aren't booked on holidays — the same reason weekends have 34% fewer births than weekdays.
- Q: How many people share my birthday? A: on a typical date about 11,100 Americans are born each year; far fewer on holidays, more in mid-September.

## 7. Interlinks
- Out to: /birth-month (monthly pattern), /day-of-week-born (the weekday effect), /birthday-twins (how many share), /birthday-paradox (shared-birthday odds), /birth-statistics (births per day). Phase 2: profile mesh → sign/stone/flower for the date.
- Linked in from: every page's profile mesh + main nav (it's the homepage).
- Breadcrumb: Home (it is home).

## 8. Meta
- Title: "How Rare Is Your Birthday? Most & Least Common Birthdays (US Data)" (≤~60 chars — tighten to "How Rare Is Your Birthday? US Birthday Rarity Tool")
- Meta description: "Find how rare your birthday is from 85 million US births. See the most common birthday (Sept 9), the rarest (Feb 29), and how many people share your date."
- Schema: WebApplication + Dataset (CC BY 4.0, temporalCoverage 1994/2014) + Article + sitewide Organization/WebSite/BreadcrumbList.
- Depth: data-rich — genuinely supports ~2,500–3,500 words (rankings, two-senses-of-rare, weekday effect, monthly pattern, methodology, FAQ). Use it; don't pad.

## 9. QA Gate sign-off
- [x] Every number computed from cited primary source  [ ] Answer-first capsule in HTML  [ ] Every figure explained in prose
- [ ] 2–3 SVGs (distribution curve, rank gauge, weekday bars)  [ ] WebApplication+Dataset+Article schema matches content  [ ] per-result OG  [ ] interlinks + it's the home hub
- [ ] Unique (no competitor explains weekday + two-senses-of-rare this well)  [ ] methodology + CC BY 4.0 attribution + "US 1994–2014" + updated date
- [ ] RESEARCH TODO resolved: add CDC/NCHS citation for the weekday/scheduled-delivery causal claim
