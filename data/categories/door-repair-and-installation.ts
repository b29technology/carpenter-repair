import type { ServiceCategory } from "../catalogTypes";

// 1. WOODEN DOOR
export const doorRepairAndInstallation: ServiceCategory = {
  slug: "door-repair-and-installation",
  title: "Wooden Door Repair, Fitting & Lock Installation",
  shortTitle: "Wooden Door",
  metaTitle: "Door Repair in Hyderabad | Door Carpenter Near Me",
  metaDescription: "Door repair in Hyderabad from ₹100: swollen door planing, hinge & lock fixing, sliding door rollers, new door fitting. 30-day guarantee. Book a carpenter now.",
  iconName: "DoorOpen",
  startingPrice: "₹100",
  heroImage: "/images/hero/cat-door.webp",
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
};
