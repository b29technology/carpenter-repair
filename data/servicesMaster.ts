/**
 * Master carpentry catalog for Hyderabad. Each category lives in data/categories/<slug>.ts.
 */
export * from "./catalogTypes";
import type { ServiceCategory, ServiceSku } from "./catalogTypes";
import { doorRepairAndInstallation } from "./categories/door-repair-and-installation";
import { wardrobeAndCupboardRepair } from "./categories/wardrobe-and-cupboard-repair";
import { decorMirrorInstallation } from "./categories/decor-mirror-installation";
import { shelfAndCabinetInstallation } from "./categories/shelf-and-cabinet-installation";
import { modularKitchenCabinets } from "./categories/modular-kitchen-cabinets";
import { furnitureAssemblyAndRepair } from "./categories/furniture-assembly-and-repair";
import { generalWoodworkAndDrilling } from "./categories/general-woodwork-and-drilling";
import { woodPolishingAndRefurbishing } from "./categories/wood-polishing-and-refurbishing";
import { furnitureAssembly } from "./categories/furniture-assembly";

export const CARPENTER_SERVICES_MASTER: ServiceCategory[] = [
  doorRepairAndInstallation,
  wardrobeAndCupboardRepair,
  decorMirrorInstallation,
  shelfAndCabinetInstallation,
  modularKitchenCabinets,
  furnitureAssemblyAndRepair,
  generalWoodworkAndDrilling,
  woodPolishingAndRefurbishing,
  furnitureAssembly,
];

export function getServiceBySlug(slug: string): ServiceCategory | undefined {
  return CARPENTER_SERVICES_MASTER.find(
    (s) => s.slug.toLowerCase() === slug.toLowerCase()
  );
}

export function getAllServiceSlugs(): string[] {
  return CARPENTER_SERVICES_MASTER.map((s) => s.slug);
}

export function getAllSkus(): ServiceSku[] {
  return CARPENTER_SERVICES_MASTER.flatMap((s) => s.skus);
}

