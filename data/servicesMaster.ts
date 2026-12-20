/**
 * Master Carpentry Services & SKU Database - Hyderabad
 * Built for Local Craftsman Authority, High-Converting Booking Flows & Transparent Rounded Pricing.
 * 
 * Pricing Standard: Clean, rounded Indian currency amounts (₹100, ₹150, ₹200, ₹250, ₹300, ₹350, ₹400, ₹450, ₹500, etc.)
 * Local Image Assets: Served locally from /images/carpentry/*.webp
 * Realistic Reviews: Verified local Hyderabad booking counts.
 */

export interface ServiceSku {
  id: string;
  name: string;
  price: string;
  fixedRate: string;
  numericPrice: number;
  timeEstimate: string;
  warranty: string;
  rating: number;
  reviewsCount: string;
  isPackage?: boolean;
  optionsCount?: number;
  bullets?: string[];
  imageUrl: string;
  description: string;
  categoryTitle: string;
  categorySlug: string;
}

export interface ServiceCategory {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  iconName: string;
  startingPrice: string;
  description: string;
  heroImage: string;
  highIntentKeywords: string[];
  features: string[];
  skus: ServiceSku[];
  subServices: ServiceSku[]; // Backward compatibility alias
  faqs: { question: string; answer: string }[];
}

export const CARPENTER_SERVICES_MASTER: ServiceCategory[] = [
// 1. WOODEN DOOR
  {
    slug: "door-repair-and-installation",
    title: "Wooden Door Repair, Fitting & Lock Installation",
    shortTitle: "Wooden Door",
    metaTitle: "Door Repair in Hyderabad | Door Carpenter Near Me",
    metaDescription: "Door repair in Hyderabad from ₹100: swollen door planing, hinge & lock fixing, sliding door rollers, new door fitting. 30-day guarantee. Book a carpenter now.",
    iconName: "DoorOpen",
    startingPrice: "₹100",
    heroImage: "/images/carpentry/wooden-door-combo.webp",
    description: "Whether your wooden main door scrapes the tile flooring during monsoon, the mortise lock latch is jammed, or you need heavy sliding door rollers replaced, our certified Hyderabad carpenters arrive in 30 minutes with genuine replacement hardware.",
    highIntentKeywords: [
      "door carpenter near me",
      "carpenter near me for door repair",
      "carpenter door repair near me",
      "door fitting carpenter near me",
      "wooden door carpenter near me",
      "door lock repair near me",
      "sliding door repair hyderabad",
      "carpenter to hang doors near me"
    ],
    features: [
      "Swollen door planing & bottom tile scrape elimination using Stanley micro-planes",
      "Godrej, Europa, Yale mechanical & biometric smart lock fitting with zero veneer damage",
      "Heavy stainless steel & brass hinge replacement with hardwood dowel cavity plugging",
      "Sliding door brass track leveling & nylon ball-bearing roller replacement",
      "Overhead hydraulic door closer installation & closing speed calibration"
    ],
    skus: [
      {
        id: "combo-wooden-door",
        name: "Combo for wooden door",
        price: "Starts at ₹1,000",
        fixedRate: "₹1,000",
        numericPrice: 1000,
        timeEstimate: "2 hrs 30 mins",
        warranty: "30 Days",
        rating: 4.88,
        reviewsCount: "3,840 reviews",
        isPackage: true,
        bullets: [
          "Complete multi-point overhaul for noisy, sticking, or misaligned wooden doors",
          "Includes planing, lock servicing, hinge alignment, and rubber buffer install",
          "Compatible with solid teak, flush doors, and heavy entrance doors across Hyderabad"
        ],
        imageUrl: "/images/carpentry/wooden-door-combo.webp",
        description: "All-in-one overhaul for wooden main and bedroom doors across Hyderabad homes. Includes bottom clearance planing, strike plate realignment, hinge tightening with hardwood dowels, and noise-dampening buffers in Miyapur, Kukatpally, and Kondapur.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "door-repair",
        name: "Door repair",
        price: "Starts at ₹100",
        fixedRate: "₹100",
        numericPrice: 100,
        timeEstimate: "15 mins",
        warranty: "30 Days",
        rating: 4.85,
        reviewsCount: "4,215 reviews",
        optionsCount: 7,
        bullets: [
          "Eliminates door scraping against vitrified floor tiles with precision hand plane",
          "Hinge screw re-anchoring into masonry door frame with structural wood anchors",
          "Latch alignment so the door closes smoothly with a light finger push"
        ],
        imageUrl: "/images/carpentry/door-repair.webp",
        description: "Fast doorstep fix for door scraping, creaking sounds, latch misalignment, or minor wooden shutter adjustments across high-rise apartments in Gachibowli, Hitec City, and Madhapur.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "new-door-installation",
        name: "New door installation",
        price: "Starts at ₹1,000",
        fixedRate: "₹1,000",
        numericPrice: 1000,
        timeEstimate: "2 hrs 30 mins",
        warranty: "30 Days",
        rating: 4.82,
        reviewsCount: "1,640 reviews",
        optionsCount: 2,
        bullets: [
          "Complete frame sizing, mortise chiseling, and plumb line alignment",
          "Installation of 3 to 4 heavy-duty Grade 304 stainless steel ball-bearing hinges",
          "Lock pocket routing and handles/tower bolt installation"
        ],
        imageUrl: "/images/carpentry/new-door-install.webp",
        description: "Complete frame fitting, mortise chiseling, hinge mounting, and flush/teak door hanging for newly renovated flats and independent villas across Jubilee Hills, Banjara Hills, and Manikonda.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "door-locks-latches-repair",
        name: "Door locks & latches repair",
        price: "Starts at ₹100",
        fixedRate: "₹100",
        numericPrice: 100,
        timeEstimate: "15 mins",
        warranty: "30 Days",
        rating: 4.86,
        reviewsCount: "2,890 reviews",
        optionsCount: 3,
        bullets: [
          "Fixes jammed mortise locks, sticky key rotation, and loose strike plates",
          "Tower bolt, aldrop, and night latch realignments",
          "Lubrication with graphite anti-friction powder for long-lasting smoothness"
        ],
        imageUrl: "/images/carpentry/door-locks-latches.webp",
        description: "Quick repair of jammed mortise locks, sticky key cylinders, and displaced strike plates on Godrej, Europa, and Yale locks in Secunderabad, Begumpet, and Ameerpet homes.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "door-lock-replace-install",
        name: "Door lock replace & install",
        price: "Starts at ₹300",
        fixedRate: "₹300",
        numericPrice: 300,
        timeEstimate: "45 mins",
        warranty: "30 Days",
        rating: 4.87,
        reviewsCount: "3,120 reviews",
        optionsCount: 4,
        bullets: [
          "Fits standard mechanical, rim locks, and biometric digital smart door locks",
          "Chisels precision cavities without chipping expensive surface veneer or laminate",
          "Includes deadbolt testing and duplicate key verification"
        ],
        imageUrl: "/images/carpentry/door-lock-replace.webp",
        description: "Professional replacement and installation of high-security Godrej, Europa 14-pin dimple key, Yale, and smart biometric locks for main doors across Tellapur, Nallagandla, and Financial District.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "door-hinges-repair-replacement",
        name: "Door hinges repair & replacement",
        price: "Starts at ₹100",
        fixedRate: "₹100",
        numericPrice: 100,
        timeEstimate: "15 mins",
        warranty: "30 Days",
        rating: 4.84,
        reviewsCount: "2,380 reviews",
        optionsCount: 2,
        bullets: [
          "Solves door sagging by replacing worn brass or rusted steel butt hinges",
          "Uses 3-inch high-tensile screws driven deep into structural brick/masonry",
          "Hardwood dowel plugging to reinforce stripped screw pockets"
        ],
        imageUrl: "/images/carpentry/door-hinges.webp",
        description: "Replacing worn-out butt hinges with 4-inch Grade 304 stainless steel ball-bearing hinges to eliminate door sagging and squeaking in KPHB Colony, Pragathi Nagar, and Nizampet.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "door-accessories-mesh-installation",
        name: "Door accessories & mesh installation",
        price: "Starts at ₹100",
        fixedRate: "₹100",
        numericPrice: 100,
        timeEstimate: "15 mins",
        warranty: "30 Days",
        rating: 4.83,
        reviewsCount: "1,940 reviews",
        optionsCount: 6,
        bullets: [
          "Mounts door viewers (peep holes), magnetic door stoppers, and security chains",
          "Stainless steel mosquito mesh wooden frame fitting for balcony doors",
          "Heavy-duty rubber weatherstrip seal on bottom edge to block dust & insects"
        ],
        imageUrl: "/images/carpentry/door-mesh-accessories.webp",
        description: "Fitting brass magnetic door catches, wide-angle peep holes, draft stoppers, and insect protection mesh frames on balcony and entrance doors across Hyderabad.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "swollen-door-planing",
        name: "Swollen Door Planing & Floor Scrape Fix",
        price: "Starts at ₹150",
        fixedRate: "₹150",
        numericPrice: 150,
        timeEstimate: "20 mins",
        warranty: "30 Days",
        rating: 4.89,
        reviewsCount: "2,650 reviews",
        bullets: [
          "Removes 2-4mm excess timber from bottom or side edges with micro-adjust plane",
          "Seals planed timber edge with moisture-resistant polyurethane coat",
          "Guarantees 5mm clearance over vitrified and Italian marble tiles"
        ],
        imageUrl: "/images/carpentry/swollen-door-planing.webp",
        description: "Precision planing with Stanley block planes to shave swollen, sticking bathroom and bedroom wooden doors during Hyderabad monsoons, preventing costly floor scratch damage.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "sliding-door-wheel-track",
        name: "Sliding Door Wheel & Track Servicing",
        price: "Starts at ₹250",
        fixedRate: "₹250",
        numericPrice: 250,
        timeEstimate: "35 mins",
        warranty: "30 Days",
        rating: 4.86,
        reviewsCount: "1,780 reviews",
        bullets: [
          "Replaces broken nylon wheels with heavy-duty tandem steel ball-bearing rollers",
          "Cleans, degreases, and realigns top and bottom aluminum tracking channels",
          "Restores finger-tip smooth gliding with zero track derailment"
        ],
        imageUrl: "/images/carpentry/sliding-door-track.webp",
        description: "Heavy sliding balcony glass and wooden door roller replacement. We install 80kg-rated tandem nylon/steel ball-bearing carriages and level deformed tracks across Hyderabad high-rises.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      },
      {
        id: "hydraulic-door-closer",
        name: "Hydraulic Door Closer Installation & Calibration",
        price: "Starts at ₹300",
        fixedRate: "₹300",
        numericPrice: 300,
        timeEstimate: "30 mins",
        warranty: "30 Days",
        rating: 4.85,
        reviewsCount: "1,490 reviews",
        bullets: [
          "Installs Godrej, Dorma, or Ozone hydraulic surface door closers",
          "Adjusts dual-valve sweep speed and latching speed for silent closure",
          "Prevents door slamming from sudden wind gusts in high-rise balconies"
        ],
        imageUrl: "/images/carpentry/hydraulic-door-closer.webp",
        description: "Installation and hydraulic valve calibration for commercial and residential overhead door closers. Ensures controlled, soft closure without frame vibration across Hyderabad properties.",
        categoryTitle: "Wooden Door",
        categorySlug: "door-repair-and-installation"
      }
    ],
    get subServices() {
      return this.skus;
    },
    faqs: [
      {
        question: "How much does door repair cost in Hyderabad?",
        answer: "Door repair in Hyderabad starts at ₹100 for hinge, latch or minor shutter fixes, ₹150 for swollen door planing and ₹250 for sliding door wheel and track servicing. A complete wooden door combo or new door installation starts at ₹1,000. The ₹149 inspection fee is adjusted in your final bill."
      },
      {
        question: "What is the door lock replacement cost in Hyderabad?",
        answer: "Door lock replacement and installation in Hyderabad starts at ₹300, while repairing an existing lock or latch starts at ₹100. Most lock jobs take 15 to 45 minutes. The lock itself is charged separately, or you can supply your own lock and pay only the fixed labour rate."
      },
      {
        question: "How long does a door repair take?",
        answer: "Most door repairs take 15 to 45 minutes. Hinge, latch and mesh fixes take about 15 minutes, swollen door planing about 20 minutes, sliding door roller servicing about 35 minutes and lock replacement about 45 minutes. A full wooden door combo or new door installation takes around 2 hours 30 minutes."
      },
      {
        question: "Why does my wooden door stick and scrape the floor in Hyderabad?",
        answer: "Your door sticks because timber and ply absorb moisture in Hyderabad's monsoon and humid weather and swell by 2-4mm. Our carpenters plane down the sticking edge with precision planers and reseal the edge with protective clear varnish so it does not swell again."
      },
      {
        question: "Can you fit biometric digital smart locks on Godrej wooden doors?",
        answer: "Yes. Our carpenters carry precision mortising jigs and router cutters to chisel exact lock pockets for all leading smart lock brands (Yale, Godrej, Philips, Ozone, Lavna) without damaging surface veneers."
      },
      {
        question: "Do you supply the replacement sliding rollers or should I buy them?",
        answer: "We supply them. Our technicians carry standard heavy-duty nylon and steel ball-bearing rollers compatible with Hafele, Ozone and local channels. You can also provide your own hardware; we then charge only the fixed labour rate."
      },
      {
        question: "Will drilling door hinges crack the wall plaster or tiles?",
        answer: "No. We use rotary SDS hammer drills with variable speed triggers and nylon wall plugs to ensure solid masonry grip without cracking surrounding tile borders or wall plaster."
      },
      {
        question: "What is your warranty on door repairs in Hyderabad?",
        answer: "All door repairs carry our 30-day service guarantee. If your door sticks or the lock alignment drifts within 30 days, we revisit and recalibrate at no additional labour cost."
      }
    ]
  },

  // 2. CUPBOARD & DRAWER
  {
    slug: "wardrobe-and-cupboard-repair",
    title: "Cupboard, Wardrobe & Drawer Repair Services",
    shortTitle: "Cupboard & Drawer",
    metaTitle: "Wardrobe Repair in Hyderabad | Cupboard Carpenter Near Me",
    metaDescription: "Wardrobe & cupboard repair in Hyderabad from ₹100. Sliding door tracks, soft-close hinges, drawer channels & locks fixed at home. 30-day guarantee. Book now.",
    iconName: "Archive",
    startingPrice: "₹100",
    heroImage: "/images/carpentry/cupboard-combo.webp",
    description: "From stuck 3-door sliding wardrobes and drooping hydraulic soft-close hinges to bent telescopic drawer channels and damaged cupboard locks, our Hyderabad carpenters restore bedroom woodwork flawlessly.",
    highIntentKeywords: [
      "wardrobe carpenter near me",
      "cupboard carpenter near me",
      "drawer repair carpenter near me",
      "sliding wardrobe repair hyderabad",
      "cabinet carpenter near me",
      "soft close hinge repair near me"
    ],
    features: [
      "3D German-spec soft-close hinge fitting & door sag adjustment using Hettich & Ebco hardware",
      "Sliding wardrobe top/bottom aluminum track realignment & heavy roller replacement",
      "Heavy-duty 45kg telescopic ball-bearing drawer channel replacement",
      "Cupboard internal shelf restructuring and stainless steel hanging rod fitting",
      "Multi-lever wardrobe and safe locker lock installation"
    ],
    skus: [
      {
        id: "combo-cupboard-drawer",
        name: "Combo for cupboard & drawer",
        price: "Starts at ₹150",
        fixedRate: "₹150",
        numericPrice: 150,
        timeEstimate: "40 mins",
        warranty: "30 Days",
        rating: 4.87,
        reviewsCount: "3,890 reviews",
        isPackage: true,
        bullets: [
          "Full inspection and overhaul of wardrobe shutters, hinges, drawer channels, and lock latches",
          "Includes screw tightening, channel lubrication, and gap balancing",
          "Covers up to 3 wardrobe doors and 2 drawers in a single visit"
        ],
        imageUrl: "/images/carpentry/cupboard-combo.webp",
        description: "Comprehensive package servicing all hinges, channels, handles, and locks across bedroom wardrobes in Kondapur, Gachibowli, Miyapur, and Manikonda.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      },
      {
        id: "cupboard-repair-installation",
        name: "Cupboard repair & installation",
        price: "Starts at ₹100",
        fixedRate: "₹100",
        numericPrice: 100,
        timeEstimate: "10 mins",
        warranty: "30 Days",
        rating: 4.85,
        reviewsCount: "2,940 reviews",
        optionsCount: 6,
        bullets: [
          "Realignment of sagging cupboard shutters with 3D hinge depth adjustment",
          "Installation of magnetic door catches and internal hanging rods",
          "Reinforcement of loose wardrobe shelves with heavy metal L-brackets"
        ],
        imageUrl: "/images/carpentry/cupboard-repair.webp",
        description: "Realignment of sagging cupboard shutters, magnet catchers, internal shelves, and hanger rods for modular wardrobes across Hyderabad homes.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      },
      {
        id: "cupboard-drawer-locks",
        name: "Cupboard & drawer locks",
        price: "Starts at ₹100",
        fixedRate: "₹100",
        numericPrice: 100,
        timeEstimate: "15 mins",
        warranty: "30 Days",
        rating: 4.81,
        reviewsCount: "1,780 reviews",
        optionsCount: 4,
        bullets: [
          "Replaces broken wardrobe key cylinders with Godrej multi-lever locks",
          "Drawer central lock mechanism installation for study tables and offices",
          "Precision keyhole drilling with zero veneer chipping"
        ],
        imageUrl: "/images/carpentry/cupboard-locks.webp",
        description: "Installation and replacement of multi-lever wardrobe cupboard locks and safe locker locks in Hitec City, Madhapur, and Jubilee Hills.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      },
      {
        id: "drawer-repair-installation",
        name: "Drawer repair & installation",
        price: "Starts at ₹100",
        fixedRate: "₹100",
        numericPrice: 100,
        timeEstimate: "10 mins",
        warranty: "30 Days",
        rating: 4.84,
        reviewsCount: "2,150 reviews",
        optionsCount: 4,
        bullets: [
          "Aligns sticking drawer boxes that drag against wardrobe framework",
          "Replaces broken wooden runners or worn plastic guide glides",
          "Tightens loose handles and reinforces cracked drawer bottom ply"
        ],
        imageUrl: "/images/carpentry/drawer-repair.webp",
        description: "Fixing stuck, jammed, or sagging drawers, tightening handles, and replacing wooden runners in bedroom wardrobes across Hyderabad.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      },
      {
        id: "soft-close-hydraulic-hinge",
        name: "Soft-Close Hydraulic Hinge Replacement",
        price: "Starts at ₹250",
        fixedRate: "₹250",
        numericPrice: 250,
        timeEstimate: "20 mins",
        warranty: "30 Days",
        rating: 4.88,
        reviewsCount: "3,410 reviews",
        bullets: [
          "Installs Hettich, Hafele, or Ebco 3D auto soft-close concealed hinges",
          "Reinforces stripped particle board holes with stainless steel hinge repair plates",
          "Eliminates door banging with silky-smooth silent closure"
        ],
        imageUrl: "/images/carpentry/hydraulic-hinge-replace.webp",
        description: "Replacement of failed wardrobe auto soft-close hinges with Hettich or Ebco hydraulic clip-on hinges. Includes hinge repair plate reinforcement for damaged particle board.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      },
      {
        id: "sliding-wardrobe-door-overhaul",
        name: "Sliding Wardrobe Door & Track Overhaul",
        price: "Starts at ₹450",
        fixedRate: "₹450",
        numericPrice: 450,
        timeEstimate: "45 mins",
        warranty: "30 Days",
        rating: 4.87,
        reviewsCount: "2,840 reviews",
        bullets: [
          "Replaces broken bottom nylon wheels with high-load steel ball-bearing rollers",
          "Cleans, degreases, and realigns aluminum sliding tracks",
          "Calibrates top guide pins to eliminate door overlapping and rattling"
        ],
        imageUrl: "/images/carpentry/sliding-wardrobe-roller.webp",
        description: "Complete repair of 2-door and 3-door sliding wardrobes in Hyderabad apartments. We fit anti-jump ball-bearing rollers and balance shutter height for effortless sliding.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      },
      {
        id: "telescopic-drawer-channel",
        name: "Telescopic Ball-Bearing Drawer Channel Fitting",
        price: "Starts at ₹300",
        fixedRate: "₹300",
        numericPrice: 300,
        timeEstimate: "30 mins",
        warranty: "30 Days",
        rating: 4.86,
        reviewsCount: "2,260 reviews",
        bullets: [
          "Installs 45mm full-extension heavy-load telescopic channels (35kg rated)",
          "Replaces jammed or loose ball bearings with zinc-plated slide rails",
          "Allows 100% full-depth pull-out for effortless storage access"
        ],
        imageUrl: "/images/carpentry/telescopic-drawer-channel.webp",
        description: "Upgrading sticking drawers to smooth full-extension telescopic ball-bearing channels (Ebco / Godrej) across bedrooms and home study units in Hyderabad.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      },
      {
        id: "wardrobe-lock-replacement",
        name: "Wardrobe Multi-Lever Lock Replacement",
        price: "Starts at ₹200",
        fixedRate: "₹200",
        numericPrice: 200,
        timeEstimate: "25 mins",
        warranty: "30 Days",
        rating: 4.83,
        reviewsCount: "1,520 reviews",
        bullets: [
          "Installs Godrej or Dorset brass multi-lever wardrobe cupboard locks",
          "Precision strike plate cutting for smooth deadbolt engagement",
          "Supplied with 3 computerized or brass keys"
        ],
        imageUrl: "/images/carpentry/wardrobe-lock-replace.webp",
        description: "Replacing damaged, lost-key, or jammed wardrobe locker locks with genuine Godrej multi-lever locksets across Hyderabad residential societies.",
        categoryTitle: "Cupboard & Drawer",
        categorySlug: "wardrobe-and-cupboard-repair"
      }
    ],
    get subServices() {
      return this.skus;
    },
    faqs: [
      {
        question: "What is the wardrobe sliding door repair cost in Hyderabad?",
        answer: "Sliding wardrobe door and track repair in Hyderabad starts at ₹450, covering roller replacement, track levelling and guide adjustment in about 45 minutes. Smaller cupboard repairs start at ₹100. Replacement rollers are quoted before work begins, and the ₹149 inspection fee is adjusted in your final bill."
      },
      {
        question: "How much does cupboard hinge or drawer repair cost in Hyderabad?",
        answer: "Cupboard and drawer repairs in Hyderabad start at ₹100 for basic hinge, shutter or drawer fixes. A soft-close hydraulic hinge replacement starts at ₹250, a wardrobe multi-lever lock at ₹200 and a telescopic ball-bearing drawer channel at ₹300. A combo visit for cupboards and drawers starts at ₹150."
      },
      {
        question: "How long does wardrobe repair take?",
        answer: "Most wardrobe repairs take 10 to 45 minutes. A basic cupboard or drawer fix takes about 10 minutes, a soft-close hinge about 20 minutes, a lock about 25 minutes, a telescopic channel about 30 minutes and a full sliding wardrobe door and track overhaul about 45 minutes."
      },
      {
        question: "Why do my sliding wardrobe doors derail or stick?",
        answer: "Sliding wardrobe doors derail when bottom nylon wheels wear down, dust clogs the aluminium track or height adjustment screws loosen. Our carpenters replace damaged wheels with heavy-duty ball-bearing rollers and recalibrate the track alignment."
      },
      {
        question: "Can you fix hinges that have ripped out of particle board / MDF wardrobes?",
        answer: "Yes. Instead of filling holes with putty that fails in days, we install stainless steel hinge repair plates that clamp across undamaged board, restoring a strong grip."
      },
      {
        question: "Can I replace normal cupboard hinges with soft-close hydraulic hinges?",
        answer: "Yes, standard 35mm cup hinges can be swapped with auto soft-close concealed hinges (Hettich, Hafele, Ebco) directly into the existing screw pockets."
      }
    ]
  },

  // 3. DÉCOR & MIRROR
  {
    slug: "decor-mirror-installation",
    title: "Décor, Wall Hangings & Mirror Fitting Services",
    shortTitle: "Décor & Mirror",
    metaTitle: "Mirror Installation in Hyderabad | Wall Decor Fitting",
    metaDescription: "Mirror installation in Hyderabad from ₹150; wall art, clocks & photo frames from ₹100. Laser-levelled, tile-safe drilling. 30-day guarantee. Book a carpenter.",
    iconName: "Maximize2",
    startingPrice: "₹100",
    heroImage: "/images/carpentry/decor-combo.webp",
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
  },

  // 4. SHELF & CABINET
  {
    slug: "shelf-and-cabinet-installation",
    title: "Shelf, TV Console & Wall Cabinet Installation",
    shortTitle: "Shelf & Cabinet",
    metaTitle: "Shelf Installation in Hyderabad | TV Unit & Wall Cabinets",
    metaDescription: "Shelf installation in Hyderabad from ₹100. Floating shelves, wall cabinets, TV unit & microwave bracket mounting by carpenters. Book a doorstep visit now.",
    iconName: "LayoutGrid",
    startingPrice: "₹100",
    heroImage: "/images/carpentry/shelf-installation.webp",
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
  },

  // 5. MODULAR KITCHEN
  {
    slug: "modular-kitchen-cabinets",
    title: "Modular Kitchen Repair & Cabinetry Services",
    shortTitle: "Modular Kitchen",
    metaTitle: "Modular Kitchen Repair in Hyderabad | Kitchen Carpenter",
    metaDescription: "Modular kitchen repair in Hyderabad from ₹200. Tandem drawers, lift-up flaps, wire baskets & water-damaged sink cabinets fixed. 30-day guarantee. Book now.",
    iconName: "Utensils",
    startingPrice: "₹200",
    heroImage: "/images/carpentry/tandem-box-repair.webp",
    description: "Restore smooth functioning to your kitchen. We repair sagging wall cabinets, misaligned soft-close tandem boxes, overhead lift gas jacks, and water-damaged sink bases across Hyderabad.",
    highIntentKeywords: [
      "modular kitchen carpenter near me",
      "kitchen carpenter near me",
      "kitchen cabinet carpenter near me",
      "tandem box repair hyderabad",
      "kitchen wire basket repair near me",
      "modular carpenter near me"
    ],
    features: [
      "Blum, Hettich & Ebco tandem box drawer slide servicing & soft-close damping",
      "Under-sink moisture-damaged ply replacement with 100% waterproof BWP/HDMR",
      "Overhead hydraulic gas strut replacement (100N - 250N lift capacity)",
      "Stainless steel pull-out wire basket realignment & track leveling",
      "Kitchen shutter adjustment to eliminate uneven gaps and rubbing"
    ],
    skus: [
      {
        id: "tandem-box-repair",
        name: "Tandem Box Drawer Runner Replacement",
        price: "Starts at ₹500",
        fixedRate: "₹500",
        numericPrice: 500,
        timeEstimate: "60 mins",
        warranty: "30 Days",
        rating: 4.88,
        reviewsCount: "2,640 reviews",
        bullets: [
          "Services or replaces heavy cutlery and thali tandem slides (Blum / Hettich / Ebco)",
          "Restores smooth glide and soft-close damping for heavy cookware storage",
          "Front bracket tilt recalibration to eliminate drawer drag"
        ],
        imageUrl: "/images/carpentry/tandem-box-repair.webp",
        description: "Service or replace heavy cookware tandem drawer slides with soft-close damping in Miyapur, Kukatpally, Gachibowli, and Kondapur kitchens.",
        categoryTitle: "Modular Kitchen",
        categorySlug: "modular-kitchen-cabinets"
      },
      {
        id: "sink-cabinet-restoration",
        name: "Under-Sink Water Damage Restoration",
        price: "Starts at ₹800",
        fixedRate: "₹800",
        numericPrice: 800,
        timeEstimate: "2 - 3 hours",
        warranty: "30 Days",
        rating: 4.90,
        reviewsCount: "1,480 reviews",
        bullets: [
          "Removes rotted, swollen ply without dismantling granite countertop",
          "Replaces base with 100% boiling-waterproof BWP Grade 710 marine plywood",
          "Installs aluminum moisture-barrier protective drip sheet"
        ],
        imageUrl: "/images/carpentry/sink-cabinet-restoration.webp",
        description: "Remove rotting plywood beneath the kitchen sink and replace with 100% waterproof BWP Marine Plywood in Jubilee Hills, Banjara Hills, and Manikonda.",
        categoryTitle: "Modular Kitchen",
        categorySlug: "modular-kitchen-cabinets"
      },
      {
        id: "hydraulic-lift-flap",
        name: "Overhead Hydraulic Lift Flap Repair",
        price: "Starts at ₹350",
        fixedRate: "₹350",
        numericPrice: 350,
        timeEstimate: "35 mins",
        warranty: "30 Days",
        rating: 4.84,
        reviewsCount: "1,860 reviews",
        bullets: [
          "Replaces failed gas struts (100N - 250N) on lift-up glass and acrylic shutters",
          "Calibrates Blum Aventos / Hafele flap stays to stay open at any angle",
          "Prevents heavy overhead shutters from crashing down on fingers"
        ],
        imageUrl: "/images/carpentry/hydraulic-lift-flap.webp",
        description: "Install new pneumatic gas jacks (100N - 250N) for lift-up frosted glass and acrylic shutters across Hyderabad modular kitchens.",
        categoryTitle: "Modular Kitchen",
        categorySlug: "modular-kitchen-cabinets"
      },
      {
        id: "modular-wire-basket",
        name: "Modular Wire Basket Alignment",
        price: "Starts at ₹300",
        fixedRate: "₹300",
        numericPrice: 300,
        timeEstimate: "40 mins",
        warranty: "30 Days",
        rating: 4.81,
        reviewsCount: "2,200 reviews",
        bullets: [
          "Straightens tilted thali, cup-and-saucer, and bottle pull-out racks",
          "Degreases and lubricates stainless steel ball-bearing runners",
          "Replaces broken clip-on fascia brackets"
        ],
        imageUrl: "/images/carpentry/modular-wire-basket.webp",
        description: "Straighten tilted thali, cup-and-saucer, or bottle pull-out racks and re-tension sliding runners in Secunderabad and Madhapur homes.",
        categoryTitle: "Modular Kitchen",
        categorySlug: "modular-kitchen-cabinets"
      },
      {
        id: "kitchen-cabinet-alignment",
        name: "Kitchen Shutter & Handle Realignment",
        price: "Starts at ₹200",
        fixedRate: "₹200",
        numericPrice: 200,
        timeEstimate: "30 mins",
        warranty: "30 Days",
        rating: 4.83,
        reviewsCount: "1,950 reviews",
        bullets: [
          "Adjusts 3D hinge screws to eliminate uneven shutter gaps and rubbing",
          "Tightens loose cabinet knobs, G-profile handles, and edge profiles",
          "Applies rubber bumper buffers for silent closure"
        ],
        imageUrl: "/images/carpentry/kitchen-cabinet-alignment.webp",
        description: "Adjust hinge screws to eliminate uneven shutter gaps and tighten loose knobs and handles in modular kitchens across Hyderabad.",
        categoryTitle: "Modular Kitchen",
        categorySlug: "modular-kitchen-cabinets"
      },
      {
        id: "chimney-wooden-duct-enclosure",
        name: "Chimney Wooden Duct Boxing & Vibration Dampening",
        price: "Starts at ₹499",
        fixedRate: "₹499",
        numericPrice: 499,
        timeEstimate: "1 hr 15 mins",
        warranty: "30 Days",
        rating: 4.87,
        reviewsCount: "1,120 reviews",
        bullets: [
          "Builds neat wooden box enclosure around exposed chimney exhaust pipes",
          "Installs rubber anti-vibration gaskets to reduce kitchen motor hum",
          "Laminate matching to blend seamlessly with surrounding wall cabinets"
        ],
        imageUrl: "/images/carpentry/chimney-wooden-duct.webp",
        description: "Custom wooden boxing around kitchen chimney exhaust duct pipes with anti-vibration damping across Hyderabad apartments.",
        categoryTitle: "Modular Kitchen",
        categorySlug: "modular-kitchen-cabinets"
      }
    ],
    get subServices() {
      return this.skus;
    },
    faqs: [
      {
        question: "How much does modular kitchen repair cost in Hyderabad?",
        answer: "Modular kitchen repair in Hyderabad starts at ₹200 for shutter and handle realignment. Wire basket alignment starts at ₹300, a hydraulic lift-up flap at ₹350, chimney duct boxing at ₹499, tandem box runner replacement at ₹500 and under-sink water damage restoration at ₹800. The ₹149 inspection fee is adjusted in your bill."
      },
      {
        question: "What is the tandem box or kitchen drawer channel repair cost in Hyderabad?",
        answer: "Tandem box drawer runner replacement in Hyderabad starts at ₹500 and takes about 60 minutes. If the drawer only needs shutter or handle realignment, it starts at ₹200. Genuine Blum, Hettich or Ebco runners are quoted before work begins."
      },
      {
        question: "How long does kitchen cabinet repair take?",
        answer: "Shutter realignment takes about 30 minutes, a hydraulic flap about 35 minutes, a wire basket about 40 minutes, a tandem box runner about 60 minutes and chimney duct boxing about 1 hour 15 minutes. Under-sink water damage restoration takes 2 to 3 hours."
      },
      {
        question: "Why do my modular kitchen drawers slam shut or fail to close?",
        answer: "Drawers slam or fail to close when overloaded tandem slides dislodge their soft-close dampers or bend the ball-cage. We reset the soft-close cartridge or replace the runner pair with high-load slides."
      },
      {
        question: "How do you repair wood rot under the kitchen sink without replacing the entire kitchen?",
        answer: "We cut out only the rotten section without removing the countertop, treat the base with anti-fungal solution and install boiling-waterproof HDMR or PVC board."
      },
      {
        question: "Do you supply Blum and Hettich original kitchen hinges?",
        answer: "Yes. Our carpenters carry genuine factory-sealed Blum, Hettich and Ebco soft-close hinges and tandem box components."
      }
    ]
  },

  // 6. FURNITURE REPAIR & BED FIXING
  {
    slug: "furniture-assembly-and-repair",
    title: "Furniture Repair – Bed, Sofa, Chair & Hydraulic Bed Repair",
    shortTitle: "Furniture & Bed",
    metaTitle: "Furniture Repair in Hyderabad | Bed, Sofa & Chair Repair",
    metaDescription: "Furniture repair in Hyderabad from ₹300. Hydraulic bed gas springs, sofa frames, sagging beds & loose dining chairs fixed at home. 30-day guarantee. Book now.",
    iconName: "Armchair",
    startingPrice: "₹300",
    heroImage: "/images/carpentry/hydraulic-bed-gas-spring.webp",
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
  },

  // 7. GENERAL WOODWORK & DRILLING
  {
    slug: "general-woodwork-and-drilling",
    title: "General Woodwork, Drilling & Wall Mounting",
    shortTitle: "General Drilling",
    metaTitle: "TV Wall Mounting & Drilling in Hyderabad | Carpenter",
    metaDescription: "Wall drilling in Hyderabad from ₹150, TV wall mount from ₹349. Curtain rods, cloth hangers & pooja mandir fitting, dust-free. Call or book a carpenter now.",
    iconName: "Hammer",
    startingPrice: "₹150",
    heroImage: "/images/carpentry/precision-wall-drilling.webp",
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
  },

  // 8. WOOD POLISHING
  {
    slug: "wood-polishing-and-refurbishing",
    title: "Wood Polishing, PU Coating & Refurbishing",
    shortTitle: "Wood Polishing",
    metaTitle: "Wood Polishing in Hyderabad | Door & Furniture PU Polish",
    metaDescription: "Wood polishing in Hyderabad from ₹500. Teak main door PU polish, dining table refinishing, French polish & scratch repair at home. Book a carpenter now.",
    iconName: "Sparkles",
    startingPrice: "₹500",
    heroImage: "/images/carpentry/teak-main-door-pu-polish.webp",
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
  },

  // 9. FURNITURE ASSEMBLY (Urban Company-style)
  {
    slug: "furniture-assembly",
    title: "Furniture Assembly, Bed & Wardrobe Installation",
    shortTitle: "Furniture Assembly",
    metaTitle: "Furniture Assembly in Hyderabad | Bed & Wardrobe Assembly",
    metaDescription: "Furniture assembly in Hyderabad from ₹199. Beds, wardrobes, dining & study tables from IKEA, Pepperfry & HomeTown assembled at home. Book a carpenter now.",
    iconName: "Package",
    startingPrice: "₹199",
    heroImage: "/images/carpentry/furniture-assembly-hero.webp",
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
  }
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
