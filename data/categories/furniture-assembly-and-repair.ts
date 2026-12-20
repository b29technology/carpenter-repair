import type { ServiceCategory } from "../catalogTypes";

// 6. FURNITURE REPAIR & BED FIXING
export const furnitureAssemblyAndRepair: ServiceCategory = {
  slug: "furniture-assembly-and-repair",
  title: "Furniture Repair – Bed, Sofa, Chair & Hydraulic Bed Repair",
  shortTitle: "Furniture & Bed",
  metaTitle: "Furniture Repair in Hyderabad | Bed, Sofa & Chair Repair",
  metaDescription: "Furniture repair in Hyderabad from ₹300. Hydraulic bed gas springs, sofa frames, sagging beds & loose dining chairs fixed at home. 30-day guarantee. Book now.",
  iconName: "Armchair",
  startingPrice: "₹300",
  heroImage: "/images/hero/cat-furniture-repair.webp",
  description: "From hydraulic storage beds that won't lift to creaking dining chairs, loose mortise joints, sagging bed bases and broken sofa frames, our craftsmen repair your existing furniture at home across Hyderabad.",
  highIntentKeywords: [
    "furniture repair near me",
    "furniture carpenter near me",
    "bed repair carpenter near me",
    "sofa repair carpenter near me",
    "hydraulic bed repair near me",
    "chair repair near me hyderabad",
    "furniture repair carpenters near me"
  ],
  features: [
    "Hydraulic bed lift gas spring replacement (up to 400N high-capacity pistons)",
    "Wooden cot and bed frame repair: loose bolts, cracked rails and squeaky joints",
    "Sofa wooden frame reinforcement and high-tension elastic webbing overhaul",
    "Bed base 18mm hardwood plywood slat reinforcement to prevent sagging",
    "Dining table and chair joint regluing, doweling, and structural leveling"
  ],
  skus: [
    {
      id: "hydraulic-bed-gas-spring",
      name: "Hydraulic Bed Gas Spring Lift Replacement",
      price: "Starts at ₹500",
      fixedRate: "₹500",
      numericPrice: 500,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "3,240 reviews",
      bullets: [
        "Replaces pair of pneumatic gas lift cylinders (250N to 400N capacity)",
        "Matched to heavy orthopedic king and queen mattresses",
        "Restores finger-light lifting and stable stay-open mechanism"
      ],
      imageUrl: "/images/carpentry/hydraulic-bed-gas-spring.webp",
      description: "Fit heavy-duty hydraulic gas struts (up to 400N) to effortlessly lift heavy orthopedic mattresses in Kondapur, Gachibowli, Miyapur, and Kukatpally.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair"
    },
    {
      id: "ikea-furniture-assembly",
      name: "Flat-Pack Furniture Assembly (IKEA / Pepperfry)",
      price: "Starts at ₹400",
      fixedRate: "₹400",
      numericPrice: 400,
      timeEstimate: "1 - 2 hours",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "4,100 reviews",
      bullets: [
        "Assembles wardrobes, study tables, bookshelves, and shoe cabinets",
        "Torque-limited screwdrivers prevent particle board core stripping",
        "Anti-tip wall anchoring included for safety"
      ],
      imageUrl: "/images/carpentry/ikea-furniture-repair.webp",
      description: "Expert assembly of wardrobes, study tables, bookshelves, and shoe cabinets following exact manual specs in Hitec City, Madhapur, and Jubilee Hills.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair"
    },
    {
      id: "sofa-frame-repair",
      name: "Sofa Wooden Frame & Base Webbing Repair",
      price: "Starts at ₹600",
      fixedRate: "₹600",
      numericPrice: 600,
      timeEstimate: "1.5 hours",
      warranty: "30 Days",
      rating: 4.81,
      reviewsCount: "1,720 reviews",
      bullets: [
        "Opens bottom dust cover, reinforces snapped sal-wood framework",
        "Replaces sagged elastic webbing with heavy-tension bands",
        "Tightens loose wooden sofa armrests and legs"
      ],
      imageUrl: "/images/carpentry/sofa-frame-repair.webp",
      description: "Open bottom dust cover, reinforce snapped sal-wood framework, and replace sagged elastic webbing for living room sofas in Hyderabad.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair"
    },
    {
      id: "bed-plywood-reinforcement",
      name: "Bed Bottom Plywood & Slat Reinforcement",
      price: "Starts at ₹350",
      fixedRate: "₹350",
      numericPrice: 350,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "2,480 reviews",
      bullets: [
        "Replaces cracked or bowing bed bottom ply with 18mm hardwood plywood",
        "Adds heavy center support beam and adjustable middle legs",
        "Eliminates mattress sagging and creaking noises completely"
      ],
      imageUrl: "/images/carpentry/bed-plywood-reinforcement.webp",
      description: "Replace cracked base ply with sturdy 18mm hardwood plywood to stop mattress sagging and bed squeaks in Secunderabad and Banjara Hills.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair"
    },
    {
      id: "dining-table-chair-joint",
      name: "Dining Table & Chair Joint Regluing",
      price: "Starts at ₹300",
      fixedRate: "₹300",
      numericPrice: 300,
      timeEstimate: "40 mins",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "1,550 reviews",
      bullets: [
        "Dismantles wobbly mortise & tenon joints, cleans out brittle legacy glue",
        "Injects high-tensile waterproof polyurethane wood adhesive",
        "Clamps under 200kg pressure with bar clamps for rock-solid stability"
      ],
      imageUrl: "/images/carpentry/dining-table-chair-joint.webp",
      description: "Dismantle loose mortise & tenon joints, apply industrial adhesive, and clamp for sturdy leveling on dining sets across Hyderabad.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair"
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "What is the hydraulic bed repair cost in Hyderabad?",
      answer: "Hydraulic bed repair in Hyderabad starts at ₹500 for gas spring lift replacement and takes about 45 minutes. The final cost depends on the strut rating your bed and mattress need, which we confirm before starting. The ₹149 inspection fee is adjusted in your final bill."
    },
    {
      question: "How much does sofa, bed or chair repair cost in Hyderabad?",
      answer: "Dining table and chair joint regluing in Hyderabad starts at ₹300, bed bottom plywood and slat reinforcement at ₹350, and sofa wooden frame and base webbing repair at ₹600. Material such as plywood or webbing is quoted before work begins, so you know the full price upfront."
    },
    {
      question: "How long does furniture repair take?",
      answer: "Most furniture repairs are finished in one visit. Dining table and chair joints take about 40 minutes, bed base reinforcement and hydraulic gas spring replacement about 45 minutes each, and sofa frame and webbing repair about 1.5 hours."
    },
    {
      question: "My bed's hydraulic lift won't stay open when lifted. Can you fix it?",
      answer: "Yes. The gas inside the hydraulic struts has leaked over time. We replace both struts with matching Newton-rated ones (250N to 400N) suited to your mattress weight, so the lid lifts easily and stays open."
    },
    {
      question: "Why does my wooden bed squeak loudly every time I move?",
      answer: "Beds squeak when centre support beams deflect or wooden slats rub against the side rails. We tighten the corner bolts, reinforce the centre legs and add rubber anti-squeak strips."
    },
    {
      question: "Can you repair a sagging bed base or broken sofa frame instead of replacing it?",
      answer: "Yes. Most sagging beds and broken sofa frames can be repaired. We replace thin bed bottoms with thick plywood and battens, and rebuild cracked sofa frame members and webbing, which usually costs far less than buying new furniture."
    }
  ]
};
