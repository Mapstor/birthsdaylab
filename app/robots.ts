import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { SITE_URL } from "@/lib/constants";

/**
 * Production-host gate (replaces the previous VERCEL_ENV gate).
 *
 * The bug we're fixing: Vercel sets VERCEL_ENV=production on the
 * project's "production" deployment EVEN WHEN no custom domain is
 * attached and the deployment is reachable only at a *.vercel.app URL.
 * The previous gate (process.env.VERCEL_ENV === "production") therefore
 * leaked Allow:/ to the *.vercel.app host.
 *
 * Fix: key off the LIVE request host instead of any env var. Allow:/
 * fires only when the request arrived at birthdaylab.net (the canonical
 * production host). Every other host — any *.vercel.app, branch preview,
 * hash preview, localhost — gets Disallow:/ with no sitemap line.
 *
 * Implications:
 *   - The function is async because next/headers headers() returns a
 *     Promise in Next 15. MetadataRoute.Robots supports async exports.
 *   - The route becomes dynamic (per-request) rather than statically
 *     generated. That's the whole point: different hosts get different
 *     robots.txt. The route is tiny, so dynamic cost is negligible.
 *
 * Belt-and-suspenders (kept from before): SITE_URL stays hardcoded to
 * https://birthdaylab.net, so even on a non-production host every
 * canonical, OG, schema @id, and sitemap entry points at production.
 * Previews self-identify as copies of the canonical site; this robots
 * gate is the second layer that stops them from being crawled at all.
 */
const PRODUCTION_HOST = "birthdaylab.net";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const h = await headers();
  const hostHeader = (h.get("host") ?? "").toLowerCase();
  // Strip port so "birthdaylab.net" and "birthdaylab.net:443" both match.
  const hostNoPort = hostHeader.split(":")[0];

  const isProductionHost = hostNoPort === PRODUCTION_HOST;

  if (!isProductionHost) {
    return {
      rules: [{ userAgent: "*", disallow: "/" }],
    };
  }

  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
