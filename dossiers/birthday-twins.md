# DOSSIER — Birthday Twins ("How many people share my birthday?")  ·  URL: /birthday-twins  ·  Template: 1 (tool)

> The Phase-1 closer and the natural synthesis page — it pulls together rarity (`/`), birth-statistics, the paradox, and leap-year into one personal answer. Core compute: population ÷ 365.25, then weighted by the date's relative frequency (reuse the rarity data). CC builds only from the verified figures below. Deliberately NO celebrity/"famous birthdays" module (famousbirthdays.com owns that and it's off-strategy).

## 1. Intent & keywords
- Primary (1–3): birthday twin (4,400) · who has same birthday as me (720)
- Secondary: how many people have the same birthday as me (140) · how many people share my birthday (110) · my birthday twin (170)
- Tertiary / question-variants (H2/H3 + FAQ): how many people were born on my birthday · born on my birthday · how many people in the world share my birthday · do a lot of people have my birthday
- Intent: curiosity — "how many people are out there with my exact birthday?" Answer it concretely (world + US numbers), make it personal (adjusted by the date's frequency), and connect the threads (rarity, paradox, leap-year). NO celebrity angle.

## 2. Sources
- **Populations:** world ~8.2 billion (UN World Population Prospects 2024; ~8.3B mid-2026); US ~342 million (U.S. Census Bureau 2025 estimate). Frame as approximate, cite UN + Census.
- **Per-day births & date frequency:** REUSE the vendored data already on the site — current US births ~9,900/day (CDC, from `/birth-statistics`), world ~370,000–385,000/day (UN), and the date-level relative frequency from the FiveThirtyEight rarity data (`/`).
- **Probability framing:** the paradox math already computed on `/birthday-paradox` (253 people for a 50% chance someone shares YOUR date).
- All synthesis of existing verified data — no new dataset.

## 3. Verified facts & figures (computed)
- **People alive who share your birthday (same month + day):** world population ÷ 365.25 ≈ **~22 million worldwide**; US ÷ 365.25 ≈ **~930,000 (nearly a million) in the US**. (8.2e9 / 365.25 = 22.4M; 342e6 / 365.25 = 936k.)
- **It varies by date (the personal hook — reuse rarity data):** a date in the busy September stretch (Sept 9 is the US peak, ~10% above average per day) has *more* twins; a low date like December 25 (~40% below) has *fewer*. So the estimate should be scaled by the date's relative frequency, not a flat population/365.
- **People born on your EXACT date (same day, same year — your true "birth-day twins"):** ~**9,900/day in the US** (2024, CDC), ~**370,000/day worldwide** (UN).
- **Feb 29 leaplings:** share with only ~**5 million worldwide** — roughly a quarter of a normal date, because Feb 29 occurs once every four years (link `/leap-year`, `/`).
- **Probability you'll meet one:** for a 50% chance that someone shares YOUR specific birthday you need about **253 people**; in a room of just 23 there's a 50.7% chance *some* two people share a birthday (the paradox — link `/birthday-paradox`).

## 4. The narrative (prose-able — 3–4 sentence paragraphs)
- **Capsule (draft):** "About 22 million people around the world share your birthday — the same month and day — and roughly 930,000 of them are in the United States. The exact number depends on your date: birthdays in the busy early-September stretch have more 'twins,' while December 25 has noticeably fewer. And if you were born on February 29, you're in a much smaller club — only about 5 million leaplings worldwide. (Populations from the UN and U.S. Census; date frequencies from U.S. birth records.)"
- **How many worldwide / in the US:** the ~22M / ~930k figures, explained (population ÷ 365.25).
- **It depends on your date:** the rarity tie-in — your date's frequency scales the count; September dates have more twins, holidays fewer; link `/` (and the tool personalizes it).
- **Born on your exact day:** the ~9,900/day US / ~370k/day world framing — the people who are not just birthday twins but the same age; link `/birth-statistics`.
- **Leap-day twins:** the ~5M figure; link `/leap-year`.
- **Will you ever meet one? (the paradox):** the 253-people-for-50% and the room-of-23 result; link `/birthday-paradox`. This is the satisfying "why does it feel rare but isn't" close.

## 5. Tool spec
- **Input:** birthday (month + day). Prominent Calculate (or live); result hidden until entered (SSR on deep-link).
- **Computation:** estimate twins = population × (date's relative frequency / total) — i.e. scale population ÷ 365.25 by the date's frequency multiplier from the rarity data. Output US + world estimates, the exact-day born count, the date's rarity rank (link `/`), and the Feb 29 special case.
- **Result reveal:** count-up to the world (~22M-ish, date-adjusted) and US (~930k-ish) numbers; a line on exact-day twins; the date-frequency note; the paradox link. 
- **docs/08:** the big numbers **count up** on reveal; the date-variation chart draws in. No live ticker — "how many share it" is a stock, not a rate over time (the live birth ticker lives on `/birth-statistics`); count-up + chart satisfies docs/08. Reuse lib/anim + components/anim.
- **Deep-link:** `/birthday-twins?d=MM-DD`. **OG:** "About 22 million people share your birthday."

## 6. SVGs (2–3, docs/08)
- SVG 1 (signature): **your twins vs the population** — a proportional visual (e.g. ~22M highlighted against the ~8.2B world, or a "1 in 365" style array) making "22 million is a lot, but a tiny slice" visceral; the number counts up on reveal.
- SVG 2: **how your date compares** — a small chart showing your date's twin-count vs the average (and vs the September peak / December low), reusing the rarity frequency data; draws in on scroll. The personal hook.
- All accessible, reduced-motion final state.

## 7. FAQ (genuine, computed)
- Q: How many people share my birthday? A: about 22 million worldwide and ~930,000 in the US share your month and day — though the exact number depends on your date.
- Q: How many people were born on my exact birthday? A: roughly 9,900 a day in the US and ~370,000 worldwide — those are your same-age "birth-day twins."
- Q: Does everyone have the same number of birthday twins? A: no — busy dates (early September) have more, low dates (December 25) have fewer, and February 29 leaplings have only ~5 million worldwide.
- Q: What are the odds I'll meet someone with my birthday? A: you'd need about 253 people for a 50% chance someone shares your exact date — but in a room of 23 there's already a 50.7% chance two people match (the birthday paradox).
- Q: Who shares my birthday? A: this page estimates how many; for the day-level rarity of your date, see the rarity calculator.

## 8. Interlinks
- Out to: / (how rare your birthday is — the frequency behind the estimate), /birthday-paradox (the odds of meeting a twin), /birth-statistics (births per day), /leap-year (Feb 29 twins), /day-of-week-born. The synthesis page — it links to the whole cluster.
- Linked in from: / profile mesh ("how many share your birthday"), /birthday-paradox (shared-birthday tie-in), nav/related.
- Breadcrumb: Home > Birthday Twins (flat — tool).

## 9. Meta
- Title: "Birthday Twins: How Many People Share My Birthday?" — tighten ≤~60: "How Many People Share My Birthday?"
- Meta description: "About 22 million people worldwide and ~930,000 in the US share your birthday — but it depends on your date. Find your birthday-twin count and the odds of meeting one."
- Schema: WebApplication + Article + sitewide. (No Dataset — synthesis/estimate, not a published dataset.) FAQ mirrors visible FAQ.
- Depth: ~1,500–2,000 words. The world/US synthesis + the date-variation + the exact-day + the paradox close carry it; don't pad. NO celebrity/famous-birthday content.

## 10. QA Gate sign-off
- [x] populations verified (UN ~8.2B, Census ~342M)  [x] per-day + date-frequency reuse existing vendored data  [x] paradox figures from `/birthday-paradox`
- [ ] answer-first capsule  [ ] every figure explained in prose  [ ] 3–4 sentence paragraphs  [ ] docs/08 count-up + date-variation chart (no forced ticker — it's a stock, not a rate)
- [ ] WebApplication+Article schema matches content  [ ] OG  [ ] interlinks (synthesis hub → whole cluster) + breadcrumb
- [ ] date-frequency scaling correct (not flat population/365)  [ ] Feb 29 special case (~5M, link /leap-year)  [ ] NO celebrity/famous-birthday module  [ ] no double-render of any visual across states
```
