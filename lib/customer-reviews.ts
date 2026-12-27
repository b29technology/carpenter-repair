import { unstable_cache } from "next/cache";
import { dbConfigured, query } from "@/lib/db";
import { HYDERABAD_AREAS } from "@/data/areas";
import type { ReviewItem } from "@/data/testimonials";

/** Cache tag for approved customer reviews (revalidated when the admin approves/hides one). */
export const CUSTOMER_REVIEWS_TAG = "customer-reviews";

/** Quick-tap options on the review page. Each one adds its own sentence. */
export const REVIEW_TAGS = [
  { id: "on-time", label: "Came on time", sentence: "The carpenter came on time." },
  { id: "neat", label: "Neat, clean work", sentence: "The work was neat and he cleaned up after." },
  { id: "fair-price", label: "Fair price", sentence: "The price was fair, as quoted." },
  { id: "polite", label: "Polite & helpful", sentence: "He was polite and explained what he was doing." },
  { id: "quick", label: "Done quickly", sentence: "The job was finished quickly." },
  { id: "good-hardware", label: "Good hardware", sentence: "Good quality hardware was used." },
  { id: "recommend", label: "Will recommend", sentence: "I will recommend them to friends." },
] as const;

export const REVIEW_TAGS_BY_ID: Record<string, (typeof REVIEW_TAGS)[number]> = Object.fromEntries(
  REVIEW_TAGS.map((t) => [t.id, t])
);

interface ApprovedRow {
  id: number;
  lead_id: number;
  name: string;
  area: string | null;
  service: string | null;
  rating: number;
  tags: string | null;
  comment: string | null;
  created_at: string;
}

function relativeDate(created: string): string {
  const days = Math.max(0, Math.floor((Date.now() - Date.parse(created.replace(" ", "T") + "+05:30")) / 86_400_000));
  if (days < 1) return "Today";
  if (days < 2) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${days < 14 ? "" : "s"} ago`;
  if (days < 365) return `${Math.floor(days / 30)} month${days < 60 ? "" : "s"} ago`;
  return "Over a year ago";
}

function categoryFor(service: string): string {
  const s = service.toLowerCase();
  if (s.includes("door") || s.includes("lock")) return "Door Repair & Fitting";
  if (s.includes("wardrobe") || s.includes("cupboard")) return "Wardrobe & Cupboard Repair";
  if (s.includes("kitchen") || s.includes("tandem") || s.includes("drawer")) return "Modular Kitchen Repair";
  if (s.includes("drill") || s.includes("mount") || s.includes("woodwork")) return "Drilling & Mounting";
  if (s.includes("interior")) return "Interior Work";
  return "Furniture Assembly & Repair";
}

function toReviewItem(r: ApprovedRow): ReviewItem {
  const areaName = (r.area || "Hyderabad").trim();
  const area = HYDERABAD_AREAS.find((a) => a.name.toLowerCase() === areaName.toLowerCase());
  const tags = (r.tags || "")
    .split(",")
    .map((t) => REVIEW_TAGS_BY_ID[t]?.label)
    .filter(Boolean);
  return {
    id: `customer-${r.id}`,
    name: r.name,
    areaSlug: area?.slug ?? "",
    areaName: area?.name ?? areaName,
    societyOrLandmark: areaName,
    serviceCategory: categoryFor(r.service || ""),
    rating: Number(r.rating),
    date: relativeDate(r.created_at),
    title: tags.length ? tags.slice(0, 2).join(", ") : "Verified booking",
    comment: r.comment || tags.join(". "),
    verified: true,
    orderId: `CR-${r.lead_id}`,
    subService: r.service || undefined,
  };
}

const loadApproved = unstable_cache(
  async (): Promise<ApprovedRow[]> => {
    if (!dbConfigured()) return [];
    try {
      return await query<ApprovedRow>(
        `SELECT r.id, r.lead_id, r.name, r.area, r.service, r.rating, r.tags, r.comment, r.created_at
         FROM reviews r JOIN leads l ON l.id = r.lead_id
         WHERE r.status = 'approved' AND l.source <> 'demo'
         ORDER BY r.created_at DESC LIMIT 60`
      );
    } catch (err) {
      // Never break a public page because the database is unreachable.
      console.error("[customer-reviews] load failed:", err);
      return [];
    }
  },
  ["customer-reviews-approved"],
  { tags: [CUSTOMER_REVIEWS_TAG], revalidate: 86400 }
);

/** Approved real reviews, newest first. Pass an area slug to get only that area's. */
export async function getCustomerReviews(areaSlug?: string): Promise<ReviewItem[]> {
  const items = (await loadApproved()).map(toReviewItem);
  return areaSlug ? items.filter((r) => r.areaSlug === areaSlug) : items;
}
