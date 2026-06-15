# 06 — On-Page SERP + AI Visibility Playbook (maximalist, 2026)

Governing principle: AI Overviews/AI Mode need no special schema and no llms.txt; the AI layer sits on top of normal SEO (most AIO citations come from pages already ranking top-10/20). So the path is: rank + extractability + authority. Maximalist = max on what works, zero on the hacks (section 4). Over-doing schema or chunking content actively hurts.

## 0. Universal baseline — EVERY page

**Technical:** SSR/SSG; Core Web Vitals green (LCP <2.5s, INP <200ms, CLS <0.1); mobile-first (tool + answer capsule visible without scroll on phone); self-canonical; in XML sitemap; ≤2 clicks from home; one H1 = primary query; logical H2/H3 phrased as real sub-queries; unique non-templated title (≤~60 chars) + human-written meta description per page; per-page OG + Twitter card; visible last-updated + dateModified.

**Extractability (the AI-citation core):** answer-first capsule (primary query fully answered in first ~100 words, liftable) — the single highest-leverage element; every claim specific + attributed to a named source with link; short single-idea paragraphs (real prose, NOT pre-chopped fragments); comparison tables for any multi-item data (LLMs extract tables better than prose); genuine Q&A for the question-variants.

**Schema:** sitewide Organization + WebSite + BreadcrumbList; Article on data/explainer pages; Dataset on data-backed pages (Dataset Search + provenance); WebApplication on tools; FAQPage only where real visible Q&A exists. Never fabricated ratings/reviews/credentials; never schema beyond visible content. (See 02-schema-spec.md.)

**E-E-A-T:** real named operator byline; `/methodology` (sources + how each tool computes + cadence); per-page data-source footer (source, license, coverage, updated date); `/about` with the real person.

## 1. Per-template specifics

**Tool/hero (Template 1):** tool above the fold, instant, no login; deep-linkable result + per-result OG share image (the backlink/mention engine); static answer-first capsule beside the tool; below it: ranked data table/chart → methodology → genuine FAQ → interlinks. The tool is the click-magnet when an AIO answers the bare fact.

**Data/hub (Template 2):** lead with answer capsule + headline stat (named source); interactive chart + downloadable CSV (earns .edu/journalist links + Dataset Search); comparison tables; annual data refresh with visible date bump.

**Reference/entity (Template 3):** each of the 12 genuinely distinct (own dossier, no boilerplate); answer-first; link up to hub + lateral to the date tool + same-month sibling; pulled into the profile mesh.

## 2. Internal-link & entity engine
The `/` tool result distributes a "birthday profile" linking every attribute page; hub↔spoke bidirectional; breadcrumbs; consistent entity naming so the site reads as one coherent "birthdate" topic entity (helps Google + LLM retrieval). (Full scheme: 05-interlink-map.md.)

## 3. SERP-feature & AI targeting
- Featured snippet: answer-first capsule + a table/ordered list.
- AI Overview / AI Mode: rank top-20 first, then win citation via extractable capsule + named stats + tables + freshness. A meaningful share of AIO citations rank below top-10 — structure/authority can punch above rank (the opening for a new site).
- Cross-engine (ChatGPT/Perplexity/Gemini): same extractable structure + named primary sources; the tool and downloadable data are the differentiators.
- Zero-click defense: the interactive tool is the reason to click through even after the answer is summarized.

## 4. What we deliberately DO NOT do
- llms.txt as a Google tactic (no special processing). [A trivial static one for Claude/Perplexity is fine; never a paid "Google AI SEO" service.]
- FAQ/HowTo schema for rich results (deprecated).
- Chunking content into micro-paragraphs "for AI" (harms E-E-A-T + humans; Google extracts passages natively).
- Rewriting prose into stilted machine-speak.
- Fabricated AggregateRating/Review/author credentials; excessive schema.
- Per-date (366) / per-year (80+) fan-out pages.
- Keyword-stuffed or templated meta descriptions.

## 5. Measurement
GSC (AIO folded into Web type since June 2025; combine with sampling); Core Web Vitals field data; monthly manual AI-engine sampling of top ~30 target queries across AIO/ChatGPT/Gemini/Perplexity; rank tracking on the Phase-1 cluster before opening Phase 2.
