import type { ServiceCategory } from "../catalogTypes";

// 9. FURNITURE ASSEMBLY (Urban Company-style)
export const furnitureAssembly: ServiceCategory = {
  slug: "furniture-assembly",
  title: "Furniture Assembly, Bed & Wardrobe Installation",
  shortTitle: "Furniture Assembly",
  metaTitle: "Furniture Assembly in Hyderabad | Bed & Wardrobe Assembly",
  metaDescription: "Furniture assembly in Hyderabad from ₹199. Beds, wardrobes, dining & study tables from IKEA, Pepperfry & HomeTown assembled at home. Book a carpenter now.",
  iconName: "Package",
  startingPrice: "₹199",
  heroImage: "/images/hero/cat-assembly.webp",
  description: "Professional flat-pack and knock-down furniture assembly at your doorstep in Hyderabad. From single beds to 4-door wardrobes, modular study tables to extendable dining sets — our carpenters bring all tools, read every manual, and leave zero loose bolts.",
  highIntentKeywords: [
    "furniture assembly near me",
    "bed assembly hyderabad",
    "wardrobe assembly near me",
    "ikea furniture assembly hyderabad",
    "carpenter for furniture assembly hyderabad",
    "dining table assembly near me",
    "study table setup hyderabad",
    "bunk bed assembly near me hyderabad"
  ],
  features: [
    "All tool types included — Allen keys, power drill, torque wrench",
    "Manual reading & hardware sorting before starting",
    "Hydraulic storage bed mechanism fitting & calibration",
    "Sliding wardrobe track alignment & roller adjustment",
    "Zero damage guarantee to walls, floors & furniture finish"
  ],
  skus: [
    // ── WOODEN BED ──
    {
      id: "single-bed-assembly",
      name: "Single bed assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "3,812 reviews",
      optionsCount: 2,
      imageUrl: "/images/carpentry/single-bed-assembly.webp",
      description: "Single or twin bed frame assembly in Hyderabad — headboard bolting, centre support leg fitting, wooden slat alignment and anti-squeak rubber pad placement. Ideal for kids rooms and PG accommodations across Kondapur, Gachibowli, and Madhapur.",
      categoryTitle: "Wooden Bed",
      categorySlug: "furniture-assembly"
    },
    {
      id: "double-bed-assembly",
      name: "Double bed assembly",
      price: "Starts at ₹599",
      fixedRate: "₹599",
      numericPrice: 599,
      timeEstimate: "3 hrs",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "11,240 reviews",
      optionsCount: 2,
      imageUrl: "/images/carpentry/double-bed-assembly.webp",
      description: "Queen and king-size wooden double bed assembly in Hyderabad — all bolt connections torque-tightened, centre support legs levelled on tiles or marble, headboard plumb-aligned, slat platform gap-checked for mattress compatibility. Popular in 2BHK and 3BHK flats across Banjara Hills, Jubilee Hills, and Kukatpally.",
      categoryTitle: "Wooden Bed",
      categorySlug: "furniture-assembly"
    },
    {
      id: "hydraulic-bed-assembly",
      name: "Hydraulic bed assembly",
      price: "Starts at ₹1,299",
      fixedRate: "₹1,299",
      numericPrice: 1299,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.85,
      reviewsCount: "2,974 reviews",
      optionsCount: 2,
      bullets: [
        "Hydraulic piston mechanism fitting & pressure calibration",
        "Storage base box assembly with under-bed access"
      ],
      imageUrl: "/images/carpentry/hydraulic-bed-assembly.webp",
      description: "Hydraulic lift-up storage bed expert assembly in Hyderabad — metal base box, dual piston pair fitting, pressure-calibration so lid stays open hands-free, wooden slat platform, and headboard. Handles HomeTown, Pepperfry, Urban Ladder, and Durian hydraulic beds.",
      categoryTitle: "Wooden Bed",
      categorySlug: "furniture-assembly"
    },
    {
      id: "day-bed-assembly",
      name: "Day / Diwan bed assembly",
      price: "Starts at ₹549",
      fixedRate: "₹549",
      numericPrice: 549,
      timeEstimate: "1 hr 10 mins",
      warranty: "30 Days",
      rating: 4.79,
      reviewsCount: "427 reviews",
      optionsCount: 3,
      imageUrl: "/images/carpentry/day-bed-assembly.webp",
      description: "Day bed and diwan assembly in Hyderabad — flat wooden platform, bolster back-support rail, pull-out trundle drawer if present, and non-slip rubber leg feet. Commonly requested for balcony reading nooks and study rooms in Hyderabad apartments.",
      categoryTitle: "Wooden Bed",
      categorySlug: "furniture-assembly"
    },
    {
      id: "bunk-bed-assembly",
      name: "Loft / Bunk bed assembly",
      price: "₹929",
      fixedRate: "₹929",
      numericPrice: 929,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "561 reviews",
      imageUrl: "/images/carpentry/bunk-bed-assembly.webp",
      description: "Loft and bunk bed assembly in Hyderabad — upper and lower frame bolting, safety guardrail anchor point testing, integrated ladder rungs, and wall anti-tip bracket drilling on request. Popular for children rooms in gated communities across Miyapur, Bachupally, and Chandanagar.",
      categoryTitle: "Wooden Bed",
      categorySlug: "furniture-assembly"
    },
    // ── WARDROBE ASSEMBLY ──
    {
      id: "single-door-wardrobe-assembly",
      name: "Single door wardrobe assembly",
      price: "₹599",
      fixedRate: "₹599",
      numericPrice: 599,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "876 reviews",
      imageUrl: "/images/carpentry/single-door-wardrobe-assembly.webp",
      description: "Single-door hinged wardrobe assembly in Hyderabad — side panel dowel joining, back board slot-fitting, fixed and adjustable shelf placement, hanging rail bracket fixing, 3D-adjustable cup hinge mounting, and handle alignment. Ideal for 1BHK apartments in Ameerpet, SR Nagar, and Mehdipatnam.",
      categoryTitle: "Wardrobe",
      categorySlug: "furniture-assembly"
    },
    {
      id: "double-door-wardrobe-assembly",
      name: "Double door wardrobe assembly",
      price: "₹849",
      fixedRate: "₹849",
      numericPrice: 849,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "1,634 reviews",
      imageUrl: "/images/carpentry/double-door-wardrobe-assembly.webp",
      description: "Two-door wardrobe full assembly in Hyderabad — carcass panel joining, back panel fixing, internal shelf and hanging rail setup, soft-close hinge fitting with door gap equalization, mirror panel mounting if included, and handle placement. Standard for master bedrooms in Hyderabad 2BHK and 3BHK housing.",
      categoryTitle: "Wardrobe",
      categorySlug: "furniture-assembly"
    },
    {
      id: "three-door-wardrobe-assembly",
      name: "Three door wardrobe assembly",
      price: "₹949",
      fixedRate: "₹949",
      numericPrice: 949,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.81,
      reviewsCount: "2,891 reviews",
      imageUrl: "/images/carpentry/three-door-wardrobe-assembly.webp",
      description: "3-door wardrobe complete assembly in Hyderabad — full carcass construction, three hinged door mounting with soft-close cup hinges, internal drawer unit assembly, trouser hanging rail, top cornice fitting, and final door gap calibration. Handles Godrej, Spacewood, Zuari, and Nilkamal wardrobes.",
      categoryTitle: "Wardrobe",
      categorySlug: "furniture-assembly"
    },
    {
      id: "four-door-wardrobe-assembly",
      name: "Four door wardrobe assembly",
      price: "₹1,049",
      fixedRate: "₹1,049",
      numericPrice: 1049,
      timeEstimate: "3 hrs",
      warranty: "30 Days",
      rating: 4.79,
      reviewsCount: "1,473 reviews",
      imageUrl: "/images/carpentry/four-door-wardrobe-assembly.webp",
      description: "Large 4-door wardrobe expert assembly in Hyderabad — all panels joined and squared, four hinged or bi-fold doors with independent hinge adjustment, pull-out drawer assembly, adjustable shelf pin placement, and anti-tilt wall anchor drilling. Suited for luxury apartments in Jubilee Hills, Gachibowli, and Tellapur.",
      categoryTitle: "Wardrobe",
      categorySlug: "furniture-assembly"
    },
    {
      id: "sliding-door-wardrobe-assembly",
      name: "Sliding door wardrobe assembly",
      price: "₹799",
      fixedRate: "₹799",
      numericPrice: 799,
      timeEstimate: "3 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.81,
      reviewsCount: "934 reviews",
      bullets: [
        "Top & bottom track leveling for whisper-smooth glide",
        "Anti-jump door stopper fitting"
      ],
      imageUrl: "/images/carpentry/sliding-wardrobe-assembly.webp",
      description: "Sliding door wardrobe assembly in Hyderabad — aluminium top and bottom track installation, door panel hanging on nylon roller system, stopper clip fitting, soft-brush seal placement, and internal shelf and hanging rod setup. Handles 2-door and 3-door sliding units from HomeTown, Pepperfry, and Durian.",
      categoryTitle: "Wardrobe",
      categorySlug: "furniture-assembly"
    },
    // ── DINING & KITCHEN ──
    {
      id: "wooden-dining-table-assembly",
      name: "Wooden dining table assembly",
      price: "Starts at ₹349",
      fixedRate: "₹349",
      numericPrice: 349,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      rating: 4.85,
      reviewsCount: "1,847 reviews",
      optionsCount: 3,
      imageUrl: "/images/carpentry/dining-table-assembly.webp",
      description: "4 to 8-seater wooden dining table assembly in Hyderabad — tabletop and base frame bolting, tapered leg fitting with level bubble verification, anti-scratch floor pads, and wobble-test on marble, tile, or wooden floors. Covers HomeTown, Pepperfry, Urban Ladder, and IKEA dining table models.",
      categoryTitle: "Dining & Kitchen",
      categorySlug: "furniture-assembly"
    },
    {
      id: "extendable-dining-table-assembly",
      name: "Extendable dining table assembly",
      price: "Starts at ₹499",
      fixedRate: "₹499",
      numericPrice: 499,
      timeEstimate: "1 hr 15 mins",
      warranty: "30 Days",
      rating: 4.78,
      reviewsCount: "298 reviews",
      optionsCount: 2,
      imageUrl: "/images/carpentry/extendable-dining-table.webp",
      description: "Extendable butterfly-leaf dining table assembly in Hyderabad — central sliding mechanism fitting and smoothness check, leaf hinge alignment, rubber edge stopper installation, and leg leveling. Ideal for compact Hyderabad apartments where 4-seater expands to 8-seater for guests.",
      categoryTitle: "Dining & Kitchen",
      categorySlug: "furniture-assembly"
    },
    {
      id: "dining-chair-assembly",
      name: "Dining chair assembly",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      rating: 4.85,
      reviewsCount: "698 reviews",
      optionsCount: 2,
      imageUrl: "/images/carpentry/dining-chair-assembly.webp",
      description: "Dining chair assembly service in Hyderabad — backrest-to-seat joint bolting, all four leg socket tightening, rubber non-slip foot pad fitting, and structural stability check. Supports wooden, metal-legged, and upholstered dining chair models. Priced per chair.",
      categoryTitle: "Dining & Kitchen",
      categorySlug: "furniture-assembly"
    },
    {
      id: "dining-table-with-chair-assembly",
      name: "Dining table with chair assembly",
      price: "Starts at ₹699",
      fixedRate: "₹699",
      numericPrice: 699,
      timeEstimate: "55 mins",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "829 reviews",
      optionsCount: 4,
      bullets: [
        "Table + chairs assembled together as a set",
        "Final arrangement and level check included"
      ],
      imageUrl: "/images/carpentry/dining-set-assembly.webp",
      description: "Complete dining set assembly in Hyderabad — table base and top fixed, all chairs assembled and ergonomically aligned at equal height, final floor level verification. Best value when booking table plus 4 or 6 chairs together. Covers sets from Pepperfry, HomeTown, and IKEA.",
      categoryTitle: "Dining & Kitchen",
      categorySlug: "furniture-assembly"
    },
    {
      id: "utensil-rack-assembly",
      name: "Utensil rack assembly",
      price: "₹269",
      fixedRate: "₹269",
      numericPrice: 269,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      rating: 4.78,
      reviewsCount: "834 reviews",
      imageUrl: "/images/carpentry/utensil-rack-assembly.webp",
      description: "Kitchen utensil rack assembly and wall-mounting in Hyderabad — anchor point marking, concrete or drywall drilling, stainless steel wall plug insertion, rack bracket mounting, and 15 kg load test. Handles freestanding and wall-mounted utensil racks, dish drainers, and spice holder units.",
      categoryTitle: "Dining & Kitchen",
      categorySlug: "furniture-assembly"
    },
    {
      id: "bar-trolley-assembly",
      name: "Bar trolley assembly",
      price: "₹699",
      fixedRate: "₹699",
      numericPrice: 699,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "38 reviews",
      imageUrl: "/images/carpentry/bar-trolley-assembly.webp",
      description: "Bar trolley and wine cart assembly in Hyderabad — frame bolt tightening, glass holder rack fitting, tempered glass shelf placement, bottle holder rail mounting, and castor wheel locking mechanism check. Popular in premium residences in Banjara Hills, Jubilee Hills, and Hitech City.",
      categoryTitle: "Dining & Kitchen",
      categorySlug: "furniture-assembly"
    },
    // ── TABLES & CHAIRS ──
    {
      id: "study-table-assembly",
      name: "Study table assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "7,318 reviews",
      optionsCount: 3,
      imageUrl: "/images/carpentry/study-table-assembly.webp",
      description: "Study table and computer desk assembly in Hyderabad — desktop panel fixing, side pedestal drawer unit assembly, CPU tower holder mounting, cable management grommet installation, and leveling foot adjustment. Covers L-shaped, corner, and straight desk variants from Flipkart, Amazon, and Pepperfry brands.",
      categoryTitle: "Tables & Chairs",
      categorySlug: "furniture-assembly"
    },
    {
      id: "office-chair-assembly",
      name: "Office / Study chair assembly",
      price: "₹299",
      fixedRate: "₹299",
      numericPrice: 299,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "2,104 reviews",
      imageUrl: "/images/carpentry/office-chair-assembly.webp",
      description: "Ergonomic office and study chair assembly in Hyderabad — 5-star base snap fitting, pneumatic gas lift cylinder insertion, tilt mechanism lock setup, armrest height bracket assembly, backrest lumbar support tightening, and load test up to 120 kg. Handles gaming chairs, mesh back chairs, and executive chairs from Green Soul, Featherlite, and Quint.",
      categoryTitle: "Tables & Chairs",
      categorySlug: "furniture-assembly"
    },
    {
      id: "tv-unit-assembly",
      name: "TV unit / entertainment console assembly",
      price: "Starts at ₹499",
      fixedRate: "₹499",
      numericPrice: 499,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "3,621 reviews",
      optionsCount: 2,
      bullets: [
        "Wall-mounted floating unit or floor-standing unit",
        "Cable management channel fitting"
      ],
      imageUrl: "/images/carpentry/tv-unit-assembly.webp",
      description: "TV unit and entertainment console assembly in Hyderabad — side panel carcass, adjustable shelf fitting, back panel groove mounting, hinged or open door assembly, and optional wall anchor for anti-topple safety. Handles floor-standing and wall-floating TV units from Pepperfry, HomeTown, and Wakefit.",
      categoryTitle: "Tables & Chairs",
      categorySlug: "furniture-assembly"
    },
    {
      id: "bookshelf-assembly",
      name: "Bookshelf / Open shelf assembly",
      price: "Starts at ₹349",
      fixedRate: "₹349",
      numericPrice: 349,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "1,289 reviews",
      optionsCount: 2,
      imageUrl: "/images/carpentry/bookshelf-assembly.webp",
      description: "Bookshelf and open display unit assembly in Hyderabad — upright panel dowel joining, adjustable shelf pin placement, back panel slot fitting, and wall anti-tip anchor drilling. Handles 3-shelf, 5-shelf, and ladder-style bookracks from IKEA (KALLAX, BILLY), Pepperfry, and Wakefit.",
      categoryTitle: "Tables & Chairs",
      categorySlug: "furniture-assembly"
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does furniture assembly cost in Hyderabad?",
      answer: "Furniture assembly in Hyderabad starts at ₹199 for a dining chair and goes up to ₹1,299 for a hydraulic bed. Bed assembly starts at ₹449, wardrobe assembly at ₹599 and study table assembly at ₹449. The ₹149 inspection fee is adjusted in your final bill."
    },
    {
      question: "What is the bed assembly cost in Hyderabad?",
      answer: "Bed assembly in Hyderabad starts at ₹449 for a single bed, ₹549 for a day or diwan bed, ₹599 for a double bed, ₹929 for a loft or bunk bed and ₹1,299 for a hydraulic storage bed. Prices cover full assembly, levelling and hydraulic calibration where needed."
    },
    {
      question: "What is the wardrobe assembly cost in Hyderabad?",
      answer: "Wardrobe assembly in Hyderabad costs ₹599 for a single-door wardrobe, ₹799 for a sliding-door wardrobe, ₹849 for a double-door, ₹949 for a three-door and ₹1,049 for a four-door wardrobe. Assembly takes 2 to 3 hours 30 minutes depending on size and door type."
    },
    {
      question: "Do you bring your own tools for furniture assembly?",
      answer: "Yes. Our carpenters arrive with a full professional toolkit, including a power drill, torque wrench, hex key set, rubber mallet and spirit level, so you do not need to arrange any tools."
    },
    {
      question: "How long does a hydraulic bed assembly take?",
      answer: "A standard hydraulic lift-up bed takes around 2 hours. Our carpenter reads the manual, sorts all hardware and calibrates the hydraulic piston pressure so the bed stays up securely when opened."
    },
    {
      question: "Can you assemble IKEA, HomeTown, or Pepperfry furniture?",
      answer: "Yes. We assemble flat-pack and knock-down furniture from all major brands, including IKEA, HomeTown, Pepperfry, Urban Ladder, Durian and Godrej Interio."
    },
    {
      question: "What if parts are missing in my furniture box?",
      answer: "Our carpenter documents missing parts with photos and advises you to contact the brand for replacements. We charge only for the work completed."
    },
    {
      question: "Do you disassemble old furniture before assembling new?",
      answer: "Yes, disassembly is available as an add-on. Mention it while booking and the carpenter will quote the disassembly time separately."
    }
  ]
};
