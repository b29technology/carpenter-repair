import { CARPENTER_SERVICES_MASTER, type ServiceCategory } from "@/data/servicesMaster";
import { HYDERABAD_AREAS, type AreaData } from "@/data/areas";

/** Indian-format rupee string, e.g. 1500 -> "₹1,500". */
export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const prices = (service: ServiceCategory) =>
  service.skus.map((s) => s.numericPrice).filter((n) => Number.isFinite(n) && n > 0);

/** Lowest / highest SKU price of one service category (from data, never hardcoded). */
export function getServicePriceRange(service: ServiceCategory) {
  const p = prices(service);
  return { low: p.length ? Math.min(...p) : 0, high: p.length ? Math.max(...p) : 0 };
}

const allPrices = CARPENTER_SERVICES_MASTER.flatMap(prices);

/** Lowest SKU price across the whole catalogue. */
export const MIN_PRICE = Math.min(...allPrices);
/** Highest SKU price across the whole catalogue. */
export const MAX_PRICE = Math.max(...allPrices);
/** schema.org priceRange string, e.g. "₹100 - ₹1,500". */
export const PRICE_RANGE = `${formatINR(MIN_PRICE)} - ${formatINR(MAX_PRICE)}`;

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
