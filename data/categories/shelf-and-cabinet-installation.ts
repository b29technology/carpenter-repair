import type { ServiceCategory } from "../catalogTypes";

// 4. SHELF & CABINET
export const shelfAndCabinetInstallation: ServiceCategory = {
  slug: "shelf-and-cabinet-installation",
  title: "Shelf, TV Console & Wall Cabinet Installation",
  shortTitle: "Shelf & Cabinet",
  metaTitle: "Shelf Installation in Hyderabad | TV Unit & Wall Cabinets",
  metaDescription: "Shelf installation in Hyderabad from ₹100. Floating shelves, wall cabinets, TV unit & microwave bracket mounting by carpenters. Book a doorstep visit now.",
  iconName: "LayoutGrid",
  startingPrice: "₹100",
  heroImage: "/images/hero/cat-shelf.webp",
  description: "Maximize your vertical storage with perfectly leveled floating wall shelves, modular display cabinets, and sleek floating TV entertainment centers across Hyderabad.",
  highIntentKeywords: [
    "carpenter to build shelves near me",
    "shelf installation carpenter near me",
    "tv unit mounting hyderabad",
    "wall cabinet carpenter near me",
    "floating shelf installation near me"
  ],
  features: [
    "Concealed heavy metal rod brackets for minimalist floating wood shelves",
    "Multi-point laser leveled TV console and backdrop panel assembly",
    "Overhead bathroom medicine box and kitchen wall unit anchor mounting",
    "Wire pathway concealment inside wooden ducts and conduits",
    "Corner bookshelf and pooja shelf mounting"
  ],
  skus: [
    {
      id: "combo-shelves-cabinets",
      name: "Combo for shelves & cabinets",
      price: "Starts at ₹100",
      fixedRate: "₹100",
      numericPrice: 100,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "3,150 reviews",
      isPackage: true,
      bullets: [
        "Multi-point laser alignment for wall shelves and small wall-hung cabinets",
        "Includes heavy-duty nylon expansion anchors and level check"
      ],
      imageUrl: "/images/carpentry/cupboard-combo.webp",
      description: "Integrated mounting combo for wall display shelves, utility racks, and overhead units in Kondapur, Gachibowli, and Miyapur.",
      categoryTitle: "Shelf & Cabinet",
      categorySlug: "shelf-and-cabinet-installation"
    },
    {
      id: "shelf-installation",
      name: "Shelf installation (Wall / Corner)",
      price: "Starts at ₹100",
      fixedRate: "₹100",
      numericPrice: 100,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "2,740 reviews",
      optionsCount: 6,
      bullets: [
        "Fits floating shelves, corner brackets, and utility racks",
        "Concealed bracket rods with 1.5° upward anti-sag angle",
        "Tested to support heavy books and decorative planters"
      ],
      imageUrl: "/images/carpentry/shelf-installation.webp",
      description: "Mounting wooden, glass, and metal wall shelves with concealed heavy steel brackets across Hyderabad living rooms and bedrooms.",
      categoryTitle: "Shelf & Cabinet",
      categorySlug: "shelf-and-cabinet-installation"
    },
    {
      id: "wall-cabinet-assembly-installation",
      name: "Wall Cabinet Assembly & Mounting",
      price: "Starts at ₹350",
      fixedRate: "₹350",
      numericPrice: 350,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      rating: 4.85,
      reviewsCount: "1,980 reviews",
      bullets: [
        "Secure hanging for overhead kitchen cabinets and bathroom vanities",
        "Anchored into concrete or brick using heavy coach lag screws",
        "Door shutter alignment and magnetic catch calibration"
      ],
      imageUrl: "/images/carpentry/wall-cabinet-install.webp",
      description: "Sturdy wall hanging for overhead modular kitchen cabinets, bathroom medicine cabinets, and wooden utility boxes across Hyderabad.",
      categoryTitle: "Shelf & Cabinet",
      categorySlug: "shelf-and-cabinet-installation"
    },
    {
      id: "tv-unit-mounting",
      name: "TV Unit & Console Wall Mounting",
      price: "Starts at ₹450",
      fixedRate: "₹450",
      numericPrice: 450,
      timeEstimate: "1 hour",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "3,420 reviews",
      bullets: [
        "Laser-level mounting of floating TV consoles up to 75 inches",
        "Concealed wire routing grommet cutting for power and HDMI cords",
        "Heavy anchor bolt fixing tested for 50kg+ dynamic load"
      ],
      imageUrl: "/images/carpentry/tv-unit-mounting.webp",
      description: "Mounting modular TV consoles, entertainment backdrops, and floating media units with hidden cable routing in Hitec City, Madhapur, and Tellapur.",
      categoryTitle: "Shelf & Cabinet",
      categorySlug: "shelf-and-cabinet-installation"
    },
    {
      id: "floating-wall-shelf",
      name: "Concealed Floating Wall Shelf Installation",
      price: "Starts at ₹200",
      fixedRate: "₹200",
      numericPrice: 200,
      timeEstimate: "25 mins",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "2,190 reviews",
      bullets: [
        "Concealed solid steel rod anchoring directly into masonry",
        "Zero visible brackets for sleek minimalist modern aesthetic",
        "Upward camber calibration to prevent sag under heavy book loads"
      ],
      imageUrl: "/images/carpentry/floating-wall-shelf.webp",
      description: "Precision installation of minimalist floating wall shelves using internal concealed steel support rods across Hyderabad residences.",
      categoryTitle: "Shelf & Cabinet",
      categorySlug: "shelf-and-cabinet-installation"
    },
    {
      id: "microwave-bracket-installation",
      name: "Microwave Oven Wall Bracket Mounting",
      price: "Starts at ₹249",
      fixedRate: "₹249",
      numericPrice: 249,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "1,480 reviews",
      bullets: [
        "Heavy 2mm triangular gusset steel brackets anchored into masonry",
        "Laser-aligned horizontal tray arms with vibration dampeners",
        "Rated to support convection microwaves up to 35kg"
      ],
      imageUrl: "/images/carpentry/microwave-bracket-install.webp",
      description: "Heavy-duty microwave oven wall bracket mounting for modular kitchens. Frees up kitchen counter space safely across Hyderabad apartments.",
      categoryTitle: "Shelf & Cabinet",
      categorySlug: "shelf-and-cabinet-installation"
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does shelf installation cost in Hyderabad?",
      answer: "Shelf installation in Hyderabad starts at ₹100 for a wall or corner shelf and ₹200 for a concealed floating wall shelf. Wall cabinet assembly and mounting starts at ₹350. The ₹149 inspection fee is adjusted in your final bill, and all mounting hardware suited to your wall type is used."
    },
    {
      question: "What are the charges for TV unit wall mounting in Hyderabad?",
      answer: "TV unit and console wall mounting in Hyderabad starts at ₹450 and takes about 1 hour, including levelling, anchoring and cable planning. A microwave oven wall bracket starts at ₹249. Both are fixed with anchors chosen for concrete, brick or AAC block walls."
    },
    {
      question: "How long does shelf or cabinet installation take?",
      answer: "A simple wall or corner shelf takes about 10 minutes, a floating shelf about 25 minutes, a microwave bracket about 30 minutes, a wall cabinet about 45 minutes and a TV unit or console about 1 hour, including drilling, levelling and clean-up."
    },
    {
      question: "How much weight can a floating wall shelf hold?",
      answer: "A standard 3-foot floating shelf mounted into solid concrete or red brick with our concealed steel rods safely holds 25 to 35 kg of evenly distributed books and decor."
    },
    {
      question: "Can you conceal TV cables behind a wooden wall panel?",
      answer: "Yes. Our carpenters cut clean wire pass-through grommets and build hidden cable chases so no wires remain visible."
    },
    {
      question: "Can you mount shelves onto hollow AAC fly ash block walls?",
      answer: "Yes. Standard rawl plugs pull out of AAC blocks, so we use cavity anchors and metal toggle bolts that expand inside the block voids."
    }
  ]
};
