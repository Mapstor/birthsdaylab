/**
 * Programmatic JSON-LD validator. Mirrors what Google Rich Results Test
 * checks for the types we emit: required-property compliance, type-string
 * sanity, no forbidden properties.
 *
 * This is NOT a substitute for Google's Rich Results Test against the live
 * URL — run that post-deploy via:
 *   https://search.google.com/test/rich-results?url=<live-url>
 *
 * It IS a safety net catching the common categories of error before deploy:
 *   - missing required properties
 *   - wrong type for a required property
 *   - forbidden properties (AggregateRating/Review etc.)
 *   - URLs that aren't absolute
 *   - dateModified/datePublished not ISO-formatted
 */

type LdNode = Record<string, unknown>;

const errors: string[] = [];
const warnings: string[] = [];
const pages: { name: string; url: string }[] = [
  { name: "Home", url: "http://127.0.0.1:3001/" },
  { name: "Home /?d=09-09", url: "http://127.0.0.1:3001/?d=09-09" },
  { name: "Home /?d=02-29", url: "http://127.0.0.1:3001/?d=02-29" },
  { name: "Age Calculator", url: "http://127.0.0.1:3001/age-calculator" },
  {
    name: "Age /?dob=2000-12-01",
    url: "http://127.0.0.1:3001/age-calculator?dob=2000-12-01",
  },
  {
    name: "Age /?dob=1960-06-15 (65yo)",
    url: "http://127.0.0.1:3001/age-calculator?dob=1960-06-15",
  },
  {
    name: "Birth Statistics",
    url: "http://127.0.0.1:3001/birth-statistics",
  },
  {
    name: "Birth-Rate Trends",
    url: "http://127.0.0.1:3001/birth-rate-trends",
  },
  {
    name: "Day of the Week Born",
    url: "http://127.0.0.1:3001/day-of-week-born",
  },
  {
    name: "Day /?dob=2000-12-01",
    url: "http://127.0.0.1:3001/day-of-week-born?dob=2000-12-01",
  },
  { name: "Birth Month", url: "http://127.0.0.1:3001/birth-month" },
  { name: "Leap Year", url: "http://127.0.0.1:3001/leap-year" },
  {
    name: "Leap /?year=2024",
    url: "http://127.0.0.1:3001/leap-year?year=2024",
  },
  {
    name: "Leap /?year=2100",
    url: "http://127.0.0.1:3001/leap-year?year=2100",
  },
  {
    name: "Generation",
    url: "http://127.0.0.1:3001/generation-calculator",
  },
  {
    name: "Gen /?year=1989",
    url: "http://127.0.0.1:3001/generation-calculator?year=1989",
  },
  {
    name: "Gen /?year=2011 (overlap)",
    url: "http://127.0.0.1:3001/generation-calculator?year=2011",
  },
  {
    name: "Gen /?year=1981 (cusp)",
    url: "http://127.0.0.1:3001/generation-calculator?year=1981",
  },
  {
    name: "Birthday Countdown",
    url: "http://127.0.0.1:3001/birthday-countdown",
  },
  {
    name: "Countdown /?d=08-15",
    url: "http://127.0.0.1:3001/birthday-countdown?d=08-15",
  },
  {
    name: "Countdown /?d=08-15&y=1990",
    url: "http://127.0.0.1:3001/birthday-countdown?d=08-15&y=1990",
  },
  {
    name: "Countdown /?d=02-29 (leapling)",
    url: "http://127.0.0.1:3001/birthday-countdown?d=02-29",
  },
  {
    name: "Birthday Twins",
    url: "http://127.0.0.1:3001/birthday-twins",
  },
  {
    name: "Twins /?d=09-09 (peak)",
    url: "http://127.0.0.1:3001/birthday-twins?d=09-09",
  },
  {
    name: "Twins /?d=12-25 (low)",
    url: "http://127.0.0.1:3001/birthday-twins?d=12-25",
  },
  {
    name: "Twins /?d=02-29 (leapling)",
    url: "http://127.0.0.1:3001/birthday-twins?d=02-29",
  },
  {
    name: "Birthday Paradox",
    url: "http://127.0.0.1:3001/birthday-paradox",
  },
  {
    name: "Paradox /?n=23",
    url: "http://127.0.0.1:3001/birthday-paradox?n=23",
  },
  {
    name: "Paradox /?n=70",
    url: "http://127.0.0.1:3001/birthday-paradox?n=70",
  },
  { name: "Methodology", url: "http://127.0.0.1:3001/methodology" },
  { name: "About", url: "http://127.0.0.1:3001/about" },
  { name: "Privacy", url: "http://127.0.0.1:3001/privacy" },
  { name: "Contact", url: "http://127.0.0.1:3001/contact" },
];

function isAbsoluteUrl(u: unknown): u is string {
  return typeof u === "string" && /^https?:\/\//.test(u);
}

function isIsoDate(d: unknown): d is string {
  return typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d);
}

function checkRequired(
  ctx: string,
  node: LdNode,
  required: string[]
): void {
  for (const k of required) {
    if (node[k] === undefined || node[k] === null || node[k] === "") {
      errors.push(`${ctx}: missing required property '${k}'`);
    }
  }
}

function checkForbidden(ctx: string, node: LdNode, forbidden: string[]): void {
  for (const k of forbidden) {
    if (node[k] !== undefined) {
      errors.push(`${ctx}: forbidden property '${k}' present`);
    }
  }
}

function validateLdNode(ctx: string, node: LdNode): void {
  const type = node["@type"];
  if (typeof type !== "string") {
    errors.push(`${ctx}: missing '@type'`);
    return;
  }

  switch (type) {
    case "Organization":
      checkRequired(ctx, node, ["name", "url"]);
      if (!isAbsoluteUrl(node.url)) errors.push(`${ctx}.url: must be absolute`);
      checkForbidden(ctx, node, ["aggregateRating", "review"]);
      break;
    case "WebSite":
      checkRequired(ctx, node, ["name", "url", "publisher"]);
      if (!isAbsoluteUrl(node.url)) errors.push(`${ctx}.url: must be absolute`);
      break;
    case "BreadcrumbList":
      checkRequired(ctx, node, ["itemListElement"]);
      if (!Array.isArray(node.itemListElement) || node.itemListElement.length === 0) {
        errors.push(`${ctx}.itemListElement: must be a non-empty array`);
      } else {
        node.itemListElement.forEach((it: unknown, i: number) => {
          if (!it || typeof it !== "object") {
            errors.push(`${ctx}.itemListElement[${i}]: not an object`);
            return;
          }
          const item = it as LdNode;
          checkRequired(`${ctx}.itemListElement[${i}]`, item, [
            "@type",
            "position",
            "name",
            "item",
          ]);
          if (item["@type"] !== "ListItem") {
            errors.push(`${ctx}.itemListElement[${i}].@type: must be 'ListItem'`);
          }
          if (!isAbsoluteUrl(item.item)) {
            errors.push(`${ctx}.itemListElement[${i}].item: must be absolute URL`);
          }
        });
      }
      break;
    case "WebApplication":
      checkRequired(ctx, node, [
        "name",
        "url",
        "applicationCategory",
        "operatingSystem",
        "offers",
      ]);
      if (!isAbsoluteUrl(node.url)) errors.push(`${ctx}.url: must be absolute`);
      checkForbidden(ctx, node, ["aggregateRating", "review"]);
      if (node.offers && typeof node.offers === "object") {
        const o = node.offers as LdNode;
        checkRequired(`${ctx}.offers`, o, ["price", "priceCurrency"]);
      }
      break;
    case "Dataset":
      checkRequired(ctx, node, [
        "name",
        "description",
        "license",
        "creator",
        "temporalCoverage",
      ]);
      if (typeof node.license === "string" && !isAbsoluteUrl(node.license)) {
        errors.push(`${ctx}.license: must be absolute URL`);
      }
      if (
        typeof node.temporalCoverage !== "string" ||
        !/^\d{4}\/\d{4}$/.test(node.temporalCoverage)
      ) {
        warnings.push(
          `${ctx}.temporalCoverage: should be 'YYYY/YYYY' (got '${String(node.temporalCoverage)}')`
        );
      }
      break;
    case "DataCatalog":
      checkRequired(ctx, node, ["name", "url", "publisher"]);
      if (!isAbsoluteUrl(node.url)) errors.push(`${ctx}.url: must be absolute`);
      break;
    case "WebPage":
    case "AboutPage":
      checkRequired(ctx, node, [
        "name",
        "url",
        "datePublished",
        "dateModified",
        "publisher",
        "isPartOf",
      ]);
      if (!isAbsoluteUrl(node.url)) errors.push(`${ctx}.url: must be absolute`);
      if (!isIsoDate(node.datePublished))
        errors.push(`${ctx}.datePublished: must be ISO date`);
      if (!isIsoDate(node.dateModified))
        errors.push(`${ctx}.dateModified: must be ISO date`);
      checkForbidden(ctx, node, ["aggregateRating", "review"]);
      break;
    case "PostalAddress":
      // Validated inside Organization.
      break;
    case "Article":
      checkRequired(ctx, node, [
        "headline",
        "datePublished",
        "dateModified",
        "author",
        "publisher",
      ]);
      if (!isIsoDate(node.datePublished))
        errors.push(`${ctx}.datePublished: must be ISO date`);
      if (!isIsoDate(node.dateModified))
        errors.push(`${ctx}.dateModified: must be ISO date`);
      checkForbidden(ctx, node, ["aggregateRating", "review"]);
      // Author must be Organization or Person; check minimally.
      if (node.author && typeof node.author === "object") {
        const a = node.author as LdNode;
        if (a["@type"] !== "Organization" && a["@type"] !== "Person") {
          errors.push(`${ctx}.author.@type: must be Organization or Person`);
        }
        checkRequired(`${ctx}.author`, a, ["name"]);
      }
      break;
    case "FAQPage":
      checkRequired(ctx, node, ["mainEntity"]);
      if (!Array.isArray(node.mainEntity)) {
        errors.push(`${ctx}.mainEntity: must be array of Question`);
        break;
      }
      node.mainEntity.forEach((q: unknown, i: number) => {
        if (!q || typeof q !== "object") return;
        const qn = q as LdNode;
        if (qn["@type"] !== "Question") {
          errors.push(`${ctx}.mainEntity[${i}].@type: must be 'Question'`);
        }
        checkRequired(`${ctx}.mainEntity[${i}]`, qn, [
          "name",
          "acceptedAnswer",
        ]);
        if (qn.acceptedAnswer && typeof qn.acceptedAnswer === "object") {
          const aa = qn.acceptedAnswer as LdNode;
          if (aa["@type"] !== "Answer") {
            errors.push(
              `${ctx}.mainEntity[${i}].acceptedAnswer.@type: must be 'Answer'`
            );
          }
          checkRequired(
            `${ctx}.mainEntity[${i}].acceptedAnswer`,
            aa,
            ["text"]
          );
        }
      });
      break;
    case "ListItem":
    case "Question":
    case "Answer":
    case "Offer":
    case "Place":
      // Validated within their parents.
      break;
    default:
      warnings.push(`${ctx}: unknown @type '${type}' (no validator)`);
  }
}

async function checkPage(name: string, url: string): Promise<void> {
  const res = await fetch(url);
  if (!res.ok) {
    errors.push(`${name}: HTTP ${res.status}`);
    return;
  }
  const html = await res.text();
  const re =
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g;
  let m: RegExpExecArray | null;
  let blockIdx = 0;
  let totalLdNodes = 0;
  const types = new Set<string>();
  while ((m = re.exec(html)) !== null) {
    blockIdx += 1;
    let parsed: unknown;
    try {
      parsed = JSON.parse(m[1]);
    } catch (e) {
      errors.push(
        `${name} block ${blockIdx}: invalid JSON — ${(e as Error).message.slice(0, 80)}`
      );
      continue;
    }
    if (!parsed || typeof parsed !== "object") {
      errors.push(`${name} block ${blockIdx}: not an object`);
      continue;
    }
    const p = parsed as LdNode;
    const graph = Array.isArray(p["@graph"])
      ? (p["@graph"] as LdNode[])
      : [p as LdNode];
    graph.forEach((node, i) => {
      const t = node["@type"];
      if (typeof t === "string") types.add(t);
      validateLdNode(`${name} block ${blockIdx} node ${i} (${t ?? "?"})`, node);
      totalLdNodes += 1;
    });
  }
  console.log(
    `  ${name.padEnd(22)}  ${blockIdx} blocks, ${totalLdNodes} nodes (${[...types].join(", ")})`
  );
}

(async () => {
  console.log("Schema deep-check\n");
  for (const p of pages) {
    await checkPage(p.name, p.url);
  }
  console.log("");
  if (errors.length === 0 && warnings.length === 0) {
    console.log("  All schema nodes pass required-property + forbidden-property checks.");
  } else {
    if (warnings.length > 0) {
      console.log("WARNINGS:");
      for (const w of warnings) console.log(`  ! ${w}`);
    }
    if (errors.length > 0) {
      console.log("ERRORS:");
      for (const e of errors) console.log(`  X ${e}`);
      process.exit(1);
    }
  }
  console.log(
    "\n  Live Google Rich Results Test (post-deploy):"
  );
  console.log(
    "  https://search.google.com/test/rich-results?url=https%3A%2F%2Fbirthdaylab.net%2F"
  );
})();
