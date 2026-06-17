# CONTENT BRIEF — /about  ·  About page (trust page)

> Pre-launch trust page. Two jobs: (1) establish real operator identity + E-E-A-T (who runs this, why it's trustworthy), and (2) make the **originality / sourcing defense VISIBLE** — the answer to Google's and Raptive's "is this auto-generated/spun content?" screen. This is where a human reviewer learns BirthdayLab is built from verified primary data with genuine human involvement, not templated filler. Not a stub — a real, specific page.

## Operating facts the page must establish
- Operator: **Moving Data Systems, d.o.o.** — a registered company (Slovenia, EU). State the registered business name plainly (also a Raptive requirement + a trust signal).
- BirthdayLab is a data-and-tools site about what's encoded in a date of birth: how common/rare it is, birth statistics and trends, the day of the week and month, generations, leap-day birthdays, the birthday paradox, and how many people share it.
- The site's standard: **verified-or-omitted** — every figure traces to a primary source; nothing is invented or estimated without saying so.

## Required content (each must appear)
1. **What BirthdayLab is** — a clear 2–3 sentence statement of the site's purpose and who it's for (anyone curious about the data behind their birthday).
2. **Who runs it** — Moving Data Systems, d.o.o., an independent operator of data-driven reference sites. (Human-readable counterpart to the sitewide Organization schema.)
3. **The sourcing philosophy — the originality defense (the most important section):**
   - Data comes from **primary, authoritative sources**: CDC/NCHS (US births and natality), the SSA period life table, the UN World Population Prospects, the US Census Bureau, and FiveThirtyEight's birth-date dataset (used under CC BY 4.0). Name them.
   - Figures are **computed and verified** by BirthdayLab, not copied — original calculation, original prose, original data visualizations, and interactive tools built specifically for this site.
   - The **verified-or-omitted standard**: if a number can't be traced to a credible source, it doesn't go on the site. Estimates are labeled as estimates.
   - This is the line that tells a reviewer: not spun, not auto-generated — primary data + genuine human editorial and engineering.
4. **How to use the site / what you'll find** — a short orientation to the main tools (links to the rarity calculator, age calculator, birth statistics, etc.) — doubles as an internal-link hub.
5. **Accuracy & corrections** — a sentence inviting corrections via /contact, with a commitment to fix errors. (E-E-A-T trust signal.)
6. **Contact** — point to /contact and name the operator.

## Tone / format
- Confident, specific, human. Avoid generic "welcome to our website" filler.
- Short paragraphs (3–4 sentence rule). A clean, scannable page.
- The sourcing section is the heart — give it the most space; it's the differentiator and the compliance defense in one.
- Real internal links to the main tools.

## Build notes
- Static SSR page; no tool. Schema: WebPage / AboutPage (+ sitewide Org/WebSite — the Organization node should already carry the operator name; /about is its human-readable form). Breadcrumb Home > About.
- Footer link to /about sitewide.
- The d.o.o. name also goes in the **footer** sitewide (Raptive requirement: registered business name clearly listed). If not already present, add it in the same pass.
- Last-updated optional; an "established/since" line is a nice trust touch if accurate.

## QA gate
- [ ] registered business name (Moving Data Systems, d.o.o.) stated + in footer sitewide
- [ ] sourcing/originality section present, names the primary sources, states verified-or-omitted  [ ] reads as genuine human-built, not boilerplate
- [ ] what-the-site-is + who-runs-it + corrections/contact  [ ] internal links to main tools  [ ] short paragraphs, specific prose
- [ ] AboutPage/WebPage schema + breadcrumb  [ ] footer link sitewide
