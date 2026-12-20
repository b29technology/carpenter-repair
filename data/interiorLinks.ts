/**
 * Small, import-free map from repair category → matching interior design page.
 * Kept separate from data/interiors.ts so client components (e.g. the repair
 * category page) can import it without pulling the full interiors content.
 */
const LINKS: Record<string, { href: string; label: string }> = {
  "modular-kitchen-cabinets": {
    href: "/interiors/modular-kitchen-design",
    label: "Planning a new kitchen? See modular kitchen design",
  },
  "wardrobe-and-cupboard-repair": {
    href: "/interiors/wardrobe-design",
    label: "Planning a new wardrobe? See wardrobe design",
  },
};

export function interiorLinkForRepairCategory(categorySlug: string): { href: string; label: string } | null {
  return LINKS[categorySlug.toLowerCase()] ?? null;
}
