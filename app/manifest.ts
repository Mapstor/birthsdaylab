import type { MetadataRoute } from "next";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";

/**
 * Web app manifest — served at /manifest.webmanifest and automatically
 * referenced from <head> via Next.js's metadata route convention.
 *
 * Icons reference the same dynamic ImageResponse generators used for
 * the favicon (app/icon.tsx) and iOS home-screen (app/apple-icon.tsx),
 * so the brand mark stays consistent across surfaces.
 *
 * theme_color matches the BirthdayLab accent color used in the header
 * pill, the opengraph-image generator, and the dynamic icons.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: SITE_NAME,
    description: SITE_TAGLINE,
    start_url: "/",
    display: "standalone",
    background_color: "#fafbfd",
    theme_color: "#ff5a3c",
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
