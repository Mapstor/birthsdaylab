# 02 — Schema Spec (JSON-LD, accurate to 2026)

Rules: schema must mirror visible page content; never fabricate ratings, reviews, or credentials; FAQPage is comprehension-only (FAQ rich results were deprecated May 2026). Emit JSON-LD in a `<script type="application/ld+json">`. Use a single `@graph` per page where multiple types apply.

## Sitewide (every page)

**Organization** (once, ideally referenced by @id) + **WebSite** + **BreadcrumbList**.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://birthdaylab.net/#org",
      "name": "BirthdayLab",
      "url": "https://birthdaylab.net/",
      "logo": "https://birthdaylab.net/logo.png"
    },
    {
      "@type": "WebSite",
      "@id": "https://birthdaylab.net/#website",
      "url": "https://birthdaylab.net/",
      "name": "BirthdayLab",
      "publisher": { "@id": "https://birthdaylab.net/#org" }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://birthdaylab.net/" },
        { "@type": "ListItem", "position": 2, "name": "Zodiac Signs", "item": "https://birthdaylab.net/zodiac-signs" }
      ]
    }
  ]
}
```

## Template 1 — Tool/Calculator pages

Add **WebApplication** + **Dataset** (if data-backed) + **Article** (for the editorial section).

```json
{
  "@type": "WebApplication",
  "name": "Birthday Rarity Calculator",
  "url": "https://birthdaylab.net/",
  "applicationCategory": "UtilityApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  "description": "Find how rare your birthday is, how many people share it, and its rank out of 366 dates, using U.S. birth records."
}
```

```json
{
  "@type": "Dataset",
  "name": "U.S. birth frequency by calendar date (1994–2014)",
  "description": "Number of U.S. births by day of the year, used to rank birthday rarity.",
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "creator": { "@type": "Organization", "name": "FiveThirtyEight (CDC/NCHS, SSA source data)" },
  "temporalCoverage": "1994/2014",
  "isAccessibleForFree": true
}
```

`Article` here describes the explainer/editorial section (author = real operator, datePublished, dateModified).

## Template 2 — Data/Hub pages

**Article** + **Dataset**. The Dataset node points at the underlying CDC WONDER / UN WPP data and (where offered) the downloadable CSV via `distribution`.

```json
{
  "@type": "Dataset",
  "name": "U.S. births by month",
  "creator": { "@type": "Organization", "name": "CDC WONDER Natality" },
  "temporalCoverage": "1995/2024",
  "distribution": {
    "@type": "DataDownload",
    "encodingFormat": "text/csv",
    "contentUrl": "https://birthdaylab.net/data/births-by-month.csv"
  },
  "isAccessibleForFree": true
}
```

## Template 3 — Reference/Entity pages

**Article** (+ **Dataset** where a page presents a real dataset, e.g. zodiac date ranges). Each instance has unique name/description/about reflecting that specific sign/month/animal. Optionally set `about` to the entity (e.g. a `Thing`/`DefinedTerm` for the sign).

## FAQ markup

Include **FAQPage** ONLY when the page has a genuine, visible Q&A block, and the JSON must mirror that visible text verbatim. Treat it as machine-comprehension help, not a rich-result or AI-Overview unlock. Do not add FAQ markup to pages without real on-page FAQs.

## Forbidden

- `AggregateRating` / `Review` with numbers we didn't legitimately collect.
- `author`/`Person` with credentials or names that don't exist.
- Any property describing content not visible on the page.
- HowTo (deprecated) and other retired rich-result types as a ranking play.

## Validation

Validate every template with Google's Rich Results Test and Schema.org validator before first build of that template; re-validate when a template changes.
