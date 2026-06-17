# CONTENT BRIEF — /privacy  ·  Privacy Policy (trust page)

> CRITICAL pre-launch page. Must accurately disclose the real ad-tech + analytics setup, satisfy Google AdSense + Google Publisher Policies + Raptive + GDPR (operator is EU-based), and — the hard rule — **MATCH what the site actually does**. A privacy policy that contradicts the real setup is itself a rejection/again-risk. This is a legal-flavored page; write plain, accurate, non-boilerplate prose. NOT a generic template dump.

## Operating facts the page must reflect (the site's REAL behavior)
- Operator: **Moving Data Systems, d.o.o.** (Slovenia, EU) — the data controller.
- The site collects **no account data, no logins, no user-submitted personal info** (no comments, no forms storing PII — except the contact method on /contact). All tools run client-side; birthday/date inputs are processed in the browser and not stored or sent to a server. *(Confirm this is true in the build — the tools are client-computed; if any input is logged server-side, the policy must say so. State it accurately either way.)*
- **Analytics:** Google Analytics 4 (sets cookies, collects usage data, IP-based approximate location). Required for the Raptive application.
- **Advertising:** at launch, Google AdSense (and later Raptive + its ad partners) serve ads using cookies/identifiers, including personalized ads where consent is given.
- **EU/EEA:** a Google-certified Consent Management Platform (CMP) gathers consent for personalized ads / non-essential cookies before they fire.

## Required disclosures (each must appear, in plain language)
1. **Who we are** — Moving Data Systems, d.o.o. is the operator/controller; contact via /contact (or a named privacy email).
2. **What we collect** — usage/analytics data via GA4 (cookies, device/browser info, approximate location from IP); no personal accounts; tool inputs processed in-browser and not stored *(state accurately per the build)*.
3. **Cookies & similar technologies** — the site uses cookies for analytics and advertising; categories (essential, analytics, advertising) and that non-essential cookies fire only with consent in regions that require it.
4. **Advertising — the AdSense/Google disclosure (required)** — state plainly:
   - Third-party vendors, **including Google, use cookies to serve ads based on a user's prior visits** to this and other websites.
   - Google's use of advertising cookies enables it and its partners to serve ads based on visits here and/or other sites.
   - Users can **opt out of personalized advertising** via Google Ads Settings (link: https://adssettings.google.com) and learn more at "How Google uses information from sites or apps that use our services" (https://policies.google.com/technologies/partner-sites).
   - Users can opt out of third-party vendor cookies via www.aboutads.info.
   - **When Raptive is added:** disclose that Raptive and its advertising partners may set cookies/identifiers to serve and measure ads; use Raptive's provided sample privacy language and link to their partner/consent resources. (Add this clause at Raptive onboarding — leave a clearly-marked placeholder now, OR include it from launch if Raptive is the day-one partner per the §5 path decision.)
5. **Legal bases & GDPR rights (operator is EU)** — consent for advertising/analytics cookies; legitimate interest where applicable; the user's rights to access, rectify, erase, object, and withdraw consent; right to lodge a complaint with a supervisory authority (Slovenia's Information Commissioner). How to exercise them (the contact method).
6. **Consent management** — that an EU/EEA visitor sees a consent banner (the CMP) and can change/withdraw consent at any time.
7. **Data retention & sharing** — analytics/ad data handled by Google/Raptive per their own policies (link them); the operator does not sell personal data.
8. **Children** — the site is general-audience, not directed to children under 13/16; no knowing collection from children. (Birthday tools are not child-directed marketing.)
9. **International transfers** — data processed by US-based providers (Google/Raptive) under their safeguards.
10. **Changes & effective date** — last-updated date; policy may change; check back.

## Tone / format
- Plain, honest, readable — short paragraphs (the site's 3–4-sentence rule applies here too; no walls of legalese).
- Real links to Google's opt-out + partner pages (these are the canonical Google URLs — safe to include).
- NO false claims (don't say "we don't use cookies" or "we don't collect data" — the site uses GA4 + ad cookies; say so).
- A short, human intro line, then the sections. Headed sections are fine here (it's a reference doc, not an article).

## Build notes
- Static SSR page; no tool, no chart. Schema: WebPage (+ sitewide Org/WebSite). Breadcrumb Home > Privacy.
- Footer link to /privacy on every page (legal-required, also a trust signal).
- Last-updated date rendered from a constant so it's maintainable.
- The Raptive ad clause: if launching AdSense-first (§5 Path B), include the Google ad disclosures now and a clearly-marked "Additional advertising partners" placeholder; add Raptive's clause at onboarding. If launching Raptive-direct (§5 Path A), include Raptive's clause from day one and skip the AdSense-specific lines if AdSense won't serve.

## QA gate
- [ ] every §"Required disclosures" item present  [ ] matches REAL site behavior (no contradictions)  [ ] Google opt-out links correct + working
- [ ] GDPR rights + Slovenian supervisory authority named  [ ] d.o.o. named as controller  [ ] CMP/consent described  [ ] children clause  [ ] last-updated date
- [ ] plain language, short paragraphs  [ ] footer link sitewide  [ ] no false "we don't use cookies" claims
