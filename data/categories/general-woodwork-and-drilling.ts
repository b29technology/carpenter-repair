import type { ServiceCategory } from "../catalogTypes";

// 7. GENERAL WOODWORK & DRILLING
export const generalWoodworkAndDrilling: ServiceCategory = {
  slug: "general-woodwork-and-drilling",
  title: "General Woodwork, Drilling & Wall Mounting",
  shortTitle: "General Drilling",
  metaTitle: "TV Wall Mounting & Drilling in Hyderabad | Carpenter",
  metaDescription: "Wall drilling in Hyderabad from ₹150, TV wall mount from ₹349. Curtain rods, cloth hangers & pooja mandir fitting, dust-free. Call or book a carpenter now.",
  iconName: "Hammer",
  startingPrice: "₹150",
  heroImage: "/images/hero/cat-drilling.webp",
  description: "Clean, dust-free precision drilling into reinforced concrete, brick, and AAC blocks using rotary hammer drills with vacuum collars across Hyderabad.",
  highIntentKeywords: [
    "carpenter for drilling near me",
    "curtain rod installation near me",
    "balcony cloth hanger fitting near me",
    "pooja mandir installation near me",
    "small carpenter near me",
    "carpenter handyman near me"
  ],
  features: [
    "Clean dust-collector rotary hammer drilling into concrete and block walls",
    "Precision laser-aligned single and double curtain rod & roller blind mounting",
    "Heavy pooja mandir wood/marble wall mounting with expandable steel anchors",
    "6-pipe ceiling cloth drying hanger installation in apartment balconies",
    "Safety rawlplug selection matching hollow blocks and solid masonry"
  ],
  skus: [
    {
      id: "precision-wall-drilling",
      name: "Precision Wall Drilling (per point / package)",
      price: "Starts at ₹150",
      fixedRate: "₹150",
      numericPrice: 150,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "4,820 reviews",
      bullets: [
        "Dust-free rotary hammer drilling with HEPA vacuum extractor attachment",
        "Includes heavy-gauge Fischer virgin nylon expansion plugs and screws",
        "Laser plumb check to prevent tilted holes"
      ],
      imageUrl: "/images/carpentry/precision-wall-drilling.webp",
      description: "Clean dust-free drilling into concrete, brick, or aerated block walls with heavy-load rawlplugs in Miyapur, Kondapur, and Gachibowli.",
      categoryTitle: "General Drilling",
      categorySlug: "general-woodwork-and-drilling"
    },
    {
      id: "curtain-rod-blinds",
      name: "Curtain Rod & Blinds Installation",
      price: "Starts at ₹200",
      fixedRate: "₹200",
      numericPrice: 200,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "3,400 reviews",
      bullets: [
        "Fits single/double curtain rods, motorized tracks, and roller/zebra blinds",
        "Laser leveling ensures 100% horizontal alignment above window lintels",
        "Heavy wall anchor plugs resist repeated curtain pulling strain"
      ],
      imageUrl: "/images/carpentry/curtain-rod-blinds.webp",
      description: "Fit single/double curtain rods and roller blinds straight and sturdy with level verification across Hyderabad high-rise apartments.",
      categoryTitle: "General Drilling",
      categorySlug: "general-woodwork-and-drilling"
    },
    {
      id: "pooja-mandir-mounting",
      name: "Pooja Mandir Wall Mounting",
      price: "Starts at ₹400",
      fixedRate: "₹400",
      numericPrice: 400,
      timeEstimate: "40 mins",
      warranty: "30 Days",
      rating: 4.93,
      reviewsCount: "1,650 reviews",
      bullets: [
        "Mounts heavy solid teak, rosewood, or marble pooja mandapams",
        "High-tensile steel expansion anchor bolts rated for 60kg+ load",
        "Perfect horizontal leveling aligned with room Vastu orientation"
      ],
      imageUrl: "/images/carpentry/pooja-mandir-mounting.webp",
      description: "Mount heavy wooden or marble pooja mandapams with high-tensile metal anchor fasteners in Kukatpally, Manikonda, and Banjara Hills.",
      categoryTitle: "General Drilling",
      categorySlug: "general-woodwork-and-drilling"
    },
    {
      id: "balcony-cloth-hanger",
      name: "Balcony Ceiling Cloth Hanger Fitting",
      price: "Starts at ₹350",
      fixedRate: "₹350",
      numericPrice: 350,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "2,430 reviews",
      bullets: [
        "6-pipe pulley-operated ceiling cloth drying hanger installation",
        "Stainless steel ceiling anchors and heavy brass pulley wheels",
        "Smooth nylon rope threading with anti-slip wall cleat"
      ],
      imageUrl: "/images/carpentry/balcony-cloth-hanger.webp",
      description: "6-pipe pulley-operated ceiling cloth drying hanger installation with brass pulleys and nylon cords in apartment balconies across Hyderabad.",
      categoryTitle: "General Drilling",
      categorySlug: "general-woodwork-and-drilling"
    },
    {
      id: "tv-wall-mount-installation",
      name: "TV Wall Mount Bracket Installation (Up to 75)",
      price: "Starts at ₹349",
      fixedRate: "₹349",
      numericPrice: 349,
      timeEstimate: "35 mins",
      warranty: "30 Days",
      rating: 4.91,
      reviewsCount: "2,890 reviews",
      bullets: [
        "Fixed, tilting, or full-motion swivel bracket mounting into concrete shear wall",
        "Laser-level horizontal alignment with safety lock-screw fastening",
        "Tested to support LED/OLED screens up to 45kg safely"
      ],
      imageUrl: "/images/carpentry/tv-wall-mount-install.webp",
      description: "Precision laser-aligned wall bracket installation for 32-inch to 75-inch smart TVs into concrete and brick walls across Hyderabad flats.",
      categoryTitle: "General Drilling",
      categorySlug: "general-woodwork-and-drilling"
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "What are the charges for TV wall mounting in Hyderabad?",
      answer: "TV wall mount bracket installation in Hyderabad starts at ₹349 for TVs up to 75 inches and takes about 35 minutes. That includes marking, drilling, anchoring and levelling the bracket. The ₹149 inspection fee is adjusted in your final bill if you go ahead."
    },
    {
      question: "How much does curtain rod or wall drilling work cost in Hyderabad?",
      answer: "Precision wall drilling in Hyderabad starts at ₹150 and curtain rod or blinds installation at ₹200. A balcony ceiling cloth hanger starts at ₹350 and pooja mandir wall mounting at ₹400. Wall plugs and screws suited to your wall are included in the visit."
    },
    {
      question: "How long does drilling and mounting work take?",
      answer: "Wall drilling takes about 20 minutes, curtain rods or blinds about 30 minutes, a TV wall mount about 35 minutes, pooja mandir mounting about 40 minutes and a balcony cloth hanger about 45 minutes, including dust clean-up."
    },
    {
      question: "Do you bring your own hammer drills and wall fasteners?",
      answer: "Yes. Our carpenters arrive with professional rotary power drills, a range of wall plugs (nylon, and metal butterfly toggles for drywall) and screws."
    },
    {
      question: "Can you drill into concrete ceiling beams safely for balcony cloth dryers?",
      answer: "Yes. We use masonry SDS drill bits with precise depth stops to anchor ceiling hooks without hitting the internal steel bars."
    },
    {
      question: "Will concrete dust get on my bed, carpet, or sofa?",
      answer: "No. Our drills use vacuum dust extraction shrouds that capture most of the dust right at the drill point, and we clean up before leaving."
    }
  ]
};
