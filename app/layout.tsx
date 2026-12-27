import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Analytics } from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const DEFAULT_TITLE = "Carpenter Repair Hyderabad | Doorstep Carpenter in 30 Min";

// Search-engine verification tokens — only emitted when the env vars are set (e.g. in Vercel).
const verificationOther: Record<string, string> = {};
if (process.env.BING_SITE_VERIFICATION) {
  verificationOther["msvalidate.01"] = process.env.BING_SITE_VERIFICATION;
}
const verification: Metadata["verification"] =
  process.env.GOOGLE_SITE_VERIFICATION || Object.keys(verificationOther).length > 0
    ? {
        ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
        ...(Object.keys(verificationOther).length > 0 ? { other: verificationOther } : {}),
      }
    : undefined;

/**
 * Root metadata. Canonical URLs are NOT set here — every page sets its own
 * self-referencing `alternates.canonical` (see app/_lib/seo.ts), so a page can
 * never inherit the homepage canonical. Icons come from app/icon.tsx,
 * app/apple-icon.tsx and public/favicon.ico; the manifest from app/manifest.ts.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Carpenter Repair",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Carpenter Repair Hyderabad – Doorstep Carpenter Service" }],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  // No index/follow here (they are the default). Leaving them out avoids a conflicting
  // "index, follow" next to the automatic "noindex" on 404 pages.
  robots: {
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  ...(verification ? { verification } : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${inter.variable} font-sans scroll-smooth antialiased`}>
      <head>
        <meta name="geo.region" content="IN-TG" />
        <meta name="geo.placename" content="Hyderabad" />
        <meta name="geo.position" content={`${siteConfig.geo.latitude};${siteConfig.geo.longitude}`} />
        <meta name="ICBM" content={`${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-amber-100 selection:text-amber-900">
        <ScrollToTop />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
