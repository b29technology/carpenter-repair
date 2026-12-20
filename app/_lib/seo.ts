import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

/** Absolute URL for a site path ("/" -> "https://carpenterrepair.com"). */
export const absoluteUrl = (path: string) =>
  path === "/" || path === "" ? siteConfig.url : `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

const OG_IMAGE = {
  url: siteConfig.ogImage,
  width: 1200,
  height: 630,
  alt: "Carpenter Repair Hyderabad – Doorstep Carpenter Service",
};

/**
 * Per-page metadata: absolute title (no layout template), self-referencing canonical,
 * and page-specific Open Graph + Twitter tags. Metadata objects merge shallowly, so every
 * page must set its own openGraph/twitter or it inherits the root ones.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Trim text to max length on a word boundary (no ellipsis — used for meta tags). */
export function clampText(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const i = cut.lastIndexOf(" ");
  return (i > max * 0.6 ? cut.slice(0, i) : cut).replace(/[\s,;:–-]+$/, "");
}
