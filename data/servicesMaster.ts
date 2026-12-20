/**
 * Master carpentry catalog for Hyderabad. Each category lives in data/categories/<slug>.ts.
 */
export * from "./catalogTypes";
import type { ServiceCategory, ServiceSku } from "./catalogTypes";
import { doorRepairAndInstallation } from "./categories/door-repair-and-installation";
import { wardrobeAndCupboardRepair } from "./categories/wardrobe-and-cupboard-repair";
import { decorMirrorInstallation } from "./categories/decor-mirror-installation";
import { shelfAndCabinetInstallation } from "./categories/shelf-and-cabinet-installation";
import { windowAndCurtainFitting } from "./categories/window-and-curtain-fitting";
import { bathroomFittings } from "./categories/bathroom-fittings";
import { balconyFittings } from "./categories/balcony-fittings";
import { modularKitchenCabinets } from "./categories/modular-kitchen-cabinets";
import { furnitureAssemblyAndRepair } from "./categories/furniture-assembly-and-repair";
import { furnitureAssembly } from "./categories/furniture-assembly";
import { generalWoodworkAndDrilling } from "./categories/general-woodwork-and-drilling";
import { woodPolishingAndRefurbishing } from "./categories/wood-polishing-and-refurbishing";

export const CARPENTER_SERVICES_MASTER: ServiceCategory[] = [
  doorRepairAndInstallation,
  wardrobeAndCupboardRepair,
  decorMirrorInstallation,
  shelfAndCabinetInstallation,
  windowAndCurtainFitting,
  bathroomFittings,
  balconyFittings,
  modularKitchenCabinets,
  furnitureAssemblyAndRepair,
  furnitureAssembly,
  generalWoodworkAndDrilling,
  woodPolishingAndRefurbishing,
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

