/**
 * Areas the owner wants served first. Tier 1 bookings are flagged in Telegram
 * and the admin panel; both tiers come first in menus and area dropdowns.
 * Prices are the same everywhere: priority changes order, not cost.
 */

/** Tier 1: send a carpenter here first. */
export const TOP_PRIORITY_AREAS = ["hitec-city", "gachibowli", "kondapur"];

/** Tier 1 followed by tier 2 (the rest of the West Hyderabad premium belt). */
export const PRIORITY_AREAS = [
  ...TOP_PRIORITY_AREAS,
  "madhapur",
  "jubilee-hills",
  "banjara-hills",
  "financial-district",
  "kokapet",
  "narsingi",
  "manikonda",
  "nallagandla",
];

/** Other spellings people type for an area: alias -> slug. */
const ALIASES: Record<string, string> = {
  "hi-tech-city": "hitec-city",
  "hitech-city": "hitec-city",
  "hi-tec-city": "hitec-city",
  "gachibouli": "gachibowli",
};

const key = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

/** Slug of the priority area named in free text (area name, slug or "Masjid Banda, Kondapur"), if any. */
function prioritySlug(area: string | null | undefined): string | undefined {
  const k = key(area ?? "");
  if (!k) return undefined;
  for (const [alias, slug] of Object.entries(ALIASES)) if (k.includes(alias)) return slug;
  return PRIORITY_AREAS.find((s) => k.includes(s));
}

/** 1 = top priority, 2 = premium belt, 0 = everywhere else. Accepts an area name or slug. */
export function priorityTier(area: string | null | undefined): 0 | 1 | 2 {
  const slug = prioritySlug(area);
  if (!slug) return 0;
  return TOP_PRIORITY_AREAS.includes(slug) ? 1 : 2;
}

/** Same list, priority areas first in PRIORITY_AREAS order, the rest in their original order. */
export function sortByPriority<T extends { slug: string }>(list: readonly T[]): T[] {
  const rank = (slug: string) => {
    const i = PRIORITY_AREAS.indexOf(slug);
    return i < 0 ? PRIORITY_AREAS.length : i;
  };
  return list
    .map((item, i) => ({ item, i }))
    .sort((a, b) => rank(a.item.slug) - rank(b.item.slug) || a.i - b.i)
    .map((x) => x.item);
}

/** SQL LIKE patterns (lower-case) that match an area column for the given tier or both tiers. */
export function priorityLikePatterns(tier?: 1): string[] {
  const slugs = tier === 1 ? TOP_PRIORITY_AREAS : PRIORITY_AREAS;
  const aliases = Object.entries(ALIASES)
    .filter(([, slug]) => slugs.includes(slug))
    .map(([alias]) => alias);
  return [...slugs, ...aliases].map((s) => `%${s.replace(/-/g, "%")}%`);
}
