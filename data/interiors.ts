/**
 * Interior & Wooden Work section — /interiors and /interiors/<slug>.
 *
 * OWNER RULES (do not break when editing):
 *  - No prices anywhere (no rupee rates, per-square-foot rates, packages or "starting at").
 *    Every CTA is "Get Free Quote" / "Book free site visit".
 *  - No unconfirmed claims: no own factory/workshop, no 3D design, no interior warranty years,
 *    no project counts, no designer names. Confirmed: 20+ years carpentry, 15,000+ customers
 *    (whole business), doorstep service across Hyderabad, Mon–Sun 8 AM–9:30 PM.
 *  - Images are AI-generated: always label galleries "Design ideas (illustrative)", never "our projects".
 */
import type { InteriorSlug } from "@/lib/booking-validation";

export interface InteriorFaq {
  question: string;
  answer: string;
}

export interface InteriorMaterial {
  name: string;
  use: string;
}

export interface InteriorStep {
  title: string;
  desc: string;
}

export interface InteriorLink {
  label: string;
  href: string;
}

export interface InteriorService {
  slug: InteriorSlug;
  title: string;
  shortTitle: string;
  /** One-line description for cards (hub, related, nav). */
  cardDescription: string;
  /** ≤ 60 chars, keyword first. */
  metaTitle: string;
  /** 140–158 chars, CTA, no price. */
  metaDescription: string;
  h1: string;
  /** 150–250 words, answer-first, Hyderabad context. Paragraphs separated by blank lines. */
  intro: string;
  whatWeBuild: string[];
  materials: InteriorMaterial[];
  process: InteriorStep[];
  /** Typical duration as a range — never a guarantee. */
  timeline: string;
  faqs: InteriorFaq[];
  keywords: string[];
  relatedSlugs: InteriorSlug[];
  /** Existing repair category / SKU pages. */
  relatedRepairLinks: InteriorLink[];
  heroImage: string;
  /** Second "design idea" image (one of the hub idea-N images). */
  ideaImage: string;
  imageAlt: string;
}

/* -------------------------------------------------------------------------- */
/* Shared building blocks                                                       */
/* -------------------------------------------------------------------------- */

/** Same six steps for every interior job. */
export const INTERIOR_PROCESS: InteriorStep[] = [
  {
    title: "Free site visit & measurement",
    desc: "A senior carpenter visits your home, measures every wall and opening, and checks for damp walls, plumbing and electrical points before anything is planned.",
  },
  {
    title: "Design & material selection",
    desc: "We sketch the layout and unit sizes with you, then you pick ply grade, finish, colours and hardware from samples.",
  },
  {
    title: "Quote approval",
    desc: "You get a written, itemised quote listing each unit, its material and hardware. Work starts only after you approve it.",
  },
  {
    title: "Production",
    desc: "Carcasses and shutters are cut, edge-banded and pre-assembled to the approved measurements, so less dust and noise reaches your home.",
  },
  {
    title: "Installation",
    desc: "Our carpenters install everything on site, level and align shutters, fit hardware and seal exposed edges in wet areas.",
  },
  {
    title: "Handover",
    desc: "We walk through every unit with you, fine-tune hinges and channels, clean up the site and hand over.",
  },
];

const M = {
  bwp: { name: "BWP plywood (boiling water proof)", use: "For sink bases, bathroom vanities and any unit on a wet or exterior wall." },
  bwr: { name: "BWR plywood (boiling water resistant)", use: "A sound default for kitchens and wardrobes that face Hyderabad's monsoon humidity." },
  mr: { name: "MR plywood (moisture resistant)", use: "For dry areas only — lofts, study units, TV backs and inner shelves." },
  hdhmr: { name: "HDHMR / HDF board", use: "Dense, smooth board for routed shutters, grooved panels and jali-cut screens." },
  laminate: { name: "Laminates (matte, suede, gloss, textured)", use: "Hard-wearing, easy to clean and available in wood, stone and solid colours." },
  acrylic: { name: "Acrylic shutters", use: "High-gloss, mirror-like fronts that suit modern kitchens and wardrobes." },
  pu: { name: "PU paint finish", use: "Seamless matte or gloss lacquer in almost any colour, with smooth edges." },
  veneer: { name: "Natural wood veneer", use: "Real teak, walnut or oak grain, polished with PU or melamine." },
  solidwood: { name: "Solid wood (teak, sal or rubberwood)", use: "For frames, legs, beadings, mandirs and pieces that should last generations." },
  glass: { name: "Glass & aluminium profile shutters", use: "Fluted, tinted or frosted glass in slim profiles for display units and wardrobes." },
  wpc: { name: "WPC board", use: "Fully waterproof board for under-sink units, utility areas and balconies." },
  fluted: { name: "Fluted & louvered panels", use: "Vertical grooves in laminate, veneer or PU for feature walls and TV backs." },
  upholstery: { name: "Upholstered panels", use: "Fabric or leatherette cushioned panels for headboards and bed backs." },
  hardware: {
    name: "Hardware",
    use: "Soft-close hinges, tandem drawers, lift-up systems and channels from brands we commonly fit, such as Hettich, Hafele, Ebco and Blum.",
  },
} satisfies Record<string, InteriorMaterial>;

const R = {
  kitchen: { label: "Modular kitchen repair", href: "/services/modular-kitchen-cabinets" },
  tandem: { label: "Tandem box & drawer repair", href: "/services/modular-kitchen-cabinets/tandem-box-repair" },
  liftFlap: { label: "Hydraulic lift-up flap repair", href: "/services/modular-kitchen-cabinets/hydraulic-lift-flap" },
  sink: { label: "Sink cabinet restoration", href: "/services/modular-kitchen-cabinets/sink-cabinet-restoration" },
  wardrobe: { label: "Wardrobe & cupboard repair", href: "/services/wardrobe-and-cupboard-repair" },
  slidingWardrobe: { label: "Sliding wardrobe door overhaul", href: "/services/wardrobe-and-cupboard-repair/sliding-wardrobe-door-overhaul" },
  softClose: { label: "Soft-close hinge replacement", href: "/services/wardrobe-and-cupboard-repair/soft-close-hydraulic-hinge" },
  assembly: { label: "Furniture assembly", href: "/services/furniture-assembly" },
  slidingWardrobeAssembly: { label: "Sliding wardrobe assembly", href: "/services/furniture-assembly/sliding-door-wardrobe-assembly" },
  shelves: { label: "Shelf & cabinet installation", href: "/services/shelf-and-cabinet-installation" },
  door: { label: "Wooden door repair", href: "/services/door-repair-and-installation" },
  newDoor: { label: "New door installation", href: "/services/door-repair-and-installation/new-door-installation" },
  polishing: { label: "Wood polishing", href: "/services/wood-polishing-and-refurbishing" },
  teakDoorPolish: { label: "Teak main door PU polish", href: "/services/wood-polishing-and-refurbishing/teak-main-door-pu-polish" },
  curtains: { label: "Curtain & window fitting", href: "/services/window-and-curtain-fitting" },
  tvUnitMount: { label: "TV unit wall mounting", href: "/services/shelf-and-cabinet-installation/tv-unit-mounting" },
  tvWallMount: { label: "TV wall mount installation", href: "/services/general-woodwork-and-drilling/tv-wall-mount-installation" },
  tvUnitAssembly: { label: "TV unit assembly", href: "/services/furniture-assembly/tv-unit-assembly" },
  hydraulicBed: { label: "Hydraulic bed gas spring repair", href: "/services/furniture-assembly-and-repair/hydraulic-bed-gas-spring" },
  bedPly: { label: "Bed plywood reinforcement", href: "/services/furniture-assembly-and-repair/bed-plywood-reinforcement" },
  floatingShelf: { label: "Floating wall shelf", href: "/services/shelf-and-cabinet-installation/floating-wall-shelf" },
  sofaRepair: { label: "Sofa frame repair", href: "/services/furniture-assembly-and-repair/sofa-frame-repair" },
  curtainRod: { label: "Curtain rod & blinds fitting", href: "/services/window-and-curtain-fitting/curtain-rod-blinds" },
  mandirMount: { label: "Pooja mandir wall mounting", href: "/services/general-woodwork-and-drilling/pooja-mandir-mounting" },
  mandirPolish: { label: "Teak mandir PU polish", href: "/services/wood-polishing-and-refurbishing/teak-mandir-pu-polish" },
  mandirAssembly: { label: "Mandir assembly", href: "/services/furniture-assembly/mandir-assembly" },
  studyTable: { label: "Study table assembly", href: "/services/furniture-assembly/study-table-assembly" },
  bunkBed: { label: "Bunk bed assembly", href: "/services/furniture-assembly/bunk-bed-assembly" },
  shelfInstall: { label: "Shelf installation", href: "/services/shelf-and-cabinet-installation/shelf-installation" },
  drilling: { label: "Precision wall drilling", href: "/services/general-woodwork-and-drilling/precision-wall-drilling" },
  decor: { label: "Décor & mirror installation", href: "/services/decor-mirror-installation" },
  scratchFill: { label: "Wood scratch & dent filling", href: "/services/wood-polishing-and-refurbishing/wood-scratch-dent-fill" },
  furnitureRepair: { label: "Furniture & bed repair", href: "/services/furniture-assembly-and-repair" },
  diningTop: { label: "Dining table top refurbishment", href: "/services/wood-polishing-and-refurbishing/dining-table-top-refurbishment" },
  officeChair: { label: "Office chair assembly", href: "/services/furniture-assembly/office-chair-assembly" },
  wallCabinet: { label: "Wall cabinet installation", href: "/services/shelf-and-cabinet-installation/wall-cabinet-assembly-installation" },
} satisfies Record<string, InteriorLink>;

const hero = (slug: InteriorSlug) => `/images/interiors/${slug}.webp`;
const idea = (n: number) => `/images/interiors/idea-${n}.webp`;

/* -------------------------------------------------------------------------- */
/* The 15 interior pages                                                        */
/* -------------------------------------------------------------------------- */

export const INTERIOR_SERVICES: InteriorService[] = [
  {
    slug: "1bhk-interior-design",
    title: "1BHK Interior Design in Hyderabad",
    shortTitle: "1BHK Interiors",
    cardDescription: "Kitchen, wardrobe, TV unit and smart storage that make a compact flat feel larger.",
    metaTitle: "1BHK Interior Design in Hyderabad | Free Site Visit",
    metaDescription:
      "1BHK interior design in Hyderabad: modular kitchen, wardrobe, TV unit and space-saving storage built by experienced carpenters. Book a free site visit today.",
    h1: "1BHK Interior Design in Hyderabad",
    intro: `A 1BHK interior covers the essentials that turn a bare flat into a home: a modular kitchen, a bedroom wardrobe with loft, a TV unit, a shoe rack at the entrance and a few storage units planned around your actual furniture. Once you approve the design and quote, most 1BHK jobs take about 3 to 5 weeks, depending on how many units you choose and the finish.

Small homes reward careful planning more than big budgets. We use sliding or bi-fold shutters where swing doors would block a passage, take wardrobes and kitchen units up to the ceiling for suitcase and bulk storage, and add a corner or pull-out unit so a narrow kitchen still holds a family's utensils. Many 1BHKs in Hyderabad are new-possession flats in Miyapur, Kondapur, Gachibowli or the Tellapur–Kollur belt, bought to live in or to rent out; for rentals we suggest laminate finishes that handle tenant turnover well.

Monsoon humidity matters even in a small flat. We use BWR or BWP plywood for the kitchen and for any unit on a wet or exterior wall, and keep MR ply for dry areas only. You get a free site visit and measurement, an itemised quote, and carpenters with 20+ years of trade experience doing the work.`,
    whatWeBuild: [
      "L-shaped or parallel modular kitchen with tall unit",
      "Bedroom wardrobe with loft (hinged or sliding)",
      "Compact TV unit with closed storage",
      "Shoe rack and entrance console",
      "Queen bed with hydraulic or drawer storage",
      "Study or work-from-home desk with shelves",
      "Crockery or utility unit in the dining nook",
    ],
    materials: [M.bwr, M.bwp, M.mr, M.laminate, M.acrylic, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 3 to 5 weeks from quote approval to handover for a full 1BHK, and 1 to 2 weeks if you only need a kitchen or wardrobe. Society work-hour rules, material choices and site readiness can change this, so we confirm a schedule in your quote.",
    faqs: [
      {
        question: "What is included in a 1BHK interior package?",
        answer:
          "A typical 1BHK interior includes a modular kitchen, one wardrobe with loft, a TV unit, a shoe rack and a bed with storage. You can add or drop any unit. We don't sell fixed packages; after the free site visit you get an itemised quote for exactly the units you choose.",
      },
      {
        question: "How long does 1BHK interior work take?",
        answer:
          "Most full 1BHK interiors take about 3 to 5 weeks after you approve the design and quote. A kitchen-only or wardrobe-only job is usually 1 to 2 weeks. Gated-society work hours, the finish you pick and whether the flat is ready for work can shift the schedule.",
      },
      {
        question: "How can I make a small 1BHK feel bigger?",
        answer:
          "Use floor-to-ceiling storage instead of many loose pieces, sliding shutters where doors would block space, light laminates or acrylic that reflect light, and a bed with built-in storage. We plan every unit around your walkways and window light so the flat feels open, not cramped.",
      },
      {
        question: "Which finish is best for a rented 1BHK?",
        answer:
          "Laminate is usually the best choice for a rental. It resists scratches and stains, is easy to clean between tenants, and a damaged shutter can be replaced without redoing the whole unit. Pair it with BWR plywood in the kitchen so the base cabinets survive spills and monsoon damp.",
      },
      {
        question: "Do you charge for the site visit and measurement?",
        answer:
          "No. The site visit and measurement for interior work are free, with no obligation to go ahead. A carpenter measures your flat, discusses what you need and the materials you like, and we follow up with an itemised quote you can compare at your own pace.",
      },
    ],
    keywords: [
      "1bhk interior design hyderabad",
      "1bhk interiors",
      "small flat interior design",
      "1bhk modular kitchen and wardrobe",
      "compact home interiors hyderabad",
    ],
    relatedSlugs: ["2bhk-interior-design", "modular-kitchen-design", "wardrobe-design", "tv-unit-design"],
    relatedRepairLinks: [R.kitchen, R.wardrobe, R.assembly],
    heroImage: hero("1bhk-interior-design"),
    ideaImage: idea(1),
    imageAlt: "Compact 1BHK living area with TV unit and storage – design idea",
  },
  {
    slug: "2bhk-interior-design",
    title: "2BHK Interior Design in Hyderabad",
    shortTitle: "2BHK Interiors",
    cardDescription: "Complete woodwork for two bedrooms, living, kitchen and dining, planned together.",
    metaTitle: "2BHK Interior Design in Hyderabad | Free Site Visit",
    metaDescription:
      "2BHK interior design in Hyderabad: kitchen, two wardrobes, TV unit, beds and storage built to measure by experienced carpenters. Book a free site visit today.",
    h1: "2BHK Interior Design in Hyderabad",
    intro: `A 2BHK interior usually includes a modular kitchen, two bedroom wardrobes with lofts, a TV unit, a crockery or dining unit, a shoe rack and beds with storage, with optional extras like a study desk, pooja unit or wall panelling. For a full 2BHK, work typically takes about 5 to 8 weeks from quote approval to handover.

The 2BHK is the most common flat type in Hyderabad's newer gated communities, from Gachibowli and Kondapur to Kokapet, Narsingi and Tellapur. Most are handed over bare, with only doors and electrical points, so the woodwork has to be planned around switch boards, AC lines and window positions. We measure all of this on the free site visit, so a wardrobe never ends up covering a socket or a TV unit misses its concealed wiring.

Planning both bedrooms, the kitchen and the living room together keeps finishes consistent and lets us schedule the work in one run instead of several visits. We use BWR or BWP plywood wherever moisture is likely — the kitchen, walls shared with bathrooms and exterior walls that take monsoon rain — and MR ply only in dry zones. Our carpenters bring 20+ years of experience, and you get an itemised quote before any work starts.`,
    whatWeBuild: [
      "Modular kitchen with tall unit and loft",
      "Two bedroom wardrobes with lofts",
      "TV unit or full living-room feature wall",
      "Crockery unit and dining storage",
      "Beds with hydraulic or drawer storage",
      "Shoe rack and entrance console",
      "Study desk or work-from-home corner",
      "Wall-mounted pooja unit",
    ],
    materials: [M.bwr, M.bwp, M.mr, M.laminate, M.acrylic, M.veneer, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 5 to 8 weeks from quote approval to handover for a full 2BHK. Kitchen and wardrobes can be done first if you are moving in soon. Society rules, material lead times and site readiness can change the schedule, which we confirm in writing.",
    faqs: [
      {
        question: "What does a full 2BHK interior include?",
        answer:
          "A full 2BHK interior usually covers a modular kitchen, two wardrobes with lofts, a TV unit, a crockery unit, a shoe rack and storage beds. Study desks, pooja units and wall panelling are optional. After the free site visit you get an itemised quote listing each unit separately.",
      },
      {
        question: "How long does a 2BHK interior take in Hyderabad?",
        answer:
          "Most full 2BHK interiors take about 5 to 8 weeks from quote approval. If you need to move in early, we can finish the kitchen and wardrobes first. The final schedule depends on your society's work hours, the finishes you choose and whether painting or electrical work is still pending.",
      },
      {
        question: "How is the cost of 2BHK interiors decided?",
        answer:
          "The cost depends on how many units you need, their sizes, the ply grade, the finish (laminate, acrylic, PU or veneer) and the hardware brand. That's why we quote only after measuring your flat. Tell us your approximate budget and we'll suggest materials that fit it.",
      },
      {
        question: "Can you work in a newly handed-over gated community flat?",
        answer:
          "Yes. New-possession flats are the most common starting point for interiors. We follow the society's working hours, lift-use and debris rules, keep common areas clean, and coordinate with your electrician so switch boards, AC lines and lights line up with the woodwork from day one.",
      },
      {
        question: "Should I finish painting before or after the woodwork?",
        answer:
          "Do the putty, first coat of paint and all electrical points before woodwork, then the final coat after installation. That way the walls behind units are already finished, wiring is in the right place, and any marks from installation are hidden by the last coat.",
      },
      {
        question: "Which plywood should I use for a 2BHK?",
        answer:
          "Use BWP plywood under the kitchen sink and in bathroom vanities, BWR plywood for the rest of the kitchen and wardrobes on exterior or bathroom walls, and MR plywood only for dry units like lofts and study shelves. This balance handles Hyderabad's monsoon without overspending.",
      },
    ],
    keywords: [
      "2bhk interior design hyderabad",
      "2bhk interiors gachibowli",
      "2bhk flat interior",
      "full home interior hyderabad",
      "2bhk woodwork",
      "new flat interiors kondapur",
    ],
    relatedSlugs: ["3bhk-interior-design", "1bhk-interior-design", "modular-kitchen-design", "bedroom-interior-design"],
    relatedRepairLinks: [R.kitchen, R.wardrobe, R.shelves, R.assembly],
    heroImage: hero("2bhk-interior-design"),
    ideaImage: idea(2),
    imageAlt: "2BHK living and dining room with wooden storage – design idea",
  },
  {
    slug: "3bhk-interior-design",
    title: "3BHK Interior Design in Hyderabad",
    shortTitle: "3BHK Interiors",
    cardDescription: "Kitchen, three bedrooms, living, dining and pooja woodwork in one coordinated plan.",
    metaTitle: "3BHK Interior Design in Hyderabad | Free Site Visit",
    metaDescription:
      "3BHK interior design in Hyderabad: modular kitchen, wardrobes, TV wall, pooja unit and custom storage for every room. Book a free site visit and get a quote.",
    h1: "3BHK Interior Design in Hyderabad",
    intro: `A 3BHK interior covers a modular kitchen, three bedroom wardrobes, a TV or feature wall, crockery and dining storage, a pooja unit, beds and storage for the utility and entrance, often with a study or guest room set up as well. For a full 3BHK, plan on about 7 to 10 weeks from quote approval to handover.

Larger flats in Kokapet, Financial District, Narsingi, Gachibowli and Kondapur often come with bigger kitchens, a separate utility, a dress area and a balcony off the living room. That extra space is easy to waste, so we plan storage room by room: a walk-in or full-height wardrobe in the master bedroom, a kids' room that can grow with them, and a guest room that doubles as a study.

A home this size is best designed as one scheme. Matching shutter finishes, handle styles and wood tones across rooms makes the flat feel calm and complete. We use BWP plywood near water — sinks, utility and vanities — BWR for the kitchen and wardrobes on exterior walls that take monsoon damp, and MR ply in dry interiors. With 20+ years of carpentry behind us, we install, align and hand over every unit ourselves, after a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Modular kitchen with utility storage",
      "Master wardrobe or walk-in dress unit",
      "Wardrobes for kids' and guest rooms",
      "TV unit with living-room feature wall",
      "Crockery, bar or display unit",
      "Pooja unit or pooja room woodwork",
      "Storage beds, side tables and dressers",
      "Study unit and bookshelves",
      "Shoe rack, entrance console and foyer panel",
    ],
    materials: [M.bwp, M.bwr, M.mr, M.laminate, M.acrylic, M.pu, M.veneer, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 7 to 10 weeks from quote approval to handover for a full 3BHK, and less if you phase the work room by room. We share a written schedule with your quote; society rules and pending civil or electrical work can move it.",
    faqs: [
      {
        question: "What is included in a 3BHK interior?",
        answer:
          "A 3BHK interior usually includes a modular kitchen, three wardrobes, a TV unit or feature wall, a crockery unit, a pooja unit, storage beds and entrance storage. Study units, panelling and bar units are optional. We list every unit, its size, material and hardware in an itemised quote.",
      },
      {
        question: "How long does a full 3BHK interior take?",
        answer:
          "Plan on about 7 to 10 weeks from quote approval to handover. The kitchen and master wardrobe can be prioritised if you are moving in soon. Society work hours, finish choices like PU or veneer, and pending painting or electrical work can change the timeline.",
      },
      {
        question: "Can I do my 3BHK interiors in phases?",
        answer:
          "Yes. Many owners start with the kitchen and wardrobes, then add the TV wall, pooja unit and panelling later as budget allows. We keep the design, finish codes and hardware details on file so units made in a later phase match the first one closely.",
      },
      {
        question: "How do you keep the design consistent across rooms?",
        answer:
          "We agree on a palette of two or three shutter finishes, one handle style and one wood tone for the whole flat, then vary only the accents per room. That keeps a 3BHK calm and cohesive while each bedroom still feels personal.",
      },
      {
        question: "Do you need the flat empty for interior work?",
        answer:
          "An empty flat is fastest, but it isn't required. If you're already living there, we work room by room, cover floors and furniture, keep noisy work to agreed hours and clear the site daily, so the rest of the home stays usable throughout.",
      },
    ],
    keywords: [
      "3bhk interior design hyderabad",
      "3bhk interiors kokapet",
      "3bhk flat interior",
      "full home interiors hyderabad",
      "3bhk wardrobe and kitchen",
    ],
    relatedSlugs: ["villa-interior-design", "2bhk-interior-design", "living-room-interior-design", "pooja-room-design"],
    relatedRepairLinks: [R.door, R.wardrobe, R.kitchen],
    heroImage: hero("3bhk-interior-design"),
    ideaImage: idea(3),
    imageAlt: "Spacious 3BHK interior with wooden wardrobes and panelling – design idea",
  },
  {
    slug: "villa-interior-design",
    title: "Villa Interior Design in Hyderabad",
    shortTitle: "Villa Interiors",
    cardDescription: "Woodwork for independent houses and villas — kitchens, wardrobes, staircases and panelling.",
    metaTitle: "Villa Interior Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Villa interior design in Hyderabad: kitchens, walk-in wardrobes, panelling, pooja rooms and custom woodwork for independent homes. Book a free site visit now.",
    h1: "Villa Interior Design in Hyderabad",
    intro: `Villa interiors cover everything a multi-level independent home needs in wood: a main and a utility kitchen, walk-in or full-height wardrobes in every bedroom, a living-room feature wall, a pooja room, staircase and foyer panelling, a home office and storage for terraces and utility areas. Depending on size and finishes, a villa typically takes about 10 to 16 weeks from quote approval, often done floor by floor.

Villa communities around Kokapet, Tellapur, Shamshabad, Kompally and the Outer Ring Road give owners more space and more choices, and the woodwork should match the scale. Higher ceilings call for taller shutters with stronger hardware, double-height walls suit fluted or veneer panelling, and an independent house has more exterior walls and ground-floor rooms exposed to monsoon damp.

That's why we specify BWP plywood near water and on ground-floor and exterior walls, BWR elsewhere in the kitchen and wardrobes, and solid wood or veneer where you want a richer finish. With 20+ years of carpentry experience, we also repair and polish existing teak doors and frames so old and new woodwork match. Every villa starts with a free site visit and a room-by-room itemised quote.`,
    whatWeBuild: [
      "Main and utility modular kitchens",
      "Walk-in and full-height wardrobes",
      "Living and dining feature walls",
      "Pooja room with mandir and storage",
      "Staircase, foyer and double-height panelling",
      "Home office or library shelving",
      "Bar, crockery and display units",
      "Guest-room and kids' room furniture",
      "Utility, laundry and terrace storage",
    ],
    materials: [M.bwp, M.bwr, M.veneer, M.solidwood, M.pu, M.fluted, M.glass, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 10 to 16 weeks from quote approval to handover, depending on the number of floors, rooms and finishes. Villas are usually done floor by floor; we agree the order with you and confirm the schedule in writing.",
    faqs: [
      {
        question: "What woodwork does a villa interior include?",
        answer:
          "A villa interior usually includes main and utility kitchens, wardrobes or walk-ins for every bedroom, living-room feature walls, a pooja room, staircase or foyer panelling, a home office and utility storage. You choose the rooms; we quote each one separately after a free site visit.",
      },
      {
        question: "How long does villa interior work take?",
        answer:
          "Most villas take about 10 to 16 weeks from quote approval, working floor by floor. The number of rooms, finishes like veneer or PU, and any pending civil, electrical or painting work all affect the timeline. We share a written schedule with the quote.",
      },
      {
        question: "Which materials suit an independent house in Hyderabad?",
        answer:
          "Use BWP plywood on ground-floor and exterior walls and anywhere near water, BWR plywood for kitchens and wardrobes elsewhere, and veneer, PU or solid wood for feature pieces. Independent houses have more walls exposed to monsoon rain, so moisture resistance matters more than in a flat.",
      },
      {
        question: "Can you match new woodwork with my existing teak doors?",
        answer:
          "Yes. We can repair and re-polish existing teak doors and frames, then choose veneer and polish tones for the new units that sit well beside them. Our doorstep repair team already handles door repair and PU polishing across Hyderabad, so old and new woodwork can be finished together.",
      },
      {
        question: "Do you handle villas that are still under construction?",
        answer:
          "Yes, and it helps to bring us in early. Before plastering and electrical work are finished, we mark where wardrobes, kitchens and TV walls will go, so conduits, plumbing lines and switch boards land in the right places and nothing has to be broken later.",
      },
    ],
    keywords: [
      "villa interior design hyderabad",
      "independent house interiors",
      "villa woodwork kokapet",
      "luxury villa interiors",
      "duplex interior design hyderabad",
    ],
    relatedSlugs: ["3bhk-interior-design", "wall-panelling-design", "pooja-room-design", "modular-kitchen-design"],
    relatedRepairLinks: [R.door, R.teakDoorPolish, R.curtains],
    heroImage: hero("villa-interior-design"),
    ideaImage: idea(4),
    imageAlt: "Villa living room with double-height wooden panelling – design idea",
  },
  {
    slug: "modular-kitchen-design",
    title: "Modular Kitchen Design in Hyderabad",
    shortTitle: "Modular Kitchen",
    cardDescription: "L-shaped, parallel, U-shaped and island kitchens in BWR/BWP ply with branded hardware.",
    metaTitle: "Modular Kitchen Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Modular kitchens in Hyderabad: L-shaped, parallel and U-shaped kitchens in BWP ply with soft-close hardware, built by carpenters. Book a free site visit.",
    h1: "Modular Kitchen Design in Hyderabad",
    intro: `A modular kitchen is a set of base cabinets, wall cabinets and a tall unit built to your kitchen's exact measurements, with drawers, baskets, a corner solution and soft-close hardware fitted inside. We design L-shaped, parallel, U-shaped, straight and island layouts. Once the design and quote are approved, a typical kitchen takes about 2 to 4 weeks to build and install.

Kitchens are where cheap material fails first. In Hyderabad, sink bases swell from leaks, base cabinets absorb mopping water and monsoon humidity, and channels rust near the stove. After years of repairing exactly these problems, we build kitchens to avoid them: BWP plywood or WPC for the sink unit, BWR plywood for the rest of the carcass, edge-banding on every exposed edge, and legs or a sealed plinth to keep cabinets off a wet floor.

We plan around how Indian kitchens are used — heavy kadais and pressure cookers in deep drawers, a dedicated tall unit for groceries, a chimney with proper ducting and space for a water purifier and microwave. We design kitchens for new flats in Gachibowli, Kondapur, Kokapet and Miyapur, and also replace old kitchens in occupied homes. Countertops are coordinated with your granite or quartz vendor. You get a free site visit and an itemised quote.`,
    whatWeBuild: [
      "L-shaped, parallel, U-shaped and straight kitchens",
      "Island and breakfast-counter kitchens",
      "Tall pantry unit with pull-outs",
      "Drawers, cutlery trays and plate racks",
      "Corner carousel or magic-corner units",
      "Lift-up and hinged wall cabinets",
      "Sink unit in BWP ply or WPC",
      "Chimney, oven and microwave housings",
      "Utility and washing-machine storage",
    ],
    materials: [M.bwp, M.wpc, M.bwr, M.laminate, M.acrylic, M.pu, M.glass, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 2 to 4 weeks from quote approval to handover, plus time for your countertop to be cut and fixed. Removing an old kitchen or waiting on plumbing changes can add a few days; we confirm the schedule in the quote.",
    faqs: [
      {
        question: "Which plywood is best for a modular kitchen in Hyderabad?",
        answer:
          "BWP plywood (or WPC board) for the sink unit and BWR plywood for the rest of the kitchen. Hyderabad's monsoon humidity and daily mopping make MR plywood a poor choice for base cabinets. We also edge-band every exposed edge so water can't soak in.",
      },
      {
        question: "How long does it take to install a modular kitchen?",
        answer:
          "A typical modular kitchen takes about 2 to 4 weeks from quote approval, covering production and installation. Fixing the granite or quartz countertop adds a few days. Removing an old kitchen or shifting plumbing and electrical points can extend the schedule slightly, which we flag in the quote.",
      },
      {
        question: "Which kitchen layout suits my flat?",
        answer:
          "L-shaped layouts suit most Hyderabad 2BHK and 3BHK kitchens, parallel layouts work best for long narrow kitchens, and U-shaped or island layouts need wider rooms. We decide after measuring your kitchen, door and window positions on the free site visit.",
      },
      {
        question: "Which hardware brands do you use?",
        answer:
          "We commonly fit soft-close hinges, tandem drawers, lift-up systems, corner units and baskets from brands such as Hettich, Hafele, Ebco and Blum. You can choose the brand and range for each unit, and the itemised quote lists exactly which hardware goes where.",
      },
      {
        question: "Laminate, acrylic or PU — which kitchen finish should I pick?",
        answer:
          "Laminate is the most durable and easiest to maintain. Acrylic gives a high-gloss look but shows fingerprints. PU gives seamless colour and smooth edges but needs gentler cleaning. Many owners use laminate on base units and acrylic or PU on wall units.",
      },
      {
        question: "Do you also repair existing modular kitchens?",
        answer:
          "Yes. Our doorstep repair team fixes tandem drawers, lift-up flaps, hinges, shelves and swollen sink cabinets across Hyderabad, usually in a single visit. If your kitchen only needs a fix rather than a replacement, see our modular kitchen repair page and book a carpenter visit.",
      },
    ],
    keywords: [
      "modular kitchen hyderabad",
      "modular kitchen design",
      "l shaped modular kitchen",
      "parallel kitchen design",
      "kitchen interior hyderabad",
      "bwp plywood kitchen",
      "modular kitchen gachibowli",
    ],
    relatedSlugs: ["2bhk-interior-design", "wardrobe-design", "home-renovation-woodwork", "3bhk-interior-design"],
    relatedRepairLinks: [R.kitchen, R.tandem, R.liftFlap, R.sink],
    heroImage: hero("modular-kitchen-design"),
    ideaImage: idea(5),
    imageAlt: "L-shaped modular kitchen with wooden and white shutters – design idea",
  },
  {
    slug: "wardrobe-design",
    title: "Wardrobe Design in Hyderabad",
    shortTitle: "Wardrobes",
    cardDescription: "Hinged, sliding and walk-in wardrobes with lofts, drawers and smart inner fittings.",
    metaTitle: "Wardrobe Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Custom wardrobes in Hyderabad: hinged, sliding and walk-in wardrobes with lofts, drawers and soft-close fittings, built to measure. Book a free site visit.",
    h1: "Wardrobe Design in Hyderabad",
    intro: `A custom wardrobe is built floor to ceiling to fit your wall exactly, with hanging space, shelves, drawers and a loft planned around what you actually store. We build hinged, sliding and walk-in wardrobes, as well as wardrobes with a dresser or study desk built in. Once you approve the design and quote, one to three wardrobes typically take about 2 to 3 weeks.

Inner planning matters more than the shutters. We size long and short hanging zones for sarees, suits and kids' clothes, add drawers with dividers, a locker, trouser and tie pull-outs, and a loft for suitcases and seasonal bedding. Sliding wardrobes save space in bedrooms where a swing door would hit the bed — common in Hyderabad's 2BHK and 3BHK flats.

Wardrobes on exterior walls or walls shared with a bathroom take on damp during the monsoon. For those we use BWR plywood and leave a small air gap at the back, so clothes don't smell musty and panels don't warp. Dry walls can use MR ply. Having repaired many sagging shutters and jammed sliding tracks over 20+ years, we specify hinges, channels and sliding systems that hold up. Every wardrobe starts with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Hinged wardrobes with lofts",
      "Sliding wardrobes with soft-close tracks",
      "Walk-in wardrobes and dress areas",
      "Wardrobes with built-in dresser or study desk",
      "Kids' wardrobes with adjustable shelves",
      "Glass-shutter and profile wardrobes",
      "Inner fittings: drawers, lockers, pull-outs, shoe racks",
    ],
    materials: [M.bwr, M.mr, M.laminate, M.acrylic, M.glass, M.pu, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 2 to 3 weeks from quote approval for one to three wardrobes. Walk-in wardrobes or PU and glass finishes can take a little longer. We confirm the schedule in your quote.",
    faqs: [
      {
        question: "Sliding or hinged wardrobe — which is better?",
        answer:
          "Sliding wardrobes suit rooms where a swing door would hit the bed or block a walkway, and they look sleek. Hinged wardrobes cost less to maintain and let you see the full width at once. We suggest one after checking the room size and clearance on the site visit.",
      },
      {
        question: "How long does it take to make a custom wardrobe?",
        answer:
          "One to three wardrobes usually take about 2 to 3 weeks from quote approval to installation. Walk-in wardrobes and finishes like PU or glass profiles can take a little longer because of finishing time. The quote includes a written schedule so you can plan your move-in.",
      },
      {
        question: "Which plywood is best for wardrobes in Hyderabad?",
        answer:
          "BWR plywood for wardrobes on exterior walls or walls shared with a bathroom, because these take on monsoon damp. MR plywood is fine for wardrobes on dry internal walls. We also leave a small air gap at the back to stop musty smells.",
      },
      {
        question: "What inner fittings can I add?",
        answer:
          "Common choices are drawers with dividers, a locker, trouser and tie pull-outs, a saree rack, a shoe rack, a mirror shutter, LED profile lights and a loft for suitcases. We plan the inside around what you store before finalising the shutters.",
      },
      {
        question: "Can you repair my old wardrobe instead of replacing it?",
        answer:
          "Often, yes. Our doorstep repair team fixes sagging shutters, broken hinges, jammed sliding doors, drawer channels and locks across Hyderabad. If the carcass is dry and sound, a repair with new shutters and hardware may be all you need, and we'll tell you honestly.",
      },
    ],
    keywords: [
      "wardrobe design hyderabad",
      "sliding wardrobe hyderabad",
      "custom wardrobe",
      "walk-in wardrobe design",
      "bedroom wardrobe with loft",
      "modular wardrobe hyderabad",
    ],
    relatedSlugs: ["bedroom-interior-design", "modular-kitchen-design", "kids-room-study-design", "2bhk-interior-design"],
    relatedRepairLinks: [R.wardrobe, R.slidingWardrobe, R.softClose, R.slidingWardrobeAssembly],
    heroImage: hero("wardrobe-design"),
    ideaImage: idea(6),
    imageAlt: "Floor-to-ceiling sliding wardrobe in a bedroom – design idea",
  },
  {
    slug: "tv-unit-design",
    title: "TV Unit Design in Hyderabad",
    shortTitle: "TV Unit",
    cardDescription: "Wall-mounted and floor TV units, feature walls and concealed wiring panels.",
    metaTitle: "TV Unit Design in Hyderabad | Free Site Visit",
    metaDescription:
      "TV units in Hyderabad: wall-mounted units, fluted feature walls, concealed wiring and storage built to fit your living room. Book a free site visit today.",
    h1: "TV Unit Design in Hyderabad",
    intro: `A TV unit is a wall-mounted or floor-standing cabinet built around your TV, usually with a back panel that hides the wiring, closed storage for set-top boxes and routers, and open shelves or a display niche. It can be a simple floating console or a full feature wall in fluted panels, veneer or stone-look laminate. A typical TV unit takes about 1 to 2 weeks from quote approval to installation.

Getting the TV height and wiring right matters more than the look. We measure your sofa height and viewing distance, plan a concealed conduit and switch board behind the panel, and leave ventilation for the set-top box and soundbar. Living rooms in Hyderabad flats often have the TV wall next to a balcony door or a window, so we plan the unit to avoid glare and leave the door swing clear.

In newly handed-over flats in Kondapur, Gachibowli, Kokapet and Miyapur the electrician is often still on site, which is the best time to route wires. MR or BWR plywood with laminate or veneer works for most living rooms; panels near a balcony door get BWR. With 20+ years of carpentry experience, we also mount the TV and soundbar. Every design starts with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Floating wall-mounted TV consoles",
      "Full-height TV feature walls",
      "Fluted, louvered or veneer back panels",
      "Concealed wiring panels and cable channels",
      "Closed storage for set-top box and router",
      "Display niches with profile lighting",
      "Bedroom TV units with study or dresser",
    ],
    materials: [M.mr, M.bwr, M.fluted, M.veneer, M.laminate, M.pu, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 1 to 2 weeks from quote approval to installation. Full feature walls with veneer or PU finishes can take up to 3 weeks. Coordinating concealed wiring with your electrician may add a day or two.",
    faqs: [
      {
        question: "What is the right height for a wall-mounted TV unit?",
        answer:
          "The centre of the TV screen should usually sit near eye level when seated, often around 100 to 110 cm from the floor for a standard sofa. We measure your sofa height and viewing distance on the site visit before fixing the console and bracket height.",
      },
      {
        question: "Can you hide all the TV wires?",
        answer:
          "Yes. We plan a concealed conduit or cable channel behind the back panel and a switch board inside the unit, so only the TV is visible. It's easiest before final painting, so tell us early if your electrician is still on site.",
      },
      {
        question: "How long does it take to make a TV unit?",
        answer:
          "A typical TV unit takes about 1 to 2 weeks from quote approval to installation. A full feature wall with veneer or PU panels can take up to 3 weeks because of finishing time. Coordinating concealed wiring with your electrician may add a day or two.",
      },
      {
        question: "Which finish looks best for a TV wall?",
        answer:
          "Fluted or louvered panels and natural veneer are popular for a warm, modern look; matte laminate is the most practical; PU gives a seamless painted finish. We show samples on the site visit so you can see them in your room's light.",
      },
      {
        question: "Do you mount the TV and soundbar too?",
        answer:
          "Yes. Our carpenters mount the TV bracket and soundbar during installation, at the height agreed on the site visit, with wires routed through the panel. If you only need a TV mounted on an existing wall, book our TV wall mount installation service instead.",
      },
    ],
    keywords: [
      "tv unit design hyderabad",
      "wall mounted tv unit",
      "tv feature wall",
      "fluted panel tv unit",
      "tv cabinet design",
      "living room tv unit",
    ],
    relatedSlugs: ["living-room-interior-design", "wall-panelling-design", "custom-furniture", "bedroom-interior-design"],
    relatedRepairLinks: [R.tvUnitMount, R.tvWallMount, R.tvUnitAssembly],
    heroImage: hero("tv-unit-design"),
    ideaImage: idea(1),
    imageAlt: "Wall-mounted TV unit with fluted wooden panel – design idea",
  },
  {
    slug: "bedroom-interior-design",
    title: "Bedroom Interior Design in Hyderabad",
    shortTitle: "Bedroom Interiors",
    cardDescription: "Beds with storage, wardrobes, headboard walls, dressers and side tables.",
    metaTitle: "Bedroom Interior Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Bedroom interiors in Hyderabad: storage beds, wardrobes, headboard panelling, dressers and study units built by experienced carpenters. Book a site visit.",
    h1: "Bedroom Interior Design in Hyderabad",
    intro: `Bedroom interiors cover the woodwork that makes a bedroom restful and organised: a bed with hydraulic or drawer storage, a wardrobe with loft, a headboard or panelled wall, side tables, a dresser and, if needed, a study or TV unit. For one bedroom, work typically takes about 2 to 4 weeks after you approve the design and quote.

We plan each bedroom around how it's used. A master bedroom might need a wide wardrobe with a dress area and a padded headboard wall; a guest room a compact wardrobe and a sofa-cum-bed; a parents' room easy-to-reach storage with fewer high lofts. In the smaller bedrooms common in Hyderabad 2BHK flats, a bed with hydraulic storage often replaces a separate chest of drawers and frees up floor space.

Bedrooms on exterior walls feel the monsoon: wardrobes and headboards there get BWR plywood, and the rest can be MR ply with laminate, veneer or PU. Having repaired many failed gas springs and sagging bed boards over 20+ years, we choose hydraulic kits and plywood thickness that carry the load. Whether it's a new flat in Gachibowli or Tellapur or a room upgrade in an older home, you start with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Beds with hydraulic or drawer storage",
      "Wardrobes with lofts",
      "Upholstered or panelled headboard walls",
      "Side tables and floating night stands",
      "Dresser with mirror and drawers",
      "Bedroom TV unit or study desk",
      "Window seat with storage",
    ],
    materials: [M.bwr, M.mr, M.upholstery, M.veneer, M.laminate, M.pu, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 2 to 4 weeks for one bedroom from quote approval to handover; several bedrooms are usually done together within a similar window. Upholstered or PU finishes can add a few days.",
    faqs: [
      {
        question: "What does bedroom interior work include?",
        answer:
          "Usually a storage bed, a wardrobe with loft, a headboard or feature wall, side tables and a dresser. A study desk or TV unit can be added. After the free site visit you get an itemised quote for only the pieces you want.",
      },
      {
        question: "Hydraulic bed or drawer storage bed — which is better?",
        answer:
          "A hydraulic bed lifts the whole base and gives the most storage, ideal for bedding, suitcases and seasonal clothes. Drawer beds give easier daily access but less volume. In small rooms where drawers can't open fully because of a wardrobe or wall, hydraulic is the better choice.",
      },
      {
        question: "How long does one bedroom take?",
        answer:
          "About 2 to 4 weeks from quote approval to handover for a typical bedroom with a bed, wardrobe and headboard wall. If several bedrooms are done together, they usually finish within a similar window because production for all rooms runs in parallel.",
      },
      {
        question: "Can you make a padded headboard wall?",
        answer:
          "Yes. We build upholstered headboard panels in fabric or leatherette, or panelled headboard walls in veneer, fluted laminate or PU, often with side lights and floating night stands. We bring fabric and finish samples on the site visit so you can match them to your bedding.",
      },
      {
        question: "My bed's gas spring has failed. Do I need a new bed?",
        answer:
          "Usually not. Our doorstep repair team replaces hydraulic gas springs and reinforces sagging bed plywood across Hyderabad, often in one visit. If the bed frame is otherwise sound, book our hydraulic bed repair service instead of replacing the whole bed.",
      },
    ],
    keywords: [
      "bedroom interior design hyderabad",
      "master bedroom interior",
      "hydraulic storage bed",
      "headboard wall design",
      "bedroom woodwork",
    ],
    relatedSlugs: ["wardrobe-design", "kids-room-study-design", "tv-unit-design", "2bhk-interior-design"],
    relatedRepairLinks: [R.hydraulicBed, R.bedPly, R.wardrobe],
    heroImage: hero("bedroom-interior-design"),
    ideaImage: idea(2),
    imageAlt: "Bedroom with panelled headboard wall and storage bed – design idea",
  },
  {
    slug: "living-room-interior-design",
    title: "Living Room Interior Design in Hyderabad",
    shortTitle: "Living Room Interiors",
    cardDescription: "TV wall, crockery and display units, shoe storage and panelling for the living area.",
    metaTitle: "Living Room Interior Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Living room interiors in Hyderabad: TV walls, display and crockery units, panelling, partitions and shoe storage built to measure. Book a free site visit.",
    h1: "Living Room Interior Design in Hyderabad",
    intro: `Living room interiors cover the woodwork guests see first: a TV unit or feature wall, a crockery or display unit, a shoe rack and entrance console, wall panelling, a partition or jali screen between living and dining, and sometimes a bar unit or bookshelf. For a typical living and dining area, work takes about 2 to 4 weeks after you approve the design and quote.

In most Hyderabad flats the living room, dining area and entrance share one open space, so we design them as a single wall-to-wall scheme. A jali or slatted partition can separate the entrance from the living area without blocking light, and a slim shoe cabinet with a seat keeps footwear out of sight. Balcony doors and large windows are common on the TV wall side in newer towers in Kondapur, Gachibowli and Kokapet, so we plan around glare and door swing.

Units near balcony doors or exterior walls get BWR plywood to cope with monsoon damp; the rest can use MR ply with veneer, fluted laminate or PU. Our carpenters have 20+ years of trade experience and install, align and finish everything on site. Start with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "TV unit and feature wall",
      "Crockery and display units with glass",
      "Shoe cabinet and entrance console",
      "Jali, slatted or glass partitions",
      "Wall panelling and fluted accents",
      "Bookshelves and bar units",
      "Built-in seating and window benches",
    ],
    materials: [M.mr, M.bwr, M.veneer, M.fluted, M.hdhmr, M.glass, M.laminate, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 2 to 4 weeks from quote approval to handover for a living and dining area. Veneer, PU and glass display units can add a few days for finishing.",
    faqs: [
      {
        question: "What woodwork goes into a living room interior?",
        answer:
          "Usually a TV unit or feature wall, a crockery or display unit, a shoe cabinet, wall panelling and a partition between living and dining. Bookshelves, bar units and built-in seating are optional. You get an itemised quote after a free site visit.",
      },
      {
        question: "How do I separate the living and dining area?",
        answer:
          "A jali, slatted wooden or fluted-glass partition separates the spaces while letting light through. For more storage, a double-sided display or crockery unit works as a divider. We size it on the site visit so the walkway between living and dining stays comfortable.",
      },
      {
        question: "How long does living room woodwork take?",
        answer:
          "About 2 to 4 weeks from quote approval for a typical living and dining area with a TV unit, crockery unit and shoe cabinet. Units with veneer, PU or glass shutters take a little longer because of finishing time, which we show in the written schedule.",
      },
      {
        question: "Which materials work best for a living room?",
        answer:
          "MR or BWR plywood carcasses with veneer, fluted laminate or PU fronts are the usual choice. Use BWR next to balcony doors or on exterior walls, where monsoon rain and humidity reach the woodwork, and laminate on units that see daily handling, like shoe cabinets.",
      },
      {
        question: "Can you fit curtains and blinds as well?",
        answer:
          "Yes. Our doorstep repair team installs curtain rods, tracks and blinds across Hyderabad, so we can coordinate them with your new panelling and TV wall. Planning them together keeps brackets clear of panels and lets pelmets or concealed tracks be built into the woodwork.",
      },
    ],
    keywords: [
      "living room interior design hyderabad",
      "hall interior design",
      "crockery unit design",
      "living dining partition",
      "living room woodwork",
    ],
    relatedSlugs: ["tv-unit-design", "wall-panelling-design", "custom-furniture", "3bhk-interior-design"],
    relatedRepairLinks: [R.floatingShelf, R.sofaRepair, R.curtainRod],
    heroImage: hero("living-room-interior-design"),
    ideaImage: idea(3),
    imageAlt: "Living room with TV wall, display unit and wooden partition – design idea",
  },
  {
    slug: "pooja-room-design",
    title: "Pooja Room Design in Hyderabad",
    shortTitle: "Pooja Room",
    cardDescription: "Wooden mandirs, pooja units and pooja rooms with jali doors and storage.",
    metaTitle: "Pooja Room Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Pooja rooms and mandirs in Hyderabad: wall-mounted and floor mandirs, jali doors and storage in teak, veneer or PU. Book a free site visit and get a quote.",
    h1: "Pooja Room Design in Hyderabad",
    intro: `A pooja room or pooja unit is a dedicated wooden space for worship, sized to your idols and photos, with a backing panel, shelves, a bell or diya ledge, drawers for pooja items and, in a full pooja room, jali or panelled doors. We build wall-mounted mandirs for compact flats, floor-standing units for a corner, and complete pooja rooms for larger homes and villas. A typical pooja unit takes about 1 to 2 weeks; a full pooja room about 2 to 3 weeks after quote approval.

Most Hyderabad flats don't have a separate pooja room, so the mandir often sits in the kitchen, living room or a bedroom corner. We plan placement and orientation with you, keep the idol platform at a comfortable height, and use backlit jali or carved panels to give even a small unit a sense of space.

Diya smoke and heat matter: we leave ventilation above the lamp area and use heat-resistant finishes there. For the wood, solid teak, sal or veneer with PU polish are popular, and HDHMR works well for routed jali panels. With 20+ years of carpentry experience — including polishing and remounting old teak mandirs — we start every pooja room with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Wall-mounted mandirs for compact flats",
      "Floor-standing pooja units with storage",
      "Complete pooja rooms with jali doors",
      "Backlit carved or jali back panels",
      "Drawers for pooja items and lamp oil",
      "Bell and diya ledges with ventilation",
    ],
    materials: [M.solidwood, M.veneer, M.hdhmr, M.pu, M.bwr, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 1 to 2 weeks for a pooja unit or mandir, and 2 to 3 weeks for a full pooja room, from quote approval. Carved or PU-polished teak can take a little longer to finish.",
    faqs: [
      {
        question: "Which wood is best for a pooja mandir?",
        answer:
          "Solid teak is the traditional choice and lasts generations. Teak or walnut veneer on plywood gives a similar look at lower weight, and HDHMR is ideal for intricate jali panels. Most mandirs are finished in PU polish for a durable, easy-to-clean surface.",
      },
      {
        question: "Can I have a pooja unit in a small flat?",
        answer:
          "Yes. A wall-mounted mandir with a backlit panel and one or two drawers fits in a living-room corner, dining wall or kitchen niche. We plan the height, depth and orientation with you on the site visit so the unit feels open and easy to use, not cramped.",
      },
      {
        question: "How long does a pooja room take to make?",
        answer:
          "A pooja unit or wall mandir usually takes 1 to 2 weeks, and a full pooja room with doors and storage 2 to 3 weeks, from quote approval. Carved details and PU polish on solid teak can add a few days because each coat needs time to cure.",
      },
      {
        question: "How do you handle smoke and heat from diyas?",
        answer:
          "We leave a ventilation gap above the lamp area, keep the diya ledge away from overhead shelves, and use heat-resistant finishes around it. A brass or stone plate on the ledge adds protection, and the backing panel is kept clear of the flame height.",
      },
      {
        question: "Can you polish or remount my old mandir?",
        answer:
          "Yes. Our doorstep repair team PU-polishes teak mandirs and securely wall-mounts them with the right anchors across Hyderabad. If you'd like to restore an existing mandir rather than build a new one, see our mandir polishing and mounting services and book a carpenter visit.",
      },
    ],
    keywords: [
      "pooja room design hyderabad",
      "wooden mandir",
      "pooja unit design",
      "wall mounted mandir",
      "teak pooja mandir",
      "pooja room jali door",
    ],
    relatedSlugs: ["living-room-interior-design", "custom-furniture", "villa-interior-design", "3bhk-interior-design"],
    relatedRepairLinks: [R.mandirMount, R.mandirPolish, R.mandirAssembly],
    heroImage: hero("pooja-room-design"),
    ideaImage: idea(4),
    imageAlt: "Wooden pooja unit with jali back panel and drawers – design idea",
  },
  {
    slug: "kids-room-study-design",
    title: "Kids Room & Study Design in Hyderabad",
    shortTitle: "Kids Room & Study",
    cardDescription: "Study desks, bunk and storage beds, bookshelves and wardrobes that grow with kids.",
    metaTitle: "Kids Room & Study Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Kids room & study design in Hyderabad: study desks, bookshelves, bunk and storage beds and wardrobes that grow with your child. Book a free site visit today.",
    h1: "Kids Room & Study Design in Hyderabad",
    intro: `Kids' room and study interiors cover a study desk with bookshelves and pin-up space, a wardrobe sized for children's clothes, a single, bunk or trundle bed with storage, and toy or display storage at a height kids can reach. The same planning works for a home office or a teenager's study. A typical kids' room takes about 2 to 3 weeks after quote approval.

We design kids' rooms to grow. Desks get adjustable or replaceable shelves, wardrobes get movable rods so hanging space can rise as children grow, and colours go on shutters and panels that are easy to change later rather than on the whole carcass. Safety comes first: rounded corners, soft-close hinges, anti-topple wall fixing for tall units, and no glass at a child's height.

For study areas we plan the desk depth for a laptop and books, a cable path for chargers, and task lighting away from screen glare. Many flats in Gachibowli, Kondapur, Bachupally and Tellapur have a smaller third bedroom that has to work as kids' room, study and guest room at once. We use MR ply in dry rooms and BWR on exterior walls, with laminate that wipes clean. Start with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Study desk with bookshelves and pin-up board",
      "Bunk, loft or trundle beds with storage",
      "Kids' wardrobe with adjustable rods",
      "Toy and book storage at child height",
      "Home office or teen study unit",
      "Wall-mounted foldable desk for small rooms",
    ],
    materials: [M.mr, M.bwr, M.laminate, M.pu, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 2 to 3 weeks from quote approval to handover for a kids' room or study. A single desk and bookshelf can be ready in about 1 to 2 weeks.",
    faqs: [
      {
        question: "What goes into a kids' room interior?",
        answer:
          "Usually a study desk with bookshelves, a wardrobe sized for children, a bed with storage or a bunk bed, and low toy storage. We add pin-up boards and soft-close fittings, and plan everything so it can be adapted as your child grows.",
      },
      {
        question: "How do you make kids' furniture safe?",
        answer:
          "We round exposed corners, use soft-close hinges and drawers, fix tall units to the wall so they can't topple, avoid glass at child height and keep heavy storage low. Bunk beds get sturdy guard rails and a fixed ladder, and finishes are smooth and easy to wipe.",
      },
      {
        question: "What size should a study desk be?",
        answer:
          "For school children and adults, a desk around 60 cm deep and at least 100 to 120 cm wide fits a laptop, books and a lamp. Height is set to the user; we measure on the site visit and can add a keyboard tray or raised monitor shelf.",
      },
      {
        question: "How long does a kids' room take?",
        answer:
          "About 2 to 3 weeks from quote approval for a full kids' room or study with a desk, wardrobe and bed. A single desk with bookshelves can be ready in about 1 to 2 weeks, so it can be timed before a new school year starts.",
      },
      {
        question: "Can one room work as kids' room, study and guest room?",
        answer:
          "Yes. A trundle or sofa-cum-bed, a wall-mounted folding desk and a wardrobe with a separate guest section let one small bedroom do all three jobs. We plan the layout around how often each use actually happens, so the everyday use gets the best space.",
      },
    ],
    keywords: [
      "kids room design hyderabad",
      "study room design",
      "kids study table",
      "bunk bed with storage",
      "home office interior",
    ],
    relatedSlugs: ["bedroom-interior-design", "wardrobe-design", "custom-furniture", "office-interior-design"],
    relatedRepairLinks: [R.studyTable, R.bunkBed, R.shelfInstall],
    heroImage: hero("kids-room-study-design"),
    ideaImage: idea(5),
    imageAlt: "Kids room with study desk, bookshelves and storage bed – design idea",
  },
  {
    slug: "wall-panelling-design",
    title: "Wall Panelling Design in Hyderabad",
    shortTitle: "Wall Panelling",
    cardDescription: "Fluted, louvered, veneer and moulding panels for TV, bed and entrance walls.",
    metaTitle: "Wall Panelling Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Wooden wall panelling in Hyderabad: fluted, louvered, veneer and moulding panels for TV, bedroom and foyer walls, installed by carpenters. Book a site visit.",
    h1: "Wall Panelling Design in Hyderabad",
    intro: `Wall panelling is a layer of wood-based panels fixed over a wall to add texture, warmth and a finished look — commonly behind a TV, a bed headboard, along a foyer or on a staircase wall. We install fluted and louvered panels, flat veneer panels with grooves, classic mouldings and upholstered sections, often with concealed LED strips. A single feature wall usually takes about 1 to 2 weeks after quote approval.

Panelling is only as good as the wall behind it. Before fixing anything, we check for damp, especially on exterior walls and walls shared with bathrooms, which is common in Hyderabad during the monsoon. Panels go onto a ply or batten framework rather than straight onto plaster, which keeps them straight, lets the wall breathe and allows wiring for lights and the TV to run behind.

For finishes, choose natural veneer for real wood grain, fluted laminate for a hard-wearing textured look, PU for seamless colour, or HDHMR for routed patterns. In damp-prone spots we use BWR or BWP backing. Panelling is a popular upgrade in new flats in Kokapet, Gachibowli and Kondapur and in older homes that need a fresh look without major civil work. Our carpenters bring 20+ years of experience; start with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "TV feature walls",
      "Bedroom headboard walls",
      "Foyer and entrance panelling",
      "Staircase and double-height walls",
      "Fluted and louvered accent walls",
      "Classic moulding (frame) panelling",
      "Panelling with concealed LED profiles",
    ],
    materials: [M.fluted, M.veneer, M.hdhmr, M.pu, M.laminate, M.bwr, M.upholstery],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 1 to 2 weeks for a single feature wall from quote approval, and 2 to 4 weeks when several walls or double-height areas are panelled. PU and veneer polishing add finishing time.",
    faqs: [
      {
        question: "Which wall panelling is best for a living room?",
        answer:
          "Fluted or louvered panels in veneer or laminate are the most popular for TV and living-room walls because they add texture and hide joints well. Natural veneer gives real wood grain; laminate is tougher and easier to clean. We bring samples on the site visit.",
      },
      {
        question: "Can panelling be fixed on a damp wall?",
        answer:
          "The damp should be fixed first. We check walls on the site visit; on exterior or bathroom-shared walls we use BWR or BWP backing and a batten framework that leaves an air gap, so moisture from Hyderabad's monsoon doesn't reach the panels or cause warping.",
      },
      {
        question: "How long does wall panelling take?",
        answer:
          "A single feature wall usually takes about 1 to 2 weeks from quote approval. Several walls or a double-height staircase wall take about 2 to 4 weeks, especially with veneer or PU finishes that need extra finishing time. The schedule is confirmed in your quote.",
      },
      {
        question: "Can you add lights and hide TV wires in the panelling?",
        answer:
          "Yes. Because panels sit on a framework, we can run TV and lighting wires behind them and add concealed LED profiles in grooves or edges. Plan this with your electrician before installation so switch positions and power points match the panel layout.",
      },
      {
        question: "Can panelling be removed later?",
        answer:
          "Yes. Panels fixed on a batten framework can be removed with minimal damage to the wall, leaving only small screw holes to fill and paint. That makes panelling practical for owners who want a refresh in a few years or who live in a rented home.",
      },
    ],
    keywords: [
      "wall panelling hyderabad",
      "fluted panel wall",
      "wooden wall panelling",
      "tv wall panelling",
      "louvered panels",
      "veneer wall panels",
    ],
    relatedSlugs: ["tv-unit-design", "living-room-interior-design", "bedroom-interior-design", "villa-interior-design"],
    relatedRepairLinks: [R.drilling, R.decor, R.scratchFill],
    heroImage: hero("wall-panelling-design"),
    ideaImage: idea(6),
    imageAlt: "Fluted wooden wall panelling with concealed lights – design idea",
  },
  {
    slug: "custom-furniture",
    title: "Custom Wooden Furniture in Hyderabad",
    shortTitle: "Custom Furniture",
    cardDescription: "Made-to-measure beds, dining tables, sofa frames, shelves and storage.",
    metaTitle: "Custom Wooden Furniture in Hyderabad | Free Quote",
    metaDescription:
      "Custom wooden furniture in Hyderabad: made-to-measure beds, dining tables, shoe racks, bookshelves and storage in ply or solid wood. Get a free quote today.",
    h1: "Custom Wooden Furniture in Hyderabad",
    intro: `Custom furniture is made to your room's exact measurements and your own design, rather than picked off a showroom floor. We make beds, dining tables and benches, console and coffee tables, bookshelves, shoe racks, crockery units, dressers and storage benches in plywood with laminate or veneer, or in solid wood where you want it. Most single pieces take about 1 to 3 weeks after quote approval, depending on size and finish.

Made-to-measure furniture solves problems ready-made pieces can't: an odd alcove, a bay window, a bed that has to fit a tight room with wardrobe clearance, or a dining table that seats six in a narrow space. You can bring a reference photo and we'll adapt it to your space, material and budget, or begin with a simple sketch together on the site visit.

Material choice follows use. Solid teak, sal or rubberwood suit dining tables, legs and frames; plywood with veneer or laminate suits storage furniture. Pieces for balconies or utility areas use BWP ply or WPC to survive Hyderabad's monsoon. With 20+ years of carpentry and furniture repair behind us, we build joints and fittings that last, and our doorstep service keeps them in good shape later. Start with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Beds and storage beds",
      "Dining tables, benches and chair frames",
      "Coffee, console and side tables",
      "Bookshelves and display units",
      "Shoe racks and storage benches",
      "Dressers and chests of drawers",
      "Bay-window and alcove seating",
      "Balcony and utility storage in WPC",
    ],
    materials: [M.solidwood, M.veneer, M.bwr, M.bwp, M.wpc, M.laminate, M.pu, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 1 to 3 weeks per piece from quote approval, depending on size, wood and finish. Several pieces ordered together are usually made in parallel within a similar window.",
    faqs: [
      {
        question: "Can you copy a furniture design from a photo?",
        answer:
          "Yes. Share a photo or link and we'll adapt the design to your room's measurements, the material you prefer and your budget. We confirm final sizes, joinery and finish with you before production starts, so the piece fits your space rather than the photo's.",
      },
      {
        question: "Solid wood or plywood — which is better for furniture?",
        answer:
          "Solid wood like teak, sal or rubberwood is best for dining tables, legs and frames that take load and daily wear. Plywood with veneer or laminate is better for large storage pieces because it stays flat and stable. Many pieces combine both for strength and value.",
      },
      {
        question: "How long does custom furniture take?",
        answer:
          "Most single pieces take about 1 to 3 weeks from quote approval. Solid wood pieces with PU polish take longer than laminate pieces because each coat needs curing time. Several pieces ordered together are usually made in parallel within a similar window.",
      },
      {
        question: "Can you make furniture for balconies?",
        answer:
          "Yes. For balconies and utility areas we use WPC board or BWP plywood with weather-resistant finishes, because Hyderabad's monsoon rain and summer heat quickly damage ordinary plywood. Shoe racks, storage benches and planter units are common balcony pieces we build.",
      },
      {
        question: "Do you repair furniture as well?",
        answer:
          "Yes. Our doorstep repair team fixes loose joints, broken beds, sofa frames and drawers, and refinishes dining tables across Hyderabad. If your existing furniture only needs a repair or polish rather than replacement, see our furniture repair and wood polishing services.",
      },
    ],
    keywords: [
      "custom furniture hyderabad",
      "made to measure furniture",
      "wooden furniture maker hyderabad",
      "custom dining table",
      "carpenter for furniture hyderabad",
    ],
    relatedSlugs: ["bedroom-interior-design", "living-room-interior-design", "kids-room-study-design", "pooja-room-design"],
    relatedRepairLinks: [R.furnitureRepair, R.diningTop, R.assembly],
    heroImage: hero("custom-furniture"),
    ideaImage: idea(1),
    imageAlt: "Custom solid wood dining table and bench – design idea",
  },
  {
    slug: "office-interior-design",
    title: "Office Interior Design in Hyderabad",
    shortTitle: "Office Interiors",
    cardDescription: "Workstations, cabins, reception desks and storage for offices, clinics and shops.",
    metaTitle: "Office Interior Design in Hyderabad | Free Site Visit",
    metaDescription:
      "Office interiors in Hyderabad: workstations, cabins, reception desks, storage and panelling for offices, clinics and shops. Book a free site visit today.",
    h1: "Office Interior Design in Hyderabad",
    intro: `Office interior woodwork covers workstations, manager cabins, reception and front desks, conference tables, filing and storage units, pantry cabinets, wall panelling and partitions — for small offices, clinics, salons and retail shops. A small office of up to around 20 seats typically takes about 3 to 6 weeks after quote approval, depending on the layout and finishes.

Commercial spaces have different priorities from homes. Workstations need cable trays and power points planned at every seat, storage needs locks, and reception desks need to be sturdy and look sharp from the entrance. We plan the layout with you around seating count, movement paths and where IT and electrical points already are, and we can schedule work outside business hours if you're already operating.

Offices in Hyderabad's commercial pockets like Madhapur, Hitech City, Kondapur and Gachibowli often run in leased spaces where landlords restrict wall drilling and require clean handover. We use modular, panel-based construction that can be dismantled and reused if you move. Laminates handle office wear best; BWR plywood goes into pantries and anything near water. Our carpenters have 20+ years of experience, and every job starts with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Linear and cluster workstations with cable trays",
      "Manager cabins and partitions",
      "Reception and front desks",
      "Conference and meeting tables",
      "Filing, locker and storage units",
      "Pantry and tea-point cabinets",
      "Shop counters, display shelving and clinic storage",
    ],
    materials: [M.bwr, M.mr, M.laminate, M.glass, M.veneer, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 3 to 6 weeks from quote approval for a small office of up to around 20 seats; single cabins or reception desks take about 1 to 2 weeks. After-hours work and building rules can affect the schedule.",
    faqs: [
      {
        question: "What office woodwork do you handle?",
        answer:
          "Workstations, cabins, reception desks, conference tables, storage and filing units, pantry cabinets, partitions and panelling for offices, clinics, salons and shops. After a free site visit to your premises, you get an itemised quote listing every unit, material and fitting.",
      },
      {
        question: "Can you work after office hours?",
        answer:
          "Yes, where the building allows it. Our hours are 8 AM to 9:30 PM, Monday to Sunday, so we can plan noisy work for early mornings, evenings or weekends and keep your business running. We also follow building rules on lifts and debris removal.",
      },
      {
        question: "How long does an office fit-out take?",
        answer:
          "A small office of up to around 20 seats typically takes about 3 to 6 weeks from quote approval. Single cabins or a reception desk usually take about 1 to 2 weeks. After-hours working and building access rules can affect the schedule we confirm in writing.",
      },
      {
        question: "Can the furniture be moved if we relocate?",
        answer:
          "Yes. We build workstations and storage as panel-based modular units that can be dismantled and reinstalled in a new office. This also suits leased premises where landlords restrict wall drilling and expect the space handed back clean when the lease ends.",
      },
      {
        question: "Do you also assemble ready-made office furniture?",
        answer:
          "Yes. Our doorstep team assembles office chairs, desks, cabinets and storage units across Hyderabad, often the same day. If you are buying ready-made pieces rather than custom woodwork, see our furniture assembly services and book a carpenter visit online or on WhatsApp.",
      },
    ],
    keywords: [
      "office interior design hyderabad",
      "office workstations",
      "office furniture carpenter",
      "reception desk design",
      "shop interior woodwork",
    ],
    relatedSlugs: ["custom-furniture", "kids-room-study-design", "wall-panelling-design", "home-renovation-woodwork"],
    relatedRepairLinks: [R.officeChair, R.wallCabinet, R.door],
    heroImage: hero("office-interior-design"),
    ideaImage: idea(2),
    imageAlt: "Office with wooden workstations and reception desk – design idea",
  },
  {
    slug: "home-renovation-woodwork",
    title: "Home Renovation Woodwork in Hyderabad",
    shortTitle: "Renovation Woodwork",
    cardDescription: "Replace old kitchens, wardrobes and doors, refresh shutters and upgrade storage.",
    metaTitle: "Home Renovation Woodwork in Hyderabad | Free Quote",
    metaDescription:
      "Home renovation woodwork in Hyderabad: replace old kitchens, wardrobes and doors, refresh shutters and add storage in occupied homes. Get a free quote today.",
    h1: "Home Renovation Woodwork in Hyderabad",
    intro: `Home renovation woodwork means upgrading the wooden parts of an existing home: replacing an old kitchen or wardrobe, changing only the shutters on a sound carcass, replacing worn doors and frames, adding lofts and storage, and refinishing or panelling walls. Room-by-room jobs typically take about 1 to 3 weeks each after quote approval, and a whole-home refresh about 4 to 8 weeks.

Renovation is different from a new flat. The family is usually living at home, so we work room by room, cover floors and furniture, and clear up daily. We also check what's worth keeping: a sound carcass with new shutters and hardware often looks new at a fraction of the disruption of tearing everything out, while swollen kitchen bases or termite-damaged frames need full replacement.

Older homes and apartments across Hyderabad — Kukatpally, Ameerpet, Begumpet, Secunderabad, Dilsukhnagar — often have woodwork that has absorbed years of monsoon damp. Replacements in kitchens, bathrooms and exterior walls get BWR or BWP plywood, and we treat for termites where needed. Because we are also a doorstep carpenter repair service with 20+ years of experience and 15,000+ customers served, we can tell you honestly when a repair is enough. Start with a free site visit and an itemised quote.`,
    whatWeBuild: [
      "Old kitchen replacement or re-shuttering",
      "Wardrobe replacement or new shutters",
      "Main and room door and frame replacement",
      "Added lofts and overhead storage",
      "Hardware upgrades to soft-close systems",
      "Wall panelling over old or uneven walls",
      "Termite-damaged woodwork replacement",
    ],
    materials: [M.bwr, M.bwp, M.wpc, M.laminate, M.acrylic, M.veneer, M.solidwood, M.hardware],
    process: INTERIOR_PROCESS,
    timeline:
      "Typically 1 to 3 weeks per room from quote approval, and about 4 to 8 weeks for a whole-home woodwork refresh done room by room. Hidden damage like termites or damp found during removal can add time; we tell you before any extra work.",
    faqs: [
      {
        question: "Should I replace my old kitchen or just the shutters?",
        answer:
          "If the carcass is dry, firm and free of termites, new shutters and hardware are usually enough and far less disruptive. If the sink base or lower cabinets are swollen or soft, those units need replacing. We check this on the free site visit.",
      },
      {
        question: "Can you renovate while we're living at home?",
        answer:
          "Yes. We work room by room, cover floors and furniture, keep noisy work to agreed hours and clear the site every day, so the rest of the home stays usable. We agree the order of rooms with you before starting, so daily routines are disrupted as little as possible.",
      },
      {
        question: "How long does renovation woodwork take?",
        answer:
          "Single rooms usually take about 1 to 3 weeks from quote approval. A whole-home woodwork refresh done room by room takes about 4 to 8 weeks. Hidden damp or termite damage can add time, and we tell you before doing any extra work.",
      },
      {
        question: "Do you treat termites in old woodwork?",
        answer:
          "We remove and replace termite-damaged wood and use treated plywood for replacements. For an active infestation, we recommend a professional pest-control treatment before new woodwork goes in, so the new units aren't affected. We point out termite signs during the free site visit.",
      },
      {
        question: "What if only a repair is needed?",
        answer:
          "Then we'll tell you. As Hyderabad's doorstep carpenter repair service, we fix hinges, channels, doors, locks and swollen shutters at published repair rates on our repair pages. Renovation only makes sense when a repair can't solve the problem or the woodwork has reached the end of its life.",
      },
    ],
    keywords: [
      "home renovation hyderabad",
      "kitchen renovation",
      "wardrobe replacement",
      "old house woodwork renovation",
      "door replacement hyderabad",
    ],
    relatedSlugs: ["modular-kitchen-design", "wardrobe-design", "wall-panelling-design", "custom-furniture"],
    relatedRepairLinks: [R.newDoor, R.polishing, R.wardrobe, R.kitchen],
    heroImage: hero("home-renovation-woodwork"),
    ideaImage: idea(3),
    imageAlt: "Renovated kitchen and dining area with new woodwork – design idea",
  },
];

/* -------------------------------------------------------------------------- */
/* Hub (/interiors) content                                                     */
/* -------------------------------------------------------------------------- */

export const INTERIORS_HUB = {
  path: "/interiors",
  metaTitle: "Interior Design & Wooden Work in Hyderabad | Free Quote",
  metaDescription:
    "Interior design and wooden work in Hyderabad: modular kitchens, wardrobes, TV units and full 1–3BHK interiors by our carpenters. Book a free site visit.",
  h1: "Interior Design & Wooden Work in Hyderabad",
  heroImage: "/images/interiors/interiors-hero.webp",
  heroAlt: "Warm modern living room with custom wooden TV wall and storage – design idea",
  intro:
    "We design and build home interiors and custom woodwork across Hyderabad — modular kitchens, wardrobes, TV units, beds, pooja rooms, wall panelling and complete 1, 2 and 3BHK fit-outs. The same carpenters behind our doorstep repair service, with 20+ years of experience, measure your home, help you choose materials and install everything on site. Every job starts with a free site visit, and you get a written, itemised quote before any work begins. We don't publish package prices, because the cost depends on your layout, ply grade, finish and hardware.",
  why: [
    {
      title: "Carpenters, not middlemen",
      desc: "You deal directly with the carpenters who build and install your furniture — no sales agent or middleman adding a markup between you and the people doing the work.",
    },
    {
      title: "Built by people who fix interiors",
      desc: "Years of repairing sagging shutters, swollen sink bases and failed channels show us exactly where interiors fail. We design and choose hardware to avoid those failures.",
    },
    {
      title: "Materials for Hyderabad weather",
      desc: "BWP and BWR plywood where moisture reaches — kitchens, bathroom-shared and exterior walls — and MR ply only in dry areas, so woodwork survives the monsoon.",
    },
    {
      title: "Itemised quotes, no packages",
      desc: "Every quote lists each unit with its size, material, finish and hardware, so you see exactly what you pay for and can add or drop units freely.",
    },
    {
      title: "No job too small",
      desc: "A single TV unit panel, one wardrobe or a pooja shelf is as welcome as a full 3BHK. Every job, small or large, gets the same free site visit and itemised quote.",
    },
    {
      title: "Workmanship warranty",
      desc: "Interior work comes with a written workmanship warranty. The exact terms for your units are stated in your quote, and we come back to fix anything covered by it.",
    },
    {
      title: "Support after handover",
      desc: "We're also a doorstep repair service, open Mon–Sun 8 AM–9:30 PM. If a hinge or channel needs adjusting later, we're a call away.",
    },
  ],
  faqs: [
    {
      question: "How much do home interiors cost in Hyderabad?",
      answer:
        "It depends on the number of units, their sizes, the plywood grade, the finish and the hardware brand, so we don't publish package prices. After a free site visit you get an itemised quote for exactly what you need. Share your approximate budget and we'll suggest materials that fit it.",
    },
    {
      question: "Is the site visit really free?",
      answer:
        "Yes. The site visit and measurement for interior work are free and carry no obligation. A carpenter visits at a time that suits you, measures the space, discusses your needs and material options, and we send an itemised quote afterwards.",
    },
    {
      question: "How long does a full home interior take?",
      answer:
        "As a rough guide, a 1BHK takes about 3 to 5 weeks, a 2BHK about 5 to 8 weeks and a 3BHK about 7 to 10 weeks from quote approval. Single kitchens or wardrobes take about 2 to 4 weeks. We confirm a written schedule with each quote.",
    },
    {
      question: "Which plywood do you use for interiors?",
      answer:
        "BWP plywood for sink units, vanities and wet or exterior walls, BWR plywood for kitchens and wardrobes facing moisture, and MR plywood only for dry interior units. We explain the choice for each unit in your quote, and you can upgrade any of them.",
    },
    {
      question: "Do you work in gated communities and new flats?",
      answer:
        "Yes. We work in new-possession flats in gated communities across Hyderabad, including Gachibowli, Kondapur, Kokapet and Tellapur. We follow society work hours, lift-use and debris rules, keep common areas clean, and coordinate with your electrician so woodwork and wiring line up.",
    },
    {
      question: "Can I get only a kitchen or a wardrobe done?",
      answer:
        "Yes. You can order a single modular kitchen, wardrobe, TV unit, pooja unit or piece of furniture. There's no minimum package; every unit is quoted on its own after the free site visit, and you can add more rooms later with matching finishes.",
    },
    {
      question: "Do you take small interior jobs?",
      answer:
        "Yes. We take small jobs as well as full homes — a single wardrobe, a TV unit, a pooja shelf, a few wall panels or one piece of custom furniture. There is no minimum order. Book a free site visit and we quote only for the units you need.",
    },
    {
      question: "Do you give a warranty on interior work?",
      answer:
        "Yes. Interior work comes with a written workmanship warranty, and the exact terms for your units are stated in your quote. If something covered by it, such as a hinge, channel or shutter alignment, needs attention, we come back and fix it. Hardware also carries the brand's own warranty.",
    },
  ] satisfies InteriorFaq[],
};

/** Hub "Design ideas (illustrative)" gallery — AI-generated images. */
export const INTERIOR_IDEAS = [
  { src: idea(1), alt: "Wooden crockery unit with lit glass shutters – illustrative design idea" },
  { src: idea(2), alt: "Foyer shoe cabinet with seating bench and mirror – illustrative design idea" },
  { src: idea(3), alt: "Balcony wooden deck seating with planters – illustrative design idea" },
  { src: idea(4), alt: "Study nook with wooden desk and floating shelves – illustrative design idea" },
  { src: idea(5), alt: "Wall-hung bathroom vanity with mirror cabinet – illustrative design idea" },
  { src: idea(6), alt: "Dressing unit with lit mirror and drawers – illustrative design idea" },
];

/* -------------------------------------------------------------------------- */
/* Helpers                                                                      */
/* -------------------------------------------------------------------------- */

export const interiorPath = (slug: string) => `/interiors/${slug}`;

/** Case-insensitive lookup. */
export function getInteriorBySlug(slug: string): InteriorService | undefined {
  const s = slug.toLowerCase();
  return INTERIOR_SERVICES.find((x) => x.slug === s);
}

export function getRelatedInteriors(service: InteriorService): InteriorService[] {
  return service.relatedSlugs
    .map((s) => INTERIOR_SERVICES.find((x) => x.slug === s))
    .filter((x): x is InteriorService => Boolean(x));
}

export { interiorLinkForRepairCategory } from "./interiorLinks";
