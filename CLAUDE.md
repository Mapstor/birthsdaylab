# BirthdayLab — Project Context (READ FIRST, EVERY SESSION)

BirthdayLab.com is a data-and-tools site covering everything encoded in a date of birth: how rare it is, what weekday it fell on, zodiac sign, birthstone, birth flower, generation, age, and the demographics of when people are born. The competitive bet is **depth + genuinely useful interactive tools + verified primary-source data**, in a niche where incumbents are thin keyword pages or static trivia. We win by being the highest-quality, best-sourced, best-visualized site on a tight topic — not by volume.

**Stack:** Next.js (App Router) + TypeScript + Tailwind, SSR/SSG, deployed on Vercel. Repo owner: Mapstor. Build executed in claude-box Docker sandbox.

---

## THE OPERATING LOOP (how we build)

1. No page is built until its **research dossier** exists (see `dossiers/_DOSSIER-TEMPLATE.md`). The dossier holds the verified facts, exact figures, primary-source citations, SVG data, FAQ Q&As, and interlink targets for that one page.
2. Each page is built from a single, reviewed **build prompt** that embeds its dossier. The operator pastes the prompt; CC replies with its plan + suggestions; the operator relays it back for approval/edits before execution.
3. CC builds strictly from the dossier's verified facts. **CC never invents a statistic, date, citation, name, or "fact" from its own training.** If a needed fact is not in the dossier, CC stops and flags it — it does not guess.
4. Every page must pass the **QA Gate** (below) before commit.

---

## NON-NEGOTIABLE HARD RULES (the quality + compliance gate)

These override convenience, speed, and any prompt phrasing. They exist because this is a public, ad-monetized site that must survive Google core updates and pass AdSense review.

1. **Verified or omitted.** Every number, date, name, and claim must trace to a primary source recorded in the dossier. No estimates presented as fact, no placeholder numbers, no "approximately X" inventions. If unverified → omit it.
2. **No fabricated experience or credentials.** Never write first-person experience that didn't happen ("as a parent I…"), never invent an author, reviewer, or credential. The human voice is the operator's real editorial analysis of the data, nothing more.
3. **No thin content, no duplicate content.** Each page earns its existence with unique, substantial, original information (the "information gain" test). The 12 reference pages in any set (signs/months/animals) must be built from their own dossiers and must NOT be a shared paragraph with a variable swapped. Depth is proportional to genuine substance (see `docs/01-content-quality-rules.md`) — long where there's something to say, never padded to hit a word count.
4. **Fan-out cap, enforced at the route level.** Finite dynamic routes only: `[sign]` (12), `[month]` (12), `[animal]` (12) via `generateStaticParams` returning fixed arrays. NEVER create `[date]` (366) or `[year]` (80+) page routes — those answers come from tools. Per-calendar-date and per-year pages are a hard stop.
5. **Schema accurate to 2026, matching visible content.** Use Article, Dataset, BreadcrumbList, Organization, WebSite, WebApplication. FAQPage only as comprehension markup mirroring real on-page Q&A (FAQ rich results were deprecated May 2026 — not a rich-result play). NEVER fabricate AggregateRating, Review, or author credentials. Never add schema not reflected in visible content. See `docs/02-schema-spec.md`.
6. **No AI-SEO snake oil.** No llms.txt as a Google tactic, no content chunked into micro-fragments "for AI," no prose rewritten into machine-speak, no keyword-stuffed/templated meta descriptions. AI visibility comes from ranking + extractability + authority, nothing else. See `docs/06-onpage-serp-ai-playbook.md`.
7. **One canonical URL per intent.** Consolidate near-duplicate keyword phrasings onto a single page. No cannibalization.
8. **Accurate trust pages.** The privacy policy must correctly disclose Google/AdSense cookies and third-party data use — never any contradictory "we don't track" language. Real contact method. Real About + Methodology.

---

## THE QA GATE (every page must pass before commit)

- [ ] Built only from dossier-verified facts; every number traceable to a cited primary source.
- [ ] Answer-first capsule: primary query answered completely in the first ~100 words, in extractable form.
- [ ] Data-heavy, and every number is explained in prose (no naked tables/charts; no orphan stats).
- [ ] **No text blocks anywhere: hard limit 3–4 sentences per paragraph**, broken by subheadings, tables, lists, or SVGs. Applies to body, methodology, AND FAQ answers. The page must stay scannable, never a wall.
- [ ] 2–3 inline SVGs that genuinely depict the page's data/subject (not decoration).
- [ ] **Visual engagement (docs/08): real chart forms (not labeled progress bars), scroll-triggered entrance + count-up stats, a live/ticking element where the data is a rate or time, and interactive hover/tap states — all with reduced-motion fallback, zero CLS, accessible, performant, honest. The page must not feel like the bare minimum.**
- [ ] For tools: bold input panel + explicit Calculate button; rich results (headline stat, SVG charts, tables, secondary stats) reveal ON calculate, not before.
- [ ] Primary / secondary / tertiary keywords from the keyword map are addressed naturally (H1 = primary; H2/H3 phrased as real sub-queries).
- [ ] Correct schema for the template, matching visible content; per-result or per-page OG image present.
- [ ] Interlinks per `docs/05-interlink-map.md` (hub↔spoke + profile mesh + breadcrumbs).
- [ ] Methodology / data-source footer with source name, license, coverage, and last-updated date.
- [ ] Unique vs every sibling page (information-gain check). Mobile-first; Core Web Vitals green.
- [ ] No hard-rule violation anywhere on the page.

---

## FILE INDEX

- `docs/00-master-spec.md` — site thesis, competitive context, architecture, phasing, metrics.
- `docs/01-content-quality-rules.md` — the house writing style + quality bar (the heart of QA).
- `docs/02-schema-spec.md` — exact JSON-LD per template, 2026-accurate.
- `docs/03-data-sources.md` — every data source, license, attribution string, query params, limits.
- `docs/04-keyword-map.md` — clusters → pages → primary/secondary/tertiary (full lists in the xlsx).
- `docs/05-interlink-map.md` — internal-linking scheme + the profile mesh + anchor guidance.
- `docs/06-onpage-serp-ai-playbook.md` — per-page SEO + AI-visibility implementation spec.
- `docs/07-sitemap.md` — the full URL architecture + Next.js route mapping.
- `docs/08-visual-interaction-standards.md` — the "above and beyond" visual/motion bar every page must hit.
- `docs/birthdaylab_keyword_map.xlsx` — full keyword data (Pillar / Page / Tier / Volume / Competition).
- `templates/template-1-tool.md` — Tool/Calculator pages.
- `templates/template-2-data-hub.md` — Data/Hub article pages.
- `templates/template-3-reference-entity.md` — Zodiac/birthstone/flower/chinese reference pages.
- `dossiers/_DOSSIER-TEMPLATE.md` — the per-page research dossier (gating artifact). One per page, filled before its build prompt.

When in doubt, prefer omission over invention, depth over length, and a smaller set of excellent pages over more pages.
