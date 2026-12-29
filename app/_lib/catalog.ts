import {
  CARPENTER_SERVICES_MASTER,
  type ServiceCategory,
  type ServiceSku,
  type SkuFaq,
  type SkuOption,
} from "@/data/servicesMaster";
import { HYDERABAD_AREAS, type AreaData } from "@/data/areas";
import { siteConfig } from "@/config/site";

/** Indian-format rupee string, e.g. 1500 -> "₹1,500". */
export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const validPrice = (n: number) => Number.isFinite(n) && n > 0;

/** Site-relative URL of a SKU child page, e.g. "/services/door-repair-and-installation/door-lock-repair". */
export const skuPath = (categorySlug: string, skuId: string) => `/services/${categorySlug}/${skuId}`;

/** Every selectable option of a SKU (all groups, in display order). */
export function getSkuOptions(sku: ServiceSku): SkuOption[] {
  return (sku.optionGroups ?? []).flatMap((g) => g.options);
}

/**
 * Lowest / highest price of one SKU. Low = cheapest base (non add-on) option or numericPrice;
 * high = most expensive option or numericPrice.
 */
export function getSkuPriceRange(sku: ServiceSku) {
  const groups = sku.optionGroups ?? [];
  const base = groups.filter((g) => !g.isAddOn).flatMap((g) => g.options.map((o) => o.price)).filter(validPrice);
  const all = groups.flatMap((g) => g.options.map((o) => o.price)).filter(validPrice);
  const lows = base.length ? base : validPrice(sku.numericPrice) ? [sku.numericPrice] : all;
  const highs = [...all, ...(validPrice(sku.numericPrice) ? [sku.numericPrice] : [])];
  const low = lows.length ? Math.min(...lows) : 0;
  const high = highs.length ? Math.max(low, ...highs) : low;
  return { low, high };
}

/** "₹89" or "₹89 – ₹1,299" for a SKU. */
export function formatSkuPriceRange(sku: ServiceSku) {
  const { low, high } = getSkuPriceRange(sku);
  return high > low ? `${formatINR(low)} – ${formatINR(high)}` : formatINR(low);
}

/** Lowest / highest price of one service category, options included (from data, never hardcoded). */
export function getServicePriceRange(service: ServiceCategory) {
  const ranges = service.skus.map(getSkuPriceRange).filter((r) => r.low > 0);
  return {
    low: ranges.length ? Math.min(...ranges.map((r) => r.low)) : 0,
    high: ranges.length ? Math.max(...ranges.map((r) => r.high)) : 0,
  };
}

const allRanges = CARPENTER_SERVICES_MASTER.map(getServicePriceRange).filter((r) => r.low > 0);

/** Lowest price across the whole catalogue. */
export const MIN_PRICE = Math.min(...allRanges.map((r) => r.low));
/** Highest price across the whole catalogue. */
export const MAX_PRICE = Math.max(...allRanges.map((r) => r.high));
/** schema.org priceRange string, e.g. "₹100 - ₹1,500". */
export const PRICE_RANGE = `${formatINR(MIN_PRICE)} - ${formatINR(MAX_PRICE)}`;

/** Find a SKU inside a category (case-insensitive id match). */
export function getSkuInCategory(service: ServiceCategory, skuId: string): ServiceSku | undefined {
  const id = skuId.toLowerCase();
  return service.skus.find((s) => s.id.toLowerCase() === id);
}

/** Every category × SKU pair that gets a child page. */
export function getAllSkuRoutes() {
  return CARPENTER_SERVICES_MASTER.flatMap((service) =>
    service.skus.map((sku) => ({ service, sku, path: skuPath(service.slug, sku.id) }))
  );
}

/** SKUs of a category grouped by `section` (in category.sections order, then first appearance). */
export function groupSkusBySection(service: ServiceCategory): { section?: string; skus: ServiceSku[] }[] {
  const hasSections = service.skus.some((s) => s.section);
  if (!hasSections) return [{ skus: service.skus }];
  const order = [...(service.sections ?? [])];
  for (const s of service.skus) {
    const key = s.section ?? "Other services";
    if (!order.includes(key)) order.push(key);
  }
  return order
    .map((section) => ({ section, skus: service.skus.filter((s) => (s.section ?? "Other services") === section) }))
    .filter((g) => g.skus.length > 0);
}

/** 4–6 other SKUs from the same category (same section first, then the rest, wrapping after the current one). */
export function getRelatedSkus(service: ServiceCategory, sku: ServiceSku, limit = 6): ServiceSku[] {
  const idx = service.skus.findIndex((s) => s.id === sku.id);
  const rotated = [...service.skus.slice(idx + 1), ...service.skus.slice(0, Math.max(idx, 0))].filter((s) => s.id !== sku.id);
  const sameSection = sku.section ? rotated.filter((s) => s.section === sku.section) : [];
  const rest = rotated.filter((s) => !sameSection.includes(s));
  return [...sameSection, ...rest].slice(0, limit);
}

/**
 * FAQs shown on (and marked up for) a SKU child page: seo.faqs from data, or 3 factual
 * fallbacks built only from the SKU's own price / time / warranty data.
 */
export function getSkuFaqs(sku: ServiceSku): SkuFaq[] {
  if (sku.seo?.faqs?.length) return sku.seo.faqs;
  const { low, high } = getSkuPriceRange(sku);
  const name = sku.name.toLowerCase();
  const range = high > low ? ` and goes up to ${formatINR(high)} depending on the option you choose` : "";
  return [
    {
      question: `How much does ${name} cost in Hyderabad?`,
      answer: `${sku.name} starts at ${formatINR(low)} in labour${range}. Replacement hardware, if needed, is billed at MRP or you can supply your own. A ₹${siteConfig.inspectionFee} visiting charge applies to jobs under ₹${siteConfig.visitFeeWaiverMin}; for jobs of ₹${siteConfig.visitFeeWaiverMin} or more it is adjusted in the bill.`,
    },
    {
      question: `How long does ${name} take?`,
      answer: `It usually takes about ${sku.timeEstimate} once the carpenter starts. A carpenter from the nearest hub typically reaches you within 25–35 minutes of booking, 8 AM to 9:30 PM on all days.`,
    },
    {
      question: `Is there a guarantee on ${name}?`,
      answer: `Yes. The work carries a ${sku.warranty.toLowerCase()} service guarantee: if the same issue comes back within that period, the carpenter revisits and fixes it at no extra labour cost.`,
    },
  ];
}

/** What is / isn't included on a SKU child page (data first, then safe generic fallbacks). */
export function getSkuInclusions(sku: ServiceSku) {
  const included = sku.seo?.inclusions?.length
    ? sku.seo.inclusions
    : [
        ...(sku.bullets ?? []),
        "Labour by a trained carpenter with professional tools",
        "Fixed price agreed before work starts",
        `${sku.warranty} service guarantee on the work done`,
      ];
  const excluded = sku.seo?.exclusions?.length
    ? sku.seo.exclusions
    : [
        "Replacement hardware and materials (billed at MRP, or supply your own)",
        "Civil, plumbing, electrical or painting work",
        "Any job not listed in the price table above (quoted separately on inspection)",
      ];
  return { included, excluded };
}

/** Highest-demand localities used for "Available across Hyderabad" links. */
const TOP_AREA_SLUGS = [
  "gachibowli",
  "kukatpally",
  "miyapur",
  "kondapur",
  "madhapur",
  "secunderabad",
  "banjara-hills",
  "lb-nagar",
];

export function getTopAreas(limit = 8): AreaData[] {
  const picked = TOP_AREA_SLUGS.map((slug) => HYDERABAD_AREAS.find((a) => a.slug === slug)).filter(
    (a): a is AreaData => Boolean(a)
  );
  for (const a of HYDERABAD_AREAS) {
    if (picked.length >= limit) break;
    if (!picked.includes(a)) picked.push(a);
  }
  return picked.slice(0, limit);
}

/** Number of Hyderabad localities with a dedicated page. */
export const LOCALITIES_COUNT = HYDERABAD_AREAS.length;

export const AREA_ZONES: AreaData["zone"][] = [
  "West Hyderabad",
  "North Hyderabad",
  "Central Hyderabad",
  "East Hyderabad",
  "South Hyderabad",
];

export function getAreasByZone() {
  return AREA_ZONES.map((zone) => ({
    zone,
    areas: HYDERABAD_AREAS.filter((a) => a.zone === zone),
  })).filter((g) => g.areas.length > 0);
}
