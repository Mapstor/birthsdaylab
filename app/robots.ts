import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

/**
 * Production-pinned + preview-noindex posture.
 *
 * SITE_URL stays hardcoded to the production domain in lib/constants.ts,
 * so canonicals / schema @ids / sitemap entries / OG metadata URLs always
 * point at birthdaylab.com regardless of which environment serves the
 * page. Preview deploys (vercel.app hostnames) self-identify as copies of
 * production rather than originals.
 *
 * Robots is the matching half: when VERCEL_ENV is anything other than
 * "production" (i.e. preview deploys), emit Disallow:/ so crawlers won't
 * index the preview hostname. When VERCEL_ENV is "production" (or unset,
 * for local dev), emit the normal allow + sitemap + host.
 */
export default function robots(): MetadataRoute.Robots {
  const isProduction =
    !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

  if (!isProduction) {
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
