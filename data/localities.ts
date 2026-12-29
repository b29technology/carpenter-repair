/**
 * Colonies (mohallas) and big gated communities inside each area page.
 * One page each at /hyderabad/{area}/{slug}. Names, builders and facts were checked
 * against property listings and builder sites (Dec 2026). Never add a place here
 * without a source: a wrong society name hurts more than a missing one.
 */
import { LOCALITY_DATA } from "@/data/localityData";
import { getAreaBySlug, type AreaData } from "@/data/areas";

export type LocalityKind = "colony" | "society";
export type HomeType = "high-rise flats" | "villas" | "independent houses" | "mixed" | "flats and villas";

export interface Locality {
  slug: string;
  /** Parent area slug in data/areas.ts. */
  area: string;
  name: string;
  kind: LocalityKind;
  builder?: string | null;
  homeType: HomeType;
  pincode?: string | null;
  landmarks: string[];
  /** One or two plain factual sentences from the source. */
  fact: string;
}

export const LOCALITIES: Locality[] = LOCALITY_DATA.filter((l) => Boolean(getAreaBySlug(l.area)));

export function getLocality(area: string, slug: string): Locality | undefined {
  return LOCALITIES.find((l) => l.area === area && l.slug === slug);
}

export function getLocalitiesByArea(area: string): Locality[] {
  return LOCALITIES.filter((l) => l.area === area);
}

export function localityPath(l: Pick<Locality, "area" | "slug">): string {
  return `/hyderabad/${l.area}/${l.slug}`;
}

/** Most-booked jobs by home type: [categorySlug, skuId, label]. Prices come from the catalog. */
export const JOBS_BY_HOME: Record<"flats" | "villas" | "houses", [string, string, string][]> = {
  flats: [
    ["modular-kitchen-cabinets", "tandem-box-repair", "Soft-close kitchen drawer repair"],
    ["wardrobe-and-cupboard-repair", "soft-close-hydraulic-hinge", "Soft-close hinge replacement"],
    ["wardrobe-and-cupboard-repair", "sliding-wardrobe-door-overhaul", "Sliding wardrobe overhaul"],
    ["door-repair-and-installation", "door-lock-replace-install", "Door & digital lock fitting"],
    ["general-woodwork-and-drilling", "tv-wall-mount-installation", "TV wall mounting"],
    ["window-and-curtain-fitting", "curtain-rod-blinds", "Curtain rod & blinds fitting"],
  ],
  villas: [
    ["wood-polishing-and-refurbishing", "teak-main-door-pu-polish", "Teak main door PU polish"],
    ["door-repair-and-installation", "door-lock-replace-install", "Main door & digital lock fitting"],
    ["modular-kitchen-cabinets", "tandem-box-repair", "Soft-close kitchen drawer repair"],
    ["wardrobe-and-cupboard-repair", "sliding-wardrobe-door-overhaul", "Sliding wardrobe overhaul"],
    ["door-repair-and-installation", "hydraulic-door-closer", "Door closer fitting"],
    ["general-woodwork-and-drilling", "pooja-mandir-mounting", "Pooja mandir mounting"],
  ],
  houses: [
    ["door-repair-and-installation", "swollen-door-planing", "Swollen door planing"],
    ["door-repair-and-installation", "door-locks-latches-repair", "Door lock & latch repair"],
    ["window-and-curtain-fitting", "window-hinge-misalignment-repair", "Wooden window hinge repair"],
    ["wardrobe-and-cupboard-repair", "cupboard-repair-installation", "Cupboard door repair"],
    ["furniture-assembly-and-repair", "combo-furniture-repair", "Bed, sofa & chair repair"],
    ["wood-polishing-and-refurbishing", "french-spirit-polish", "Furniture polishing"],
  ],
};

export function homeGroup(t: HomeType): keyof typeof JOBS_BY_HOME {
  if (t === "villas") return "villas";
  if (t === "independent houses" || t === "mixed") return "houses";
  return "flats";
}

/** What the homes need, by type. Plain, specific to the building type. */
export function homesParagraph(l: Locality, area: AreaData): string {
  switch (l.homeType) {
    case "high-rise flats":
      return `Homes in ${l.name} are apartments, so most calls are for fitted interiors: kitchen drawers that stop closing softly, wardrobe hinges that sag, sliding shutters that jump the track, and new digital locks, TV mounts and curtain rods when a family moves in. Our carpenter brings matching Hettich and Ebco type hinges and runners, and quotes any part before fitting it.`;
    case "villas":
      return `${l.name} has villas, where the jobs are bigger and the wood is heavier: solid teak main doors that need polish or a new lock, door closers, wardrobes across several bedrooms and pooja units. For polish and large jobs the carpenter checks the work first and gives a fixed price before starting.`;
    case "flats and villas":
      return `${l.name} has both apartments and villas. In the flats the work is mostly modular hardware (drawers, hinges, sliding wardrobes, locks); in the villas it is heavier doors, main door polish and multi-room wardrobe work. Tell us the block or villa number when you book so the right tools come with the carpenter.`;
    case "independent houses":
      return `${l.name} is mostly independent houses and older buildings, so the work is on solid wood: doors that swell and stick in the monsoon, worn latches and tower bolts, wooden window hinges, old cupboards and furniture that needs a joint fixed or a fresh polish.`;
    default:
      return `${l.name} has a mix of independent houses and apartment blocks. In the older homes we fix swollen doors, latches, wooden windows and furniture; in the apartments it is modular kitchen drawers, wardrobe hinges, locks and wall mounting. Same fixed ${area.name} rates for both.`;
  }
}

export function localityFaqs(l: Locality, area: AreaData, time: string): { question: string; answer: string }[] {
  const where = l.kind === "society" ? `${l.name} in ${area.name}` : `${l.name}, ${area.name}`;
  const faqs = [
    {
      question: `Do you send carpenters to ${l.name}?`,
      answer: `Yes. ${where} is covered by our ${area.name} team, and a carpenter usually reaches in about ${time}, between 8 AM and 9:30 PM, every day including Sundays. Call or book online with your address${l.kind === "society" ? ", tower and flat number" : ""}.`,
    },
    {
      question: `How much does a carpenter cost in ${l.name}?`,
      answer: `The same as the rest of Hyderabad: small repairs start at ₹49 to ₹99 per item on our published rate card. The ₹149 visiting charge applies to jobs under ₹500; for jobs of ₹500 or more it is adjusted in the bill. Parts are quoted before fitting.`,
    },
  ];
  if (l.kind === "society") {
    faqs.push({
      question: `Can your carpenter get entry at ${l.name}?`,
      answer: `Yes. The carpenter carries a government ID. Share your tower and flat number when you book; you can pre-approve the visit on your society's visitor app or tell the security desk, and the carpenter will call you from the gate.`,
    });
  } else {
    faqs.push({
      question: `Do you repair old wooden doors and windows in ${l.name}?`,
      answer: `Yes. Swollen or sticking doors are planed and re-hung, loose hinges and latches are replaced, and wooden window shutters are realigned. If a door needs polish or a new frame, the carpenter checks it first and gives a fixed price.`,
    });
  }
  faqs.push({
    question: `Is there a guarantee on work done in ${l.name}?`,
    answer: `Yes. Every repair has a 30-day service guarantee. If the same problem comes back within 30 days, call us and we fix it again at no labour charge.`,
  });
  return faqs;
}
