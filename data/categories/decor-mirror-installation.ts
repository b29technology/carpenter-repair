import type { ServiceCategory } from "../catalogTypes";

// 3. DÉCOR & MIRROR
export const decorMirrorInstallation: ServiceCategory = {
  slug: "decor-mirror-installation",
  title: "Décor, Wall Hangings & Mirror Fitting Services",
  shortTitle: "Décor & Mirror",
  metaTitle: "Mirror Installation in Hyderabad | Wall Decor Fitting",
  metaDescription: "Mirror installation in Hyderabad from ₹150; wall art, clocks & photo frames from ₹100. Laser-levelled, tile-safe drilling. 30-day guarantee. Book a carpenter.",
  iconName: "Maximize2",
  startingPrice: "₹100",
  heroImage: "/images/hero/cat-decor.webp",
  description: "Hang your artwork, heavy vanity mirrors, photo frames, and ceiling swings securely with laser-guided precision and specialized porcelain tile drill bits across Hyderabad homes.",
  highIntentKeywords: [
    "mirror installation carpenter near me",
    "carpenter for wall hanging near me",
    "photo frame hanging near me",
    "ceiling hook installation hyderabad",
    "wall decor carpenter hyderabad",
    "mirror fitting near me"
  ],
  features: [
    "Laser level-aligned hanging for photo frame galleries and clocks",
    "Porcelain and marble tile dust-free diamond-tip rotary drilling",
    "Heavy vanity mirror mounting with rubber dampening spacers",
    "Reinforced ceiling anchor fasteners for swings (jhula) and hanging planters",
    "Invisible wall anchors for minimalist floating art pieces"
  ],
  skus: [
    {
      id: "combo-decor-installation",
      name: "Combo for decor installation",
      price: "Starts at ₹100",
      fixedRate: "₹100",
      numericPrice: 100,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "4,260 reviews",
      isPackage: true,
      bullets: [
        "Precision laser alignment for multiple frames, wall hangings, and decorative mirrors",
        "Dust-free masonry drilling with industrial heavy-load wall anchors",
        "Covers up to 3 decorative items in a single rapid visit"
      ],
      imageUrl: "/images/carpentry/decor-combo.webp",
      description: "Multi-point precision hanging for wall decor, family galleries, and decorative pieces in Kondapur, Gachibowli, Miyapur, and Banjara Hills.",
      categoryTitle: "Décor & Mirror",
      categorySlug: "decor-mirror-installation"
    },
    {
      id: "decor-installation-small",
      name: "Décor installation (Small)",
      price: "Starts at ₹100",
      fixedRate: "₹100",
      numericPrice: 100,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "3,180 reviews",
      optionsCount: 8,
      bullets: [
        "For item sizes upto 8 x 8 inch",
        "Items such as photo frames, clocks, key holder etc.",
        "Includes heavy nylon rawlplug and brass screw"
      ],
      imageUrl: "/images/carpentry/decor-small.webp",
      description: "Mounting small wall clocks, picture frames, key hangers, and small display accents with laser-leveled accuracy across Hyderabad flats.",
      categoryTitle: "Décor & Mirror",
      categorySlug: "decor-mirror-installation"
    },
    {
      id: "decor-installation-large",
      name: "Décor installation (Large)",
      price: "Starts at ₹150",
      fixedRate: "₹150",
      numericPrice: 150,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "2,540 reviews",
      optionsCount: 8,
      bullets: [
        "For item sizes more than 8 x 8 inch",
        "Includes items such as large canvas, decorative wall panels, oversized clocks",
        "Dual heavy anchor points to prevent tilting over time"
      ],
      imageUrl: "/images/carpentry/decor-large.webp",
      description: "Secure heavy wall mounting for canvas artwork, oversized clocks, metallic wall art, and wall accents in Jubilee Hills, Madhapur, and Manikonda.",
      categoryTitle: "Décor & Mirror",
      categorySlug: "decor-mirror-installation"
    },
    {
      id: "mirror-installation",
      name: "Mirror installation",
      price: "Starts at ₹150",
      fixedRate: "₹150",
      numericPrice: 150,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "2,820 reviews",
      optionsCount: 2,
      bullets: [
        "Porcelain and ceramic tiles drilled with water-cooled diamond spear bits (zero cracks)",
        "Level-calibrated mounting with rubber safety vibration spacers",
        "Supports heavy vanity mirrors up to 25kg"
      ],
      imageUrl: "/images/carpentry/mirror-installation.webp",
      description: "Bathroom vanity, washbasin, and bedroom dressing mirror mounting with specialized non-crack tile drills across Hyderabad.",
      categoryTitle: "Décor & Mirror",
      categorySlug: "decor-mirror-installation"
    },
    {
      id: "ceiling-hook-fastener",
      name: "Ceiling Hook/Fastener Installation",
      price: "₹100",
      fixedRate: "₹100",
      numericPrice: 100,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "1,350 reviews",
      bullets: [
        "For hanging lights, ceiling cloth hangers, planters, swings, etc.",
        "Anchored securely into reinforced concrete ceiling slabs with anchor bolts",
        "Proof-tested for 150kg+ dynamic load capacity"
      ],
      imageUrl: "/images/carpentry/ceiling-hook.webp",
      description: "Heavy anchor fastening for ceiling swings (jhula), pendant lights, hanging planters, and ceiling drying racks in apartment balconies across Hyderabad.",
      categoryTitle: "Décor & Mirror",
      categorySlug: "decor-mirror-installation"
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "What is the mirror installation cost in Hyderabad?",
      answer: "Mirror installation in Hyderabad starts at ₹150, including marking, tile-safe drilling, anchors and levelling. Small decor items such as photo frames start at ₹100. Most mirrors are fixed in about 15 minutes, and the ₹149 inspection fee is adjusted in your final bill if you go ahead."
    },
    {
      question: "How much does it cost to hang wall art, clocks or photo frames in Hyderabad?",
      answer: "Hanging small decor such as photo frames, clocks and key holders starts at ₹100, and large decor items start at ₹150. A ceiling hook or fastener installation for plants or swings starts at ₹100. A combo decor installation visit also starts at ₹100."
    },
    {
      question: "How long does decor or mirror installation take?",
      answer: "Most decor jobs take 10 to 20 minutes per item. Small frames and combo decor take about 10 minutes, large decor and mirrors about 15 minutes, and a ceiling hook or fastener about 20 minutes, including drilling, anchoring and levelling."
    },
    {
      question: "Will drilling crack my expensive bathroom porcelain or Italian tiles?",
      answer: "No. Our carpenters use non-percussive rotary drills with water-cooled diamond bits, which pierce the tile glaze smoothly without causing hairline fractures."
    },
    {
      question: "Can you install an indoor wooden swing (jhula) on the ceiling?",
      answer: "Yes, we install heavy-duty 10mm-12mm stainless steel anchor through-bolts into solid concrete slabs, tested to support over 200 kg safely."
    },
    {
      question: "Do your carpenters clean up concrete dust after drilling?",
      answer: "Yes. Our drills have vacuum extractor collars that trap most of the dust right at the drill point, and the carpenter cleans the area before leaving."
    }
  ]
};
