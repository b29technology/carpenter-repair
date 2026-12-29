/**
 * Extra content for the West Hyderabad premium belt (IT corridor + Jubilee/Banjara Hills).
 * Rendered on top of the normal area page: a short direct answer (for snippets and AI answers),
 * a "premium homes" block with links to the jobs these homes ask for most, and 3 extra FAQs.
 * Prices are never typed here: they are read from the live catalog.
 */
import { HYDERABAD_AREAS, type AreaData } from "@/data/areas";

export interface PremiumAreaContent {
  /** 40–60 word direct answer shown under the H1 area. */
  answer: string;
  /** One or two sentences on the homes and the work they need. */
  homes: string;
  /** Interior pages worth linking from this area (slugs in /interiors). */
  interiors: string[];
  faqs: { question: string; answer: string }[];
}

/** Catalog SKUs that premium flats and villas book most: [categorySlug, skuId, short label]. */
export const PREMIUM_SKU_LINKS: [string, string, string][] = [
  ["modular-kitchen-cabinets", "tandem-box-repair", "Blum / Hettich tandem drawer repair"],
  ["wardrobe-and-cupboard-repair", "soft-close-hydraulic-hinge", "Soft-close hinge replacement"],
  ["wardrobe-and-cupboard-repair", "sliding-wardrobe-door-overhaul", "Sliding wardrobe overhaul"],
  ["door-repair-and-installation", "door-lock-replace-install", "Door & digital lock fitting"],
  ["wood-polishing-and-refurbishing", "teak-main-door-pu-polish", "Teak main door PU polish"],
  ["general-woodwork-and-drilling", "tv-wall-mount-installation", "TV wall mounting"],
];

export const PREMIUM_AREAS: Record<string, PremiumAreaContent> = {
  gachibowli: {
    answer:
      "Need a carpenter in Gachibowli? We send a verified carpenter to gated towers like Aparna Sarovar, Prestige High Fields and Jayabheri Silicon County in about {time}, 7 days a week. Small fixes start at ₹99, Blum and Hettich parts are quoted before work starts, and every repair has a 30-day guarantee.",
    homes:
      "Most Gachibowli flats came with a full modular interior, so the work is usually hardware: soft-close drawers that slam, lift-up flaps that drop, sliding wardrobes off their track and digital locks on heavy doors.",
    interiors: ["modular-kitchen-design", "wardrobe-design", "3bhk-interior-design"],
    faqs: [
      {
        question: "Can you come after office hours in Gachibowli?",
        answer:
          "Yes. We take bookings from 8:00 AM to 9:30 PM every day, so many Gachibowli customers book an evening or weekend slot. Tell us the society and tower when you call, and the carpenter will get MyGate or gate approval sorted before reaching you.",
      },
      {
        question: "Do you fit digital door locks in Gachibowli flats?",
        answer:
          "Yes. We fit digital and smart locks you have bought online or from a store on wooden and flush main doors. The carpenter checks the door thickness, cuts the mortise cleanly and tests the lock with you before leaving.",
      },
      {
        question: "Can you redo a modular kitchen or wardrobe in Gachibowli?",
        answer:
          "Yes. For new modular kitchens, wardrobes or a full flat, our interiors team visits, measures and gives a free quote. Small repairs are still handled by the regular repair team at fixed prices.",
      },
    ],
  },
  "hitec-city": {
    answer:
      "Looking for a carpenter in HITEC City? Our team reaches flats near Mindspace, Shilparamam and Knowledge City in about {time}, from 8 AM to 9:30 PM every day. Small repairs start at ₹99, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work carries a 30-day guarantee.",
    homes:
      "HITEC City homes are mostly high-rise flats close to the offices, plus a lot of rented and furnished apartments. Typical jobs are wardrobe and drawer hardware, TV mounting, curtain rods and quick move-in or move-out repairs.",
    interiors: ["2bhk-interior-design", "tv-unit-design", "wardrobe-design"],
    faqs: [
      {
        question: "Can a carpenter come during lunch or after work in HITEC City?",
        answer:
          "Yes. Pick any slot between 8:00 AM and 9:30 PM. Many HITEC City customers book an early morning or late evening visit so the carpenter finishes while they are home, and short jobs like a hinge or drawer channel take 15 to 30 minutes.",
      },
      {
        question: "Do you handle move-out repairs for rented flats in HITEC City?",
        answer:
          "Yes. Before handover we fix loose shelves, broken drawer handles, stripped hinge screws, wall holes from TV mounts and doors that do not latch. Book one visit and list every job so the carpenter brings the right parts.",
      },
      {
        question: "Can you mount a TV and fit a TV unit in HITEC City?",
        answer:
          "Yes. We mount TVs on concrete and brick walls with the bracket you have, hide cables where the wall allows it, and assemble or fix TV units. For a new custom TV unit, the interiors team gives a free quote.",
      },
    ],
  },
  kondapur: {
    answer:
      "Need a carpenter in Kondapur? We reach homes around the Botanical Garden, Kothaguda and Chirec School Road in about {time}, 7 days a week. Small jobs start at ₹99, you see the price before work starts, and repairs come with a 30-day guarantee.",
    homes:
      "Kondapur has large gated communities like My Home Mangala and Aparna Serene Park next to older independent houses. Flats need modular kitchen and wardrobe hardware work, while the houses ask for teak door repair, polishing and lock changes.",
    interiors: ["modular-kitchen-design", "wardrobe-design", "custom-furniture"],
    faqs: [
      {
        question: "Do you repair teak doors and polish furniture in Kondapur?",
        answer:
          "Yes. For older Kondapur houses we fix sagging teak doors, change mortise locks and redo the polish on main doors, mandirs and dining tables. Polishing is quoted after the carpenter sees the wood and the finish you want.",
      },
      {
        question: "Can I book a same-day carpenter in Kondapur?",
        answer:
          "Usually yes. Call or WhatsApp before evening and we try to send someone the same day, often within {time}. On busy weekends we may offer the next free slot instead, and we tell you the time upfront.",
      },
      {
        question: "Do you assemble furniture from IKEA or Pepperfry in Kondapur?",
        answer:
          "Yes. We assemble beds, wardrobes, dining sets, study tables and storage units from IKEA, Pepperfry, Amazon and other brands at your home, and take the packaging out of the room when we finish.",
      },
    ],
  },
  madhapur: {
    answer:
      "Want a carpenter in Madhapur? We cover Ayyappa Society, the Cyber Towers side and the lanes near Durgam Cheruvu, usually reaching you in {time}. Repairs start at ₹99, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and every job has a 30-day guarantee.",
    homes:
      "Madhapur mixes apartment blocks, independent houses in Ayyappa Society and many furnished rentals. Common jobs are door locks, wardrobe and drawer fixes, curtain rods and furniture assembly for people moving in.",
    interiors: ["2bhk-interior-design", "wardrobe-design", "home-renovation-woodwork"],
    faqs: [
      {
        question: "Do you work in Ayyappa Society, Madhapur?",
        answer:
          "Yes. Ayyappa Society is one of our regular areas. We handle independent houses, PGs and apartment blocks there, from lock changes and door repairs to wardrobe fixes and furniture assembly.",
      },
      {
        question: "Can you fix a door that will not lock in Madhapur?",
        answer:
          "Yes. Most doors that will not lock have a shifted strike plate, a worn latch or a dropped hinge. The carpenter realigns or replaces the part, and if the lock itself is gone, fits a new one you choose.",
      },
      {
        question: "Do you renovate old woodwork in Madhapur homes?",
        answer:
          "Yes. For older flats and houses we refresh wardrobes, kitchen shutters and doors with new hardware, laminate or polish. Bigger renovation work is planned by the interiors team with a free quote.",
      },
    ],
  },
  "jubilee-hills": {
    answer:
      "Looking for a carpenter in Jubilee Hills? We send experienced carpenters to villas and bungalows around Road No. 36, Film Nagar and KBR Park, usually in {time}. Solid teak doors, polishing and custom woodwork are quoted after a visit, small repairs start at ₹99, and repairs carry a 30-day guarantee.",
    homes:
      "Jubilee Hills homes are mostly independent villas with solid teak doors, large wardrobes, wood panelling and imported hardware. They need careful repair and polishing that keeps the original wood rather than replacing it.",
    interiors: ["villa-interior-design", "wall-panelling-design", "custom-furniture"],
    faqs: [
      {
        question: "Can you restore old teak doors in Jubilee Hills villas?",
        answer:
          "Yes. We re-hang sagging teak doors, fill cracks and dents, replace worn locks and hinges, and redo the polish so the grain shows again. We keep the original wood wherever it is sound instead of replacing the door.",
      },
      {
        question: "Do you do wood panelling and custom furniture in Jubilee Hills?",
        answer:
          "Yes. Our interiors team designs and builds wall panelling, TV walls, wardrobes and custom furniture for villas. They visit, measure and give a free quote. Prices depend on wood, finish and size.",
      },
      {
        question: "Will the carpenter work with my housekeeping staff or manager?",
        answer:
          "Yes. Many Jubilee Hills customers are not home during the day. Share the job list and a contact on site, and we send photos and the final bill on WhatsApp before you pay.",
      },
    ],
  },
  "banjara-hills": {
    answer:
      "Need a carpenter in Banjara Hills? We reach homes around Road No. 10, Road No. 12 and KBR Park Road, usually in {time}, every day of the week. Small repairs start at ₹99, polishing and custom work are quoted after a visit, and repairs have a 30-day guarantee.",
    homes:
      "Banjara Hills has bungalows and older premium apartments with solid wood doors, built-in wardrobes and antique or heirloom furniture. Most jobs here are careful repairs, hardware upgrades and polishing.",
    interiors: ["villa-interior-design", "wall-panelling-design", "home-renovation-woodwork"],
    faqs: [
      {
        question: "Do you polish antique and heirloom furniture in Banjara Hills?",
        answer:
          "Yes. For older furniture we usually suggest a French polish or a melamine finish that suits the wood, after filling scratches and loose joints. The carpenter sees the piece first and quotes before starting.",
      },
      {
        question: "Can you upgrade old wardrobes with soft-close hardware?",
        answer:
          "Yes. We swap old hinges and channels for soft-close hinges, telescopic channels and new handles, so built-in wardrobes and kitchen units close quietly without replacing the carcass.",
      },
      {
        question: "Do you take renovation work in Banjara Hills apartments?",
        answer:
          "Yes. For a kitchen, wardrobe or full-flat woodwork renovation, our interiors team visits and gives a free quote. Small repairs are still done by the regular repair team at fixed prices.",
      },
    ],
  },
  "financial-district": {
    answer:
      "Looking for a carpenter in the Financial District? We cover Nanakramguda and the high-rise communities off the ORR, reaching most towers in about {time}. Small jobs start at ₹99, branded parts are quoted before work starts, and every repair has a 30-day guarantee.",
    homes:
      "Financial District homes are new luxury high-rises with full modular kitchens, tall wardrobes and glass sliding balcony doors. Typical jobs are hardware adjustment, digital lock fitting and handover snag fixes.",
    interiors: ["3bhk-interior-design", "modular-kitchen-design", "wardrobe-design"],
    faqs: [
      {
        question: "Do you fix handover snags in new Financial District flats?",
        answer:
          "Yes. In new flats we fix doors that rub or do not latch, misaligned wardrobe shutters, loose handles, drawers that do not close and gaps in kitchen units. List all the snags and one carpenter visit covers them.",
      },
      {
        question: "Can you service glass sliding balcony doors?",
        answer:
          "Yes. We clean the track, replace worn rollers and brush seals and realign the panel so the door slides smoothly and stops rattling in high-rise wind.",
      },
      {
        question: "Do you design interiors for new flats in the Financial District?",
        answer:
          "Yes. Our interiors team plans modular kitchens, wardrobes, TV units and full-flat woodwork for new homes, with a free site visit and quote. We take small jobs too.",
      },
    ],
  },
  narsingi: {
    answer:
      "Need a carpenter in Narsingi? We cover the gated communities near the ORR junction, Kokapet and Neknampur Lake, usually reaching you in {time}. Small fixes start at ₹99, you see the price before work starts, and repairs come with a 30-day guarantee.",
    homes:
      "Narsingi is a fast-growing belt of new high-rise towers and villa communities. Most calls are new-home jobs: curtain rods, TV mounting, wardrobe adjustment and digital locks, plus snags after handover.",
    interiors: ["3bhk-interior-design", "villa-interior-design", "modular-kitchen-design"],
    faqs: [
      {
        question: "Do you install curtain rods and blinds in new Narsingi flats?",
        answer:
          "Yes. We drill and fit curtain rods, blinds and tracks on concrete walls and ceilings, level them and clean up the dust. Book all the windows in one visit so the carpenter brings enough brackets and anchors.",
      },
      {
        question: "How far do you go beyond Narsingi?",
        answer:
          "The same team covers Kokapet, Puppalaguda, Manikonda, Khajaguda and the Financial District, so most homes in the ORR belt are within our usual travel time.",
      },
      {
        question: "Can you do full woodwork for a new Narsingi villa?",
        answer:
          "Yes. Our interiors team plans wardrobes, kitchens, TV units and panelling for villas, with a free visit and quote. Prices are shared only after measuring.",
      },
    ],
  },
  manikonda: {
    answer:
      "Looking for a carpenter in Manikonda? We reach Lanco Hills, Puppalaguda and Alkapur Township in about {time}, 7 days a week. Small repairs start at ₹99, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and every repair carries a 30-day guarantee.",
    homes:
      "Manikonda mixes large towers like Lanco Hills with independent houses and many rentals. Common jobs are door and lock repair, wardrobe and drawer hardware, furniture assembly and move-out fixes.",
    interiors: ["2bhk-interior-design", "wardrobe-design", "modular-kitchen-design"],
    faqs: [
      {
        question: "Do you work inside Lanco Hills, Manikonda?",
        answer:
          "Yes. We regularly work in the Lanco Hills towers and the communities on Puppalaguda Road. Share your tower and flat number, and the carpenter will get gate approval before arriving.",
      },
      {
        question: "Can you repair a hydraulic bed in Manikonda?",
        answer:
          "Yes. If the bed will not stay up or drops too fast, the gas springs are usually worn. We replace them with the right strength for your mattress and check the hinges and base.",
      },
      {
        question: "Do you fix doors swollen in the rains in Manikonda?",
        answer:
          "Yes. We plane the edge that scrapes, seal the bare wood so it does not soak up water again and adjust the hinges so the door shuts freely.",
      },
    ],
  },
  nallagandla: {
    answer:
      "Need a carpenter in Nallagandla? We cover the Aparna Sarovar towers, the HUDA layout and the Tellapur link road, usually reaching you in {time}. Small repairs start at ₹99, you see the price first, and every repair has a 30-day guarantee.",
    homes:
      "Nallagandla is mostly large gated towers with modular kitchens and sliding wardrobes, plus some independent houses. The usual jobs are kitchen hardware, wardrobe tracks, digital locks and TV mounting.",
    interiors: ["3bhk-interior-design", "modular-kitchen-design", "tv-unit-design"],
    faqs: [
      {
        question: "Do you service Aparna Sarovar towers in Nallagandla?",
        answer:
          "Yes. We work in Aparna Sarovar, Sarovar Zenith and CyberLife regularly. Tell us the tower and flat number when booking and the carpenter will handle gate approval.",
      },
      {
        question: "Can you fix a sliding wardrobe that keeps jumping off its track?",
        answer:
          "Yes. We replace the worn rollers with ball-bearing wheels, level the bottom track and reset the top guides so the shutter stays on the track.",
      },
      {
        question: "Do you also cover Tellapur and Gopanpally from Nallagandla?",
        answer:
          "Yes. The same team covers Tellapur, Gopanpally, Gachibowli and the University of Hyderabad side.",
      },
    ],
  },
  kokapet: {
    answer:
      "Looking for a carpenter in Kokapet? We cover the new high-rises and villa communities around Neopolis, the Kokapet ORR exit and the road to Gandipet, usually reaching you in {time}. Small repairs start at ₹99, you see the price before work starts, and repairs carry a 30-day guarantee.",
    homes:
      "Kokapet is one of the newest premium pockets in West Hyderabad, with luxury towers and villa projects still being handed over. Most jobs here are new-home setup and handover snag fixes.",
    interiors: ["villa-interior-design", "3bhk-interior-design", "modular-kitchen-design"],
    faqs: [
      {
        question: "Can you set up a new Kokapet flat in one visit?",
        answer:
          "Yes, for most setup work. In one visit a carpenter can fit curtain rods, mount the TV, hang mirrors and wall shelves and fix any doors or shutters that rub. List every job when you book so we send enough time and parts.",
      },
      {
        question: "Do you plan full interiors for Kokapet villas and flats?",
        answer:
          "Yes. Our interiors team designs and builds kitchens, wardrobes, TV units and panelling. They visit, measure and give a free quote. Prices are shared only after the visit.",
      },
      {
        question: "Which nearby areas does the Kokapet team cover?",
        answer:
          "The same team covers Narsingi, Neknampur, Puppalaguda, Gandipet and the Financial District.",
      },
    ],
  },
};

export function getPremiumArea(slug: string): PremiumAreaContent | undefined {
  return PREMIUM_AREAS[slug];
}

/** Order used for "Top localities" in the footer and the areas menu: premium belt first. */
const FEATURED_ORDER = [
  "gachibowli",
  "hitec-city",
  "kondapur",
  "madhapur",
  "jubilee-hills",
  "banjara-hills",
  "financial-district",
  "kokapet",
  "narsingi",
  "manikonda",
  "nallagandla",
];

export function featuredAreas(limit: number): AreaData[] {
  const bySlug = new Map(HYDERABAD_AREAS.map((a) => [a.slug, a]));
  const first = FEATURED_ORDER.map((s) => bySlug.get(s)).filter((a): a is AreaData => Boolean(a));
  const rest = HYDERABAD_AREAS.filter((a) => !FEATURED_ORDER.includes(a.slug));
  return [...first, ...rest].slice(0, limit);
}

/** "25 - 35 mins" -> replaces {time} with "25 to 35 minutes". */
export function fillTime(text: string, responseTime: string): string {
  const t = responseTime.replace(/\s*-\s*/, " to ").replace(/mins?$/, "minutes");
  return text.replace("{time}", t);
}
