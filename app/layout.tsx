import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  GA_MEASUREMENT_ID,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/constants";
import { jsonLdGraph, siteGraph } from "@/lib/schema";

// EU/EEA + UK ISO-3166 codes. Visitors from these regions get
// analytics_storage denied by default (Consent Mode v2) until consent is
// granted; everyone else is granted. UK is included for UK-GDPR/PECR parity.
const CONSENT_DENIED_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR",
  "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK",
  "SI", "ES", "SE", "IS", "LI", "NO", "GB",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s — ${SITE_NAME}` },
  description: SITE_TAGLINE,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { telephone: false, email: false, address: false },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-dvh flex flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:bg-ink-950 focus:text-white focus:px-3 focus:py-2 focus:rounded-md focus:z-50"
        >
          Skip to main content
        </a>

        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />

        {/* Sitewide JSON-LD: Organization + WebSite. Page-specific nodes are
            emitted by individual route segments. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdGraph(siteGraph()) }}
        />

        {/*
          Google Analytics 4 (gtag.js) with Consent Mode v2. Loaded in
          production builds only. Consent defaults are pushed to the dataLayer
          BEFORE the gtag.js library and the config command, so EU/EEA + UK
          visitors are denied analytics/ad storage until consent is granted,
          while the rest of the world is granted analytics storage. Ad consent
          stays denied everywhere until advertising launches. See /privacy.
          AdSense bootstrap still pending (no ads served yet).
        */}
        {process.env.NODE_ENV === "production" && (
          <>
            <Script
              id="ga-consent-default"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('consent', 'default', {
                    'ad_storage': 'denied',
                    'ad_user_data': 'denied',
                    'ad_personalization': 'denied',
                    'analytics_storage': 'denied',
                    'region': ${JSON.stringify(CONSENT_DENIED_REGIONS)}
                  });
                  gtag('consent', 'default', {
                    'ad_storage': 'denied',
                    'ad_user_data': 'denied',
                    'ad_personalization': 'denied',
                    'analytics_storage': 'granted'
                  });
                  gtag('js', new Date());
                  gtag('config', '${GA_MEASUREMENT_ID}');
                `,
              }}
            />
            <Script
              id="ga-lib"
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            />
          </>
        )}
      </body>
    </html>
  );
}
