# DOSSIER — Generation Calculator ("What generation am I?")  ·  URL: /generation-calculator  ·  Template: 1 (tool)

> Pure lookup (birth year → generation). The integrity hook: most generation calculators present the ranges as hard official fact. Ours attributes them correctly — Pew through Gen Z; Gen Alpha/Beta = McCrindle, not Pew or government — flags that boundaries are fuzzy research conventions (the 2010–2012 Gen Z/Alpha overlap), and carries Pew's own 2023 caution. That honesty is the differentiator. CC builds only from verified facts.

## 1. Intent & keywords
- Primary: what generation am i (40,500)
- Secondary: generation by birth year · what generation is [year] · generation years · am i a millennial / gen z / gen x
- Tertiary / question-variants (H2/H3 + FAQ): born in 19XX what generation (answered by the TOOL, not per-year pages) · what is a zillennial · what generation comes after gen z · generation birth year chart · is gen alpha official
- Intent: transactional ("which generation is my year?"). Tool answers instantly for any year; editorial owns the ranges, the attribution nuance, and the cusp identities. The "born in [year]" long-tail (80+ variants) is captured by the tool — NEVER per-year pages.

## 2. Sources
- **Pew ranges (Silent → Gen Z):** Pew Research Center — Millennials 1981–1996 (set 2018/2019), Gen Z 1997–2012 (working definition). Cite Pew.
- **Gen Alpha / Gen Beta:** McCrindle Research (Australian social-research firm) — Gen Alpha 2010–2024, Gen Beta 2025–2039. NOT Pew, NOT government. Cite McCrindle.
- **Pew's 2023 caution:** Pew announced (May 2023, Kim Parker) it would use generational analysis only where historical data allows meaningful same-life-stage comparisons, would not default to generational framing, and has NOT named Gen Z's successors. Cite Pew.
- These are in `docs/03-data-sources.md` §4 already; this dossier matches it.

## 3. Verified facts & figures
**Generation ranges:**
| Generation | Birth years | Source |
|---|---|---|
| Greatest / G.I. | ~1901–1927 | (pre-Pew convention) |
| Silent | 1928–1945 | Pew |
| Baby Boomers | 1946–1964 | Pew (Census-official boundary) |
| Generation X | 1965–1980 | Pew |
| Millennials (Gen Y) | 1981–1996 | Pew |
| Generation Z | 1997–2012 | Pew |
| Generation Alpha | 2010–2024 | **McCrindle (not Pew)** |
| Generation Beta | 2025–2039 | **McCrindle (not Pew)** |
- **Spans:** Boomers are the longest at 19 years; Pew notes a typical generation runs ~15–18 years.
- **The overlap:** a year born 2010–2012 is Gen Z under Pew (through 2012) AND Gen Alpha under McCrindle (from 2010) — both are right under their own framework. Generation boundaries are research tools, not laws.
- **Cusp identities (folk terms, not official):** "Xennials" (~1977–1983, Gen X/Millennial cusp); "Zillennials" (~1993–1998, Millennial/Gen Z cusp). Label clearly as informal cusp terms.
- **Pew's 2023 stance:** stepped back from rigid generational labels; treats them as a tool for same-life-stage comparison, not fixed boxes — and has not defined what comes after Gen Z (Alpha/Beta come from McCrindle).

## 4. The narrative (prose-able — 3–4 sentence paragraphs)
- **Capsule (draft):** "Enter your birth year and this tool tells you your generation. The widely used ranges come from the Pew Research Center: Baby Boomers (1946–1964), Gen X (1965–1980), Millennials (1981–1996), and Gen Z (1997–2012). The newer labels — Gen Alpha (2010–2024) and Gen Beta (2025–2039) — come from McCrindle Research, not Pew, and the boundaries between any two generations are fuzzy by design: they're tools for comparing people at similar life stages, not hard rules."
- **The ranges:** the full table, with each source attributed in prose.
- **Who defines them (the honesty section):** Pew defines through Gen Z; Gen Alpha/Beta are McCrindle; none are government/legal. Explain the 2010–2012 Gen Z/Alpha overlap. This is the page's unique value.
- **The cusps:** Xennials and Zillennials as popular informal identities for people born near a boundary — clearly not official.
- **Why the edges are fuzzy (Pew's caution):** Pew's 2023 note that generations are a comparison tool, not rigid categories; boundaries shift and researchers disagree. Frame respectfully — don't overclaim precision.
- Ties to the cluster: link to `/age-calculator` (your exact age) and `/` (your birthday). The `/` rarity tool's profile mesh surfaces generation.

## 5. Tool spec
- **Input:** birth year (number) — or accept full DOB and use the year. Prominent Calculate; result hidden until pressed (or SSR'd on deep-link).
- **Computation:** year → generation lookup from the §3 table (in code); flag if the year sits in the 2010–2012 Gen Z/Alpha overlap (show both) or within a cusp band (Xennial/Zillennial note).
- **Result reveal:** "You're a [Millennial]" headline, the birth-year range, current age range, the source attribution inline (Pew / McCrindle), a cusp/overlap note where apt, and the user's year marked on the generation timeline.
- **docs/08:** the generation timeline draws in on scroll; the user's marker animates in on calculate; headline/age count-up. No live ticker (generation isn't a rate/time). Reuse lib/anim + components/anim.
- **Deep-link:** `/generation-calculator?year=YYYY`. **OG:** "Born in 1989? You're a Millennial."

## 6. SVGs (2–3, docs/08)
- SVG 1 (signature, body + result): **the generation timeline** — a horizontal band from ~1901 to 2039 segmented by generation, each labeled with its range and source; on calculate, the user's year is marked. Draws in on scroll. Make the Pew vs McCrindle distinction visible (e.g. a subtle style/legend difference for the McCrindle-defined Alpha/Beta).
- SVG 2 (body): the **2010–2012 overlap** detail — a zoom showing Gen Z (Pew) and Gen Alpha (McCrindle) overlapping, illustrating "two frameworks, both right."
- All accessible (title/desc/role), reduced-motion final state.

## 7. FAQ (genuine, sourced)
- Q: What generation am I? A: enter your birth year above; the tool maps it to the Pew (Silent–Gen Z) or McCrindle (Alpha/Beta) range.
- Q: What are the generation birth years? A: Silent 1928–45, Boomers 1946–64, Gen X 1965–80, Millennials 1981–96, Gen Z 1997–2012 (Pew); Gen Alpha 2010–24, Gen Beta 2025–39 (McCrindle).
- Q: Is Gen Alpha an official generation? A: it's a convention from McCrindle Research, not Pew or any government; useful shorthand, not an official classification.
- Q: What comes after Gen Z? A: Gen Alpha (2010–2024), then Gen Beta (2025–2039), both per McCrindle — Pew has not defined Gen Z's successors.
- Q: What's a Zillennial? A: an informal label for people born around 1993–1998, on the Millennial/Gen Z cusp — not an official generation.

## 8. Interlinks
- Out to: /age-calculator (your exact age), / (your birthday + the profile mesh surfaces generation), /birth-rate-trends (the Baby Boom that names a generation). 
- Linked in from: / profile mesh ("your generation"), /age-calculator (generation badge), nav/related.
- Breadcrumb: Home > Generation Calculator (flat — it's a tool).

## 9. Meta
- Title: "What Generation Am I? Birth-Year Generation Calculator" — tighten ≤~60: "What Generation Am I? (Generation Calculator)"
- Meta description: "Enter your birth year to find your generation. Boomer, Gen X, Millennial, Gen Z (Pew) or Gen Alpha/Beta (McCrindle) — with the real birth-year ranges and where they overlap."
- Schema: WebApplication + Article + sitewide. (No Dataset — definitional ranges, not a dataset.) FAQ mirrors visible FAQ.
- Depth: ~1,500–1,900 words. The ranges + the attribution honesty + the cusps + Pew's caution carry it; don't pad. NO per-year pages — the tool owns the "born in [year]" long-tail.

## 10. QA Gate sign-off
- [x] Pew ranges + McCrindle Alpha/Beta + Pew's 2023 caution verified  [ ] ranges match docs/03 §4
- [ ] answer-first capsule  [ ] every range attributed in prose  [ ] 3–4 sentence paragraphs  [ ] docs/08 timeline draws in + marker on calculate
- [ ] WebApplication+Article schema matches content  [ ] OG  [ ] interlinks + breadcrumb  [ ] tight, not padded
- [ ] Gen Alpha/Beta attributed to McCrindle (NOT Pew/government)  [ ] 2010–2012 Gen Z/Alpha overlap explained  [ ] cusps labeled informal  [ ] NO per-year fan-out pages  [ ] no double-render of the timeline across states
```
