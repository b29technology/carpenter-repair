import type { ServiceCategory } from "../catalogTypes";

// 8. WOOD POLISHING
export const woodPolishingAndRefurbishing: ServiceCategory = {
  slug: "wood-polishing-and-refurbishing",
  title: "Wood Polishing, PU Coating & Refurbishing",
  shortTitle: "Wood Polishing",
  metaTitle: "Wood Polishing in Hyderabad | Door & Furniture PU Polish",
  metaDescription: "Wood polishing in Hyderabad from ₹500. Teak main door PU polish, dining table refinishing, French polish & scratch repair at home. Book a carpenter now.",
  iconName: "Sparkles",
  startingPrice: "₹500",
  heroImage: "/images/hero/cat-polish.webp",
  description: "Restore aged, scratched, or sun-faded teakwood doors and dining tables to showroom luster with French spirit polish, melamine, or luxury Italian PU finishes across Hyderabad.",
  highIntentKeywords: [
    "polish carpenter near me",
    "wood furniture carpenter near me",
    "wood polishing services hyderabad",
    "teak wood door polish hyderabad",
    "dining table polish near me",
    "melamine polish carpenter"
  ],
  features: [
    "Hand-rubbed organic French spirit polish for antique teak & rosewood",
    "Heat & water-resistant Melamine spray finish for dining tables",
    "Italian Polyurethane (PU) exterior UV & rain-resistant door coating",
    "Color-matched putty fill and scratch blending for everyday scuffs",
    "Complete machine sanding from 80-grit to 600-grit micro-finish"
  ],
  skus: [
    {
      id: "teak-main-door-pu-polish",
      name: "Teak Main Door PU Polish & Weather Coating",
      price: "Starts at ₹1,500",
      fixedRate: "₹1,500",
      numericPrice: 1500,
      timeEstimate: "3 - 4 hours",
      warranty: "30 Days",
      rating: 4.93,
      reviewsCount: "1,740 reviews",
      bullets: [
        "Multi-stage machine sanding down to virgin teak grain (80 to 400 grit)",
        "Teak wood stain re-infusion to restore rich golden-brown luster",
        "Dual coat exterior Polyurethane (PU) with UV blockers against sun and rain"
      ],
      imageUrl: "/images/carpentry/teak-main-door-pu-polish.webp",
      description: "Complete sanding, wood stain matching, and dual coat exterior PU application to protect against sun and rain in Jubilee Hills, Banjara Hills, and Madhapur.",
      categoryTitle: "Wood Polishing",
      categorySlug: "wood-polishing-and-refurbishing"
    },
    {
      id: "dining-table-top-refurbishment",
      name: "6-Seater Dining Table Top Refurbishment",
      price: "Starts at ₹1,300",
      fixedRate: "₹1,300",
      numericPrice: 1300,
      timeEstimate: "2 - 3 hours",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "1,280 reviews",
      bullets: [
        "Removes white water rings, hot cup marks, and micro-scratches",
        "Applies heat and chemical-resistant Asian Paints Melamine clear coat",
        "Restores glass-smooth dining surface with matte or gloss finish"
      ],
      imageUrl: "/images/carpentry/dining-table-top-refurbishment.webp",
      description: "Remove surface stains, buff out micro-scratches, and seal with heat-resistant melamine coat for dining tables in Kondapur, Gachibowli, and Secunderabad.",
      categoryTitle: "Wood Polishing",
      categorySlug: "wood-polishing-and-refurbishing"
    },
    {
      id: "wood-scratch-dent-fill",
      name: "Wood Scratch & Dent Fill Touch-Up",
      price: "Starts at ₹500",
      fixedRate: "₹500",
      numericPrice: 500,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      rating: 4.82,
      reviewsCount: "940 reviews",
      bullets: [
        "Color-matched tinted epoxy wood putty fills deep pet scratches and gouges",
        "Grain line drawing to blend seamlessly with surrounding natural wood",
        "Localized clear coat feathering with zero visible patch lines"
      ],
      imageUrl: "/images/carpentry/wood-scratch-dent-fill.webp",
      description: "Apply color-matched wood putty, micro-sand, and touch up clear coat on furniture scuffs across Hyderabad flats.",
      categoryTitle: "Wood Polishing",
      categorySlug: "wood-polishing-and-refurbishing"
    },
    {
      id: "french-spirit-polish",
      name: "French Spirit Polish for Antique Teak",
      price: "Starts at ₹900",
      fixedRate: "₹900",
      numericPrice: 900,
      timeEstimate: "2 hours",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "860 reviews",
      bullets: [
        "Organic hand-rubbed shellac and spirit polish with lint-free cotton fad",
        "Builds deep, amber, 3D grain glow on ancestral rosewood and teak",
        "Completely free of toxic chemical spray fumes"
      ],
      imageUrl: "/images/carpentry/french-spirit-polish.webp",
      description: "Traditional hand-rubbed shellac and spirit polish to bring rich luster to rosewood & vintage teak in heritage Hyderabad homes.",
      categoryTitle: "Wood Polishing",
      categorySlug: "wood-polishing-and-refurbishing"
    },
    {
      id: "teak-mandir-pu-polish",
      name: "Teak Pooja Mandir Polish & Gold Accent Touch-up",
      price: "Starts at ₹799",
      fixedRate: "₹799",
      numericPrice: 799,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      rating: 4.94,
      reviewsCount: "980 reviews",
      bullets: [
        "Deep cleaning of carved kalasam, pillars, and pooja drawer faces",
        "Teak wood stain re-touching and protective clear lacquer sealing",
        "Gold leaf or metallic paint highlighting on intricate carvings"
      ],
      imageUrl: "/images/carpentry/teak-mandir-polish.webp",
      description: "Restoring natural glow and luster to wooden pooja mandaps, carved temple arches, and pooja drawers across Hyderabad residences.",
      categoryTitle: "Wood Polishing",
      categorySlug: "wood-polishing-and-refurbishing"
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does wood polish cost in Hyderabad?",
      answer: "Wood polishing in Hyderabad is priced per item: scratch and dent touch-up starts at ₹500, a teak pooja mandir polish at ₹799, French spirit polish for antique teak at ₹900, a 6-seater dining table top at ₹1,300 and a teak main door PU polish at ₹1,500. The ₹149 inspection fee is adjusted in your bill."
    },
    {
      question: "What is the cost of main door PU polish in Hyderabad?",
      answer: "Teak main door PU polish with weather coating in Hyderabad starts at ₹1,500 and takes about 3 to 4 hours. The price covers sanding, sealing and PU coats on one standard door; larger or carved doors are quoted after inspection."
    },
    {
      question: "How long does wood polishing take?",
      answer: "A scratch and dent touch-up takes about 45 minutes, a pooja mandir polish about 1 hour 30 minutes, French polish about 2 hours, a dining table top 2 to 3 hours and a main door PU polish 3 to 4 hours, plus drying time before normal use."
    },
    {
      question: "What is the difference between PU polish and Melamine polish?",
      answer: "Melamine is an indoor hard coat that resists everyday scratches and warm plates. PU (polyurethane) is a flexible polymer that withstands sunlight, rain and thermal expansion, which makes it the best choice for exterior main doors."
    },
    {
      question: "Can deep hot-vessel burn marks and water rings on dining tables be removed?",
      answer: "Yes. Our polishing craftsmen clean the blanched varnish, sand down to unburned wood, re-stain to match the original grain and seal with a heat-resistant lacquer."
    },
    {
      question: "How long does wood polish take to dry inside an apartment?",
      answer: "Melamine dries to the touch in 2 to 3 hours and fully cures in about 48 hours. PU finishes need 6 to 8 hours of drying in a well-ventilated room."
    }
  ]
};
