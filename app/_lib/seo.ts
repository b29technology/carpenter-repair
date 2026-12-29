import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { ServiceCategory, ServiceSku } from "@/data/catalogTypes";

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
  image,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  /** Optional page-specific share image (site path or absolute URL); defaults to the site OG image. */
  image?: { url: string; alt: string; width?: number; height?: number };
  /** Keep the page out of search results but let crawlers follow its links. */
  noindex?: boolean;
}): Metadata {
  description = withPhone(description);
  const url = absoluteUrl(path);
  const ogImage = image
    ? { ...image, url: image.url.startsWith("http") ? image.url : absoluteUrl(image.url) }
    : OG_IMAGE;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_IN",
      type,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage.url],
    },
  };
}

/**
 * Most bookings are phone calls, often straight from the search result, so every meta
 * description ends with the number when it fits in 160 chars (it replaces a generic
 * "Book now." style ending when there is one).
 */
export function withPhone(description: string, max = 160): string {
  if (description.includes(siteConfig.phone) || description.includes(siteConfig.phoneRaw)) return description;
  const call = `Call ${siteConfig.phone}.`;
  const base = description
    .replace(/\s*(Call or WhatsApp to book|Book (?:a carpenter|a visit|a carpenter visit)?\s*(?:now|today)?|Call to book)\.?\s*$/i, "")
    .replace(/\s+$/, "");
  let body = /[.!?]$/.test(base) ? base : `${base}.`;
  // Too long? Drop trailing short sentences ("Dust-free work.", "30-day guarantee.") until it fits.
  while (`${body} ${call}`.length > max) {
    const cut = body.replace(/\s*[^.!?]+[.!?]$/, "");
    if (cut === body || cut.length < 90) return description;
    body = cut;
  }
  return `${body} ${call}`;
}

/** Trim text to max length on a word boundary (no ellipsis — used for meta tags). */
export function clampText(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const i = cut.lastIndexOf(" ");
  return (i > max * 0.6 ? cut.slice(0, i) : cut).replace(/[\s,;:–|-]+$/, "");
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** <title> for a SKU child page: data metaTitle when it fits in 60 chars, otherwise generated (≤ 60). */
export function skuTitle(sku: ServiceSku, lowPrice = sku.numericPrice) {
  const fromData = sku.seo?.metaTitle?.trim();
  if (fromData && fromData.length <= 60) return fromData;
  const price = inr(lowPrice);
  const candidates = [
    `${sku.name} in Hyderabad | From ${price}`,
    `${sku.name} Hyderabad | From ${price}`,
    `${sku.name} in Hyderabad`,
  ];
  return candidates.find((t) => t.length <= 60) ?? clampText(`${sku.name} Hyderabad`, 60);
}

/** Visible H1 for a SKU child page. */
export function skuH1(sku: ServiceSku) {
  return sku.seo?.h1?.trim() || `${sku.name} in Hyderabad`;
}

/** Meta description for a SKU child page: data metaDescription when ≤ 158 chars, otherwise generated (~140–158). */
export function skuDescription(sku: ServiceSku, category: ServiceCategory, lowPrice = sku.numericPrice) {
  const fromData = sku.seo?.metaDescription?.trim();
  if (fromData && fromData.length <= 158) return fromData;
  const price = inr(lowPrice);
  const candidates = [
    `${sku.name} in Hyderabad from ${price}. Doorstep ${category.shortTitle.toLowerCase()} carpenter in 30 mins, fixed price & 30-day guarantee. Call or WhatsApp to book.`,
    `${sku.name} in Hyderabad from ${price}. Doorstep carpenter in 30 mins, fixed price & 30-day guarantee. Call or WhatsApp to book today.`,
    `${sku.name} in Hyderabad from ${price}. Carpenter at your door in 30 mins, fixed price & 30-day guarantee. Book now.`,
    `${sku.name} in Hyderabad from ${price}. Fixed price, 30-day guarantee. Book now.`,
  ];
  return (
    candidates.find((d) => d.length >= 130 && d.length <= 158) ??
    candidates.find((d) => d.length <= 158) ??
    clampText(candidates[candidates.length - 1], 158)
  );
}
