/**
 * Catalog types for Carpenter Repair Hyderabad.
 *
 * Structure (mirrors how customers browse doorstep services):
 *   ServiceCategory  → e.g. "Wooden Door"            (/services/<category-slug>)
 *     ServiceSku     → e.g. "Door locks & latches"   (/services/<category-slug>/<sku-id>)
 *       SkuOptionGroup → e.g. "Select lock type"
 *         SkuOption    → e.g. "Tower bolt repair" ₹89, 20 mins
 *
 * Images are served locally from /images/carpentry/<sku-id>.webp and /images/hero/*.webp.
 */

/** One selectable job inside a SKU's "View details" sheet. */
export interface SkuOption {
  /** Stable kebab-case id, unique within the SKU. */
  id: string;
  name: string;
  /** Labour price in ₹ (hardware/material extra unless stated). */
  price: number;
  /** Human duration, e.g. "20 mins", "2 hrs 30 mins". */
  duration: string;
  /** Short helper line shown under the option (optional). */
  note?: string;
  /** "per item", "per hinge", "per mesh" … shown next to the price (optional). */
  unit?: string;
}

export interface SkuOptionGroup {
  /** e.g. "Select repair type", "Number of shelves". */
  name: string;
  /** "single" = pick one (radio), "multi" = pick any with quantity. Default "multi". */
  selection?: "single" | "multi";
  /** For combo SKUs: later groups are add-ons priced on top of the base. */
  isAddOn?: boolean;
  options: SkuOption[];
}

export interface SkuFaq {
  question: string;
  answer: string;
}

export interface ServiceSku {
  /** Kebab-case id; also the child-page URL segment. */
  id: string;
  name: string;
  /** Display string, e.g. "Starts at ₹89". Must equal the cheapest option (or numericPrice). */
  price: string;
  fixedRate: string;
  /** Cheapest price in ₹ (min of options when options exist). */
  numericPrice: number;
  timeEstimate: string;
  warranty: string;
  /** Only for SKUs with real booking history; omit for new SKUs. */
  rating?: number;
  reviewsCount?: string;
  isPackage?: boolean;
  /** Derived from optionGroups when present; kept for older data. */
  optionsCount?: number;
  bullets?: string[];
  imageUrl: string;
  description: string;
  categoryTitle: string;
  categorySlug: string;
  /** Grouping heading on the category page, e.g. "Beds", "Wardrobes". */
  section?: string;
  /** Options shown in the "View details" sheet. */
  optionGroups?: SkuOptionGroup[];
  /** Child page (SEO) content. */
  seo?: {
    /** ≤ 60 chars, keyword first, e.g. "Door Lock Replacement in Hyderabad | From ₹119". */
    metaTitle: string;
    /** 140–158 chars with CTA. */
    metaDescription: string;
    /** H1 for the child page, e.g. "Door Lock Replacement in Hyderabad". */
    h1: string;
    /** 120–220 words, unique, answer-first, Hyderabad context, no fluff. */
    intro: string;
    /** What is / isn't included (labour vs hardware), 3–6 bullets. */
    inclusions?: string[];
    exclusions?: string[];
    /** 3–5 SKU-specific FAQs, answer-first, prices from options only. */
    faqs: SkuFaq[];
    /** Extra search phrases this page targets (not rendered as meta keywords). */
    keywords?: string[];
  };
}

export interface ServiceCategory {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  iconName: string;
  startingPrice: string;
  description: string;
  heroImage: string;
  highIntentKeywords: string[];
  features: string[];
  /** Order of SKU sections on the category page (optional). */
  sections?: string[];
  skus: ServiceSku[];
  subServices: ServiceSku[]; // Backward compatibility alias
  faqs: { question: string; answer: string }[];
}

/**
 * Pricing rule versus the Urban Company Hyderabad rate card (Dec 2026):
 * ~8% lower, ending in 9. ₹99 → ₹89, ₹199 → ₹179, ₹299 → ₹269, ₹999 → ₹909.
 */
export function priceBelowUc(ucPrice: number): number {
  if (ucPrice <= 49) return Math.max(39, Math.floor((ucPrice * 0.92) / 10) * 10 - 1);
  return Math.floor((ucPrice * 0.92) / 10) * 10 - 1;
}
