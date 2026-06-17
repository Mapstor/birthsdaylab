# BirthdayLab.com — LAUNCH & AD-POLICY COMPLIANCE CHECKLIST

> The gate between "built" and "earning." A policy violation can permanently disable an AdSense account and is treated as portfolio risk (it can poison the operator's standing across domains). Nothing monetized goes live until the relevant sections below are GREEN. Three policy regimes apply, in this order: **Google AdSense Program Policies** → **Google Publisher Policies/Restrictions** (these govern AdSense too) → **Raptive** (the portfolio's premium partner, stricter than AdSense). Last verified against primary sources: 2026-06-17.

---

## 0. POLICY SOURCES (primary — re-check before applying; Google revises without notice)
- AdSense eligibility: support.google.com/adsense/answer/9724
- AdSense Program Policies: support.google.com/adsense/answer/48182
- Google Publisher Policies + Restrictions (apply to AdSense): support.google.com/adsense/answer/10008391 + /10437795
- Raptive eligibility: help.raptive.com/hc/en-us/articles/360032840891
- Raptive new-site checklist: help.raptive.com/hc/en-us/articles/4409423579803
- **Operator must keep current** — per Google's T&Cs it's the publisher's responsibility to track policy changes.

---

## 1. WHAT THE POLICIES ACTUALLY REQUIRE (the bar, in plain terms)

### 1a. AdSense — the three rejection reasons (verified)
The top-three reasons applications fail, per Google's own framing:
1. **Insufficient content** — pages must be high-quality, original, and attract an audience. (BirthdayLab: 11 substantive data pages — strong on this, IF nothing thin/empty is live.)
2. **Site doesn't comply with AdSense Program Policies.**
3. **Site doesn't adhere to Webmaster/Search Quality guidelines.**
Plus two hard mechanics:
- **You must own the site / have access to the HTML source.** (✓ — Mapstor repo, Vercel.)
- **Applicant 18+.** (✓.)

### 1b. The originality / AI clause — the one to take seriously for a pSEO/data site
Google's 2026 guidance explicitly warns: **content must be unique and genuine; avoid auto-generated AI content and rewriting from other sites.** This is the single highest-risk area for a programmatically-built site.
- **BirthdayLab's defense is real and must be made visible:** every page is built from *verified primary data* (CDC/NCHS, SSA, UN, Census, FiveThirtyEight under CC BY 4.0), with original computation, original prose, original SVG visualizations, and genuine tools — not spun or templated filler. This is "meaningful human involvement" + information gain, which is exactly what the policy rewards.
- **Action:** the `/methodology` + `/about` pages must SAY this plainly (sourcing, computation, editorial process). Don't bury the differentiator — the reviewer needs to see it. (See §3.)
- **The `google-ai-content-policy` skill is the portfolio's standing gate** — confirm BirthdayLab was built under it (it was; no per-date/per-year fan-out, finite generateStaticParams only, every figure verified-or-omitted).

### 1c. Google Publisher Policies — content that is NEVER monetizable
These govern AdSense serving. Content Google won't monetize at all: illegal content, IP-infringing content, dangerous/derogatory content, sexually explicit content, etc. **BirthdayLab is clean** — birth statistics, calendar math, generational data. No risk categories. ONE thing to keep clean:
- **The life-expectancy framing on `/age-calculator`** — already handled (neutral population-average, non-morbid; saved to CC memory). Keep it that way; a death-countdown framing could read as "dangerous/derogatory." ✓ already compliant.
- **No user-generated content** (no comments) → no UGC moderation liability. ✓.

### 1d. Google Publisher RESTRICTIONS — content that gets *fewer* ads (not a ban)
Restricted ≠ banned; it just earns less. BirthdayLab has none of the restricted categories (no alcohol/gambling/sexual-suggestive/shocking content). ✓.

### 1e. Raptive — the premium-partner bar (stricter; the portfolio's real target)
Verified current requirements:
- **Pageview minimum: 25,000/month** (dropped from 100,000 in Oct 2025).
- **BUT: Platinum / Platinum Elite / Luminary creators have the pageview minimum WAIVED for additional sites.** → If BirthdayLab is added under the existing Elite Platinum account, **it may not need to hit 25k first.** CONFIRM with Raptive contact (Jasmine) whether a brand-new domain under the Elite Platinum account can onboard pre-traffic, or whether new domains still ramp via AdSense first. *(This materially changes the launch path — see §5.)*
- **Geographic:** 40% (100k+) / 50% (25k–99k) of traffic from US/UK/CA/NZ/AU. BirthdayLab is US-centric data → tier-1 traffic will dominate. ✓ by design.
- **"High-quality, original, meaningful human involvement"** — same defense as 1b; Raptive's policy team reviews every site and explicitly screens for this. The verified-primary-data story is the answer.
- **Site build makes it easy to add/configure/manage ads** — Next.js/Vercel, clean DOM, defined content regions. ✓.
- **Registered business name listed clearly on the site** — Raptive's new-site checklist requires this. → **Moving Data Systems, d.o.o. must appear on the site** (footer + /about). ACTION (see §3).
- **Privacy policy required** (Raptive provides a sample). ACTION (see §3).
- **GA4 set up + tracking** (Raptive needs read-only GA access at application). ACTION (see §4).

---

## 2. THE COMPLIANCE-CRITICAL SITE REQUIREMENTS (must be TRUE before applying anywhere)
- [ ] **No thin, empty, or placeholder routes are live.** Phase-2 routes (zodiac/birthstones/etc.) must NOT be deployed as empty shells during review — a live-but-empty route is "insufficient content." Keep Phase 2 un-deployed or noindexed-and-unlinked until built. **(Highest-priority structural rule.)**
- [ ] **Privacy Policy** — complete, and accurately discloses third-party ad cookies (Google/AdSense, and Raptive when added), what data is collected, and links to Google's cookie/ads info + an opt-out path. This is both a Google requirement and a Raptive requirement. (Most common trust-page rejection cause.)
- [ ] **About page** — real operator identity (Moving Data Systems, d.o.o.), what the site is, the sourcing/編集 philosophy (the originality defense). Not a stub.
- [ ] **Contact page** — a real, working contact method.
- [ ] **Methodology page** — already real; confirm it states sourcing + computation + verified-or-omitted standard (the AI-originality defense).
- [ ] **Registered business name (Moving Data Systems, d.o.o.) visible** — footer + /about (Raptive requirement).
- [ ] **ads.txt** — present at root once an ad partner is assigned (AdSense gives the line; Raptive manages its own). Empty/placeholder for now; populate at activation.
- [ ] **Cookie consent / CMP** — for EU/EEA traffic a Google-certified CMP is required for personalized ads (operator is in the EU; this is not optional for GDPR). Plan the CMP before turning on ads.
- [ ] **No copyrighted material reproduced** — all data used under license (CC BY 4.0 attributed) or public-domain (US gov); all prose original. ✓ by build standard — confirm attributions render on every data page.
- [ ] **Functional, navigable, mobile-friendly, fast** — ✓ by build standard (docs/08, SSR, Vercel). Confirm no broken links/orphans (the no-orphans rule has been enforced per-commit).

---

## 3. TRUST PAGES — bring to full strength (LONGEST POLE — do first)
Priority order (most common rejection cause first):

### 3a. /privacy (CRITICAL — must be done before any ad code)
Must accurately disclose:
- The site uses cookies and similar technologies.
- **Third-party vendors, including Google, use cookies to serve ads based on prior visits** (the standard AdSense disclosure language).
- Google's use of advertising cookies + link to Google's ads/privacy policy and the user opt-out (adssettings.google.com / "How Google uses information").
- When Raptive is added: Raptive/its partners' ad cookies (Raptive provides sample language — use it).
- What first-party data the site collects (analytics via GA4) and why.
- EU/EEA rights (GDPR) + the CMP/consent mechanism, since the operator is EU-based.
- Contact for privacy questions (the d.o.o.).
- Last-updated date.
- **Honesty rule:** the policy must match what the site ACTUALLY does. A privacy policy that contradicts the real ad-tech setup is itself a rejection/again-risk. Don't claim "we don't use cookies" while serving ads.

### 3b. /about
- Operator: **Moving Data Systems, d.o.o.** (registered business name — also satisfies Raptive).
- What BirthdayLab is and who it's for.
- **The originality/sourcing philosophy** — the AI-content defense, stated plainly: primary sources (CDC/NCHS, SSA, UN, Census, FiveThirtyEight/CC BY 4.0), original computation, verified-or-omitted standard, original tools + visualizations. This is the page that tells a reviewer "this is not spun content."
- Organization schema already sitewide; /about is the human-readable counterpart.

### 3c. /contact
- A real, working contact method (email to the d.o.o. or a form that delivers). Not a dead mailto to nothing.

### 3d. /methodology (already real — verify, don't rebuild)
- Confirm it states: sources, how figures are computed, the verified-or-omitted standard, the CC BY 4.0 attribution, last-updated. (It does — just confirm before launch.)

**[Claude's next deliverables for this section: full content briefs for /privacy and /about, written to the disclosures above. /privacy first.]**

---

## 4. DEPLOY + TECHNICAL PRE-LAUNCH
- [ ] **Push to a PRIVATE GitHub remote** (Mapstor org) — no remote exists yet. Then deploy to Vercel.
- [ ] **XML sitemap** — all 11 pages + trust pages; confirm priorities; exclude any un-built Phase-2 routes. Submit to Search Console.
- [ ] **robots.txt** — allow crawl; reference sitemap; disallow nothing that should rank.
- [ ] **Rich Results Test on LIVE URLs** — all 11 pages. The local schema-walker is necessary-not-sufficient; eligibility only confirms against deployed URLs. (Deferred across every build — clear it here.)
- [ ] **GA4** installed + tracking (required for Raptive application; useful for AdSense readiness).
- [ ] **Search Console** verified; sitemap submitted; check Coverage for errors.
- [ ] **404 / no-orphan / no-broken-link** final crawl.
- [ ] **CMP** (Google-certified consent management) wired for EU traffic before ads go live.

---

## 5. APPLICATION PATH (decide the sequence — affects timing)
Two viable paths; CONFIRM which with Raptive contact (Jasmine) before acting:

**Path A — Raptive direct (preferred if eligible):** if a new domain under the existing **Elite Platinum** account can onboard with the pageview minimum WAIVED, BirthdayLab could go straight to Raptive without an AdSense phase or a 25k-traffic wait. This mirrors the mapwithradius.com "pursue Raptive directly, never AdSense" precedent. → Confirm new-domain eligibility under Elite Platinum.

**Path B — AdSense first, Raptive at threshold:** apply to AdSense once §2 + §3 are green; once traffic builds, move to Raptive (now only 25k/mo, or waived under Elite Platinum). Standard portfolio path.

**Either way, do NOT apply until:** §2 all true, §3 trust pages complete, §4 deployed + schema-validated on live URLs, and zero thin/empty routes live.

---

## 6. ORDERED EXECUTION (what to actually do, in sequence)
1. [ ] Trust pages: /privacy → /about → /contact complete; /methodology verified; d.o.o. name in footer. **(§3 — start here)**
2. [ ] Confirm no thin/empty routes live; Phase-2 routes un-deployed/unlinked. **(§2)**
3. [ ] Push to private remote → Vercel deploy. **(§4)**
4. [ ] Sitemap + robots + GA4 + Search Console; submit sitemap. **(§4)**
5. [ ] Rich Results Test on all 11 live URLs; fix any failures. **(§4)**
6. [ ] CMP for EU traffic wired. **(§2/§4)**
7. [ ] Confirm application path with Jasmine (Raptive Elite Platinum new-domain eligibility). **(§5)**
8. [ ] Apply (Raptive direct if eligible, else AdSense first). **(§5)**

---

## 7. STANDING RULES (carry to every portfolio site)
- Verified-or-omitted data standard + `google-ai-content-policy` skill as a hard gate (already portfolio-wide).
- Privacy policy must MATCH real ad-tech behavior — never contradictory.
- No live-but-empty routes during any ad review, ever.
- Registered d.o.o. name on every monetized site (Raptive requirement + trust signal).
- Re-read the primary policy URLs (§0) before each new application — Google changes policies without notice.
