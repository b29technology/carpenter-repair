import type { ServiceCategory } from "../catalogTypes";

// BATHROOM FITTINGS
export const bathroomFittings: ServiceCategory = {
  slug: "bathroom-fittings",
  title: "Bathroom Fittings Installation – Mirrors, Cabinets, Towel Racks & Shelves",
  shortTitle: "Bathroom Fittings",
  metaTitle: "Bathroom Fittings Installation in Hyderabad | From ₹99",
  metaDescription: "Bathroom fittings installation in Hyderabad from ₹99. Towel racks, soap holders, mirrors, mirror cabinets & glass shelves fitted on tiles. Book a carpenter.",
  iconName: "Bath",
  startingPrice: "₹99",
  heroImage: "/images/hero/cat-bathroom.webp",
  description: "Doorstep fitting of bathroom accessories, mirrors, mirror cabinets and shelves on glazed and vitrified tiles across Hyderabad. Soap holders and corner shelves start at ₹99 with crack-free tile drilling and rust-resistant fixings.",
  highIntentKeywords: [
    "bathroom fittings installation near me",
    "towel rack installation hyderabad",
    "bathroom mirror cabinet fitting near me",
    "bathroom accessories fitting hyderabad",
    "soap holder installation near me",
    "bathroom glass shelf fitting near me",
    "carpenter for bathroom fittings"
  ],
  features: [
    "Crack-free drilling on glazed and vitrified tiles with diamond and tile bits",
    "Concealed pipe check before every hole on wet walls",
    "Stainless steel screws and nylon plugs that resist hard-water corrosion",
    "Mirror cabinets from ₹499 levelled and anchored to carry toiletries safely",
    "Towel racks, grab rods and holders fitted at the height you choose"
  ],
  sections: ["Bath fittings combos", "Mirrors & mirror cabinets", "Bath accessories", "Bathroom shelves"],
  skus: [
    {
      id: "combo-bath-fittings",
      name: "Combo for bath fittings",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      isPackage: true,
      optionsCount: 10,
      bullets: [
        "Pick bath accessories, then add a mirror, mirror cabinet or shelf in the same visit",
        "One technician, one set of tile holes planned together for a neat layout",
        "Every fitting checked for level and load before we leave"
      ],
      imageUrl: "/images/carpentry/combo-bath-fittings.webp",
      description: "Fit all your new bathroom accessories, mirrors, mirror cabinets and shelves in one visit. Choose the items you need and pay only for those.",
      categoryTitle: "Bathroom Fittings",
      categorySlug: "bathroom-fittings",
      section: "Bath fittings combos",
      optionGroups: [
        {
          name: "Select bath accessories",
          selection: "multi",
          options: [
            { id: "soap-holder", name: "Soap holder", price: 99, duration: "15 mins", unit: "per holder" },
            { id: "small-holder", name: "Small holder (toothbrush / tumbler)", price: 99, duration: "15 mins", unit: "per holder" },
            { id: "holding-rod", name: "Holding rod / grab rod", price: 149, duration: "20 mins", unit: "per rod" },
            { id: "towel-rack", name: "Towel rack", price: 149, duration: "20 mins", unit: "per rack" }
          ]
        },
        {
          name: "Add bathroom mirror cabinet",
          selection: "single",
          isAddOn: true,
          options: [
            { id: "mirror-cabinet-1-door", name: "Mirror cabinet – 1 door", price: 499, duration: "20 mins" },
            { id: "mirror-cabinet-2-door", name: "Mirror cabinet – 2 doors", price: 699, duration: "30 mins" }
          ]
        },
        {
          name: "Add mirror installation",
          selection: "single",
          isAddOn: true,
          options: [
            { id: "mirror-small", name: "Mirror – up to 2×3 ft", price: 149, duration: "15 mins" },
            { id: "mirror-large", name: "Mirror – up to 2×6 ft", price: 399, duration: "30 mins" }
          ]
        },
        {
          name: "Add bathroom shelf",
          selection: "multi",
          isAddOn: true,
          options: [
            { id: "corner-shelf", name: "Corner shelf", price: 99, duration: "15 mins", unit: "per shelf" },
            { id: "glass-floating-shelf", name: "Glass floating shelf", price: 149, duration: "15 mins", unit: "per shelf" }
          ]
        }
      ],
      seo: {
        metaTitle: "Bathroom Fittings Combo in Hyderabad | From ₹99",
        metaDescription: "Bathroom fittings combo in Hyderabad from ₹99: soap holders, towel racks, mirrors, mirror cabinets and shelves fitted in one visit. Book your slot today.",
        h1: "Bathroom Fittings Combo in Hyderabad",
        intro: "Our bathroom fittings combo lets you get every accessory, mirror and shelf in a new or renovated bathroom fitted in a single visit. Prices start at ₹99 for a soap holder or corner shelf, and a simple job takes about 15 minutes per item. You add only what you need: towel racks and grab rods at ₹149 a mirror from ₹149 a glass floating shelf at ₹149 or a mirror cabinet from ₹499. Planning all the holes together gives a cleaner layout, because the technician can line up the towel rack, mirror and shelf at matching heights instead of drilling at random over several visits. Hyderabad bathrooms are mostly finished in glazed or vitrified tiles over concealed CPVC lines, so we check for pipes, mark each point on masking tape and drill with tile bits to avoid cracks. Fixings are stainless steel, which matters with the hard borewell and tanker water common in Gachibowli, Kondapur and Miyapur. Fittings are bought by you; we bring tools, plugs and screws.",
        inclusions: [
          "Marking and levelling of every fitting before drilling",
          "Tile-safe drilling with masking tape and tile or diamond bits",
          "Nylon wall plugs and stainless steel screws",
          "Load check and wipe-down of the work area"
        ],
        exclusions: [
          "Bathroom accessories, mirrors and cabinets themselves",
          "Plumbing work such as tap, shower or geyser connections",
          "Replacing cracked or hollow tiles"
        ],
        faqs: [
          {
            question: "How much does the bathroom fittings combo cost?",
            answer: "The combo starts at ₹99 for a soap holder or small holder. A towel rack or grab rod is ₹149 a mirror ₹149 to ₹399 a corner shelf ₹99 a glass shelf ₹149 and a mirror cabinet ₹499 or ₹699. You pay only for the items you pick, plus any hardware you need."
          },
          {
            question: "How long does it take to fit a full set of bathroom accessories?",
            answer: "Each accessory takes about 15 to 20 minutes, a mirror 15 to 30 minutes and a mirror cabinet 20 to 30 minutes. A typical set of soap holder, towel rack, mirror and one shelf is usually finished in about one to one and a half hours."
          },
          {
            question: "Will drilling crack my bathroom tiles?",
            answer: "Cracks are rare when the job is done correctly. We tape the spot, start slowly with a tile or diamond bit without hammer action, and only switch to hammer mode once we reach the brick or concrete behind. Hollow tiles are pointed out before drilling so you can decide."
          },
          {
            question: "Do I need to buy the accessories before the visit?",
            answer: "Yes, please keep your accessories, mirror or cabinet ready, as the price covers labour. We bring the drill, wall plugs and stainless steel screws. If you are unsure which pieces suit your wall, book a ₹149 carpenter visit; the fee is adjusted in your bill if the job comes to ₹500 or more."
          }
        ],
        keywords: [
          "bathroom fittings combo hyderabad",
          "bathroom accessories installation",
          "bathroom fitting carpenter near me",
          "new bathroom fittings fixing",
          "towel rack and mirror installation"
        ]
      }
    },
    {
      id: "bath-mirror-cabinet-installation",
      name: "Bathroom Mirror Cabinet Installation",
      price: "Starts at ₹499",
      fixedRate: "₹499",
      numericPrice: 499,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Single and double door mirror cabinets anchored into tile and masonry",
        "Shutters aligned so mirror doors close flush without gaps",
        "Height set to your eye level and clear of the tap and basin"
      ],
      imageUrl: "/images/carpentry/bath-mirror-cabinet-installation.webp",
      description: "Wall-mount a single or double door bathroom mirror cabinet above your wash basin, levelled and anchored to carry toiletries safely.",
      categoryTitle: "Bathroom Fittings",
      categorySlug: "bathroom-fittings",
      section: "Mirrors & mirror cabinets",
      optionGroups: [
        {
          name: "Select cabinet type",
          selection: "single",
          options: [
            { id: "mirror-cabinet-1-door", name: "Mirror cabinet – 1 door", price: 499, duration: "20 mins" },
            { id: "mirror-cabinet-2-door", name: "Mirror cabinet – 2 doors", price: 699, duration: "30 mins" }
          ]
        }
      ],
      seo: {
        metaTitle: "Bathroom Mirror Cabinet Installation Hyderabad | ₹499",
        metaDescription: "Bathroom mirror cabinet installation in Hyderabad from ₹499. Single and double door cabinets levelled and anchored on tiles in 20–30 mins. Book now.",
        h1: "Bathroom Mirror Cabinet Installation in Hyderabad",
        intro: "We install wall-mounted bathroom mirror cabinets above wash basins across Hyderabad. A single door cabinet costs ₹499 and takes about 20 minutes; a double door cabinet costs ₹699 and takes about 30 minutes. A mirror cabinet is heavier than a plain mirror once it is full of bottles, so it needs proper anchors in the brick or concrete behind the tiles, not just short screws in the tile layer. Our technician first decides the height with you, usually so the mirror centre sits at eye level and the base stays clear of the tap swing. Then we check the wall for concealed water lines, mark the hanging points, drill through the tile with a tile bit and fix the cabinet with nylon plugs and stainless steel screws. Finally we adjust the hinges so the mirror doors sit flush and close softly. Stainless fixings are important in Hyderabad, where hard borewell and tanker water leaves salt deposits that rust ordinary screws within months.",
        inclusions: [
          "Height planning and level marking over the basin",
          "Concealed pipe check before drilling",
          "Tile-safe drilling, nylon plugs and stainless steel screws",
          "Door hinge adjustment for a flush, even closing"
        ],
        exclusions: [
          "The mirror cabinet and any built-in light wiring",
          "Electrical points or switch shifting",
          "Tile replacement if an old tile is already hollow or cracked"
        ],
        faqs: [
          {
            question: "What does bathroom mirror cabinet installation cost in Hyderabad?",
            answer: "Installing a single door bathroom mirror cabinet costs ₹499 and a double door cabinet costs ₹699. The price covers marking, tile drilling, anchors, screws and hinge adjustment. The cabinet itself is not included, and any extra hardware is quoted before work starts so there are no surprises."
          },
          {
            question: "How long does it take to fit a mirror cabinet?",
            answer: "A single door cabinet usually takes about 20 minutes and a double door cabinet about 30 minutes. If an old cabinet has to be removed first or the wall needs extra anchoring because the tiles sit on a hollow block wall, the technician tells you before starting."
          },
          {
            question: "Can you fit a mirror cabinet with lights?",
            answer: "Yes, we mount cabinets with built-in LED lights, but we do not do the electrical connection. Please ask an electrician to provide a nearby point. We position the cabinet so its cable reaches the point neatly, and we can mount it without closing access to the wiring."
          },
          {
            question: "Will the cabinet hold heavy bottles without sagging?",
            answer: "Yes. We fix the cabinet into the masonry behind the tiles using plugs sized for the load, not into the tile alone. Stainless steel screws resist rust from the hard water used in most Hyderabad homes, so the anchors stay firm over time."
          }
        ],
        keywords: [
          "bathroom mirror cabinet installation hyderabad",
          "mirror cabinet fitting near me",
          "bathroom cabinet fixing on tiles",
          "double door mirror cabinet installation",
          "medicine cabinet installation hyderabad"
        ]
      }
    },
    {
      id: "bathroom-mirror-installation",
      name: "Bathroom Mirror Installation",
      price: "Starts at ₹149",
      fixedRate: "₹149",
      numericPrice: 149,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Framed and frameless bathroom mirrors fixed with clips or brackets",
        "Moisture-safe fixing with stainless steel screws on tiled walls",
        "Perfectly level mounting centred over the wash basin"
      ],
      imageUrl: "/images/carpentry/bathroom-mirror-installation.webp",
      description: "Fix framed or frameless mirrors above your bathroom wash basin with moisture-safe clips and stainless steel screws on tiled walls.",
      categoryTitle: "Bathroom Fittings",
      categorySlug: "bathroom-fittings",
      section: "Mirrors & mirror cabinets",
      optionGroups: [
        {
          name: "Select size",
          selection: "single",
          options: [
            { id: "mirror-small", name: "Mirror – up to 2×3 ft", price: 149, duration: "15 mins" },
            { id: "mirror-large", name: "Mirror – up to 2×6 ft", price: 399, duration: "30 mins" }
          ]
        }
      ],
      seo: {
        metaTitle: "Bathroom Mirror Installation in Hyderabad | From ₹149",
        metaDescription: "Bathroom mirror installation in Hyderabad from ₹149. Framed and frameless mirrors fixed level on tiles with rust-free clips in 15–30 mins. Book now.",
        h1: "Bathroom Mirror Installation in Hyderabad",
        intro: "We fit framed and frameless mirrors above bathroom wash basins in Hyderabad homes. A mirror up to 2×3 ft costs ₹149 and takes about 15 minutes; a large mirror up to 2×6 ft costs ₹399 and takes about 30 minutes. Bathroom mirrors face steam and splashes every day, so the fixing matters as much as the level. For frameless glass we use mirror clips or a hidden bracket with a small gap behind the glass, which lets moisture dry out and reduces black edge spots. Framed mirrors are hung on two anchored points so they cannot tilt. Before drilling, the technician checks for concealed pipes, places masking tape on the tile and uses a tile bit, then sets stainless steel screws into nylon plugs. This is important with the hard water used in many Hyderabad apartments, from Kukatpally to Manikonda, because standard screws rust and leave brown streaks. For living room and dressing mirrors, see our decor and mirror installation service.",
        inclusions: [
          "Centring and level marking over the basin",
          "Tile-safe drilling and nylon wall plugs",
          "Mirror clips or brackets with stainless steel screws",
          "Final level check and glass wipe-down"
        ],
        exclusions: [
          "The mirror and any decorative frame",
          "Cutting or bevelling glass to size",
          "Electrical work for backlit mirrors"
        ],
        faqs: [
          {
            question: "How much does it cost to fix a bathroom mirror?",
            answer: "Fixing a bathroom mirror up to 2×3 ft costs ₹149 and a large mirror up to 2×6 ft costs ₹399. This covers marking, tile drilling, plugs, screws and clips or brackets. If your mirror needs a special mounting kit that is not supplied with it, we quote that before starting."
          },
          {
            question: "Can you fix a frameless mirror without glue?",
            answer: "Yes. We normally use screw-fixed mirror clips or a concealed bracket rather than adhesive alone. Clips hold the glass mechanically, leave a small air gap for moisture to escape and let you remove the mirror later without breaking tiles. Adhesive is used only when you specifically ask for it."
          },
          {
            question: "Why do bathroom mirror edges turn black?",
            answer: "Black edges usually come from moisture and cleaning chemicals attacking the silver backing, often where glue or a tight fit traps water. Leaving an air gap behind the mirror and using rust-free stainless steel clips slows this down, which is why we mount bathroom mirrors that way."
          }
        ],
        keywords: [
          "bathroom mirror installation hyderabad",
          "wash basin mirror fixing near me",
          "frameless mirror fitting on tiles",
          "mirror clips installation bathroom",
          "bathroom mirror fixing cost"
        ]
      }
    },
    {
      id: "bath-soap-holder-installation",
      name: "Soap Holder Installation",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Wall-mounted soap dishes and liquid soap dispensers fitted on tiles",
        "Placed within easy reach of the shower or wash basin",
        "Rust-resistant stainless steel screws for wet zones"
      ],
      imageUrl: "/images/carpentry/bath-soap-holder-installation.webp",
      description: "Fit wall-mounted soap dishes and liquid soap dispensers near the shower or wash basin with tile-safe drilling and rust-free screws.",
      categoryTitle: "Bathroom Fittings",
      categorySlug: "bathroom-fittings",
      section: "Bath accessories",
      optionGroups: [
        {
          name: "Select item",
          selection: "multi",
          options: [
            { id: "soap-holder", name: "Soap holder installation", price: 99, duration: "15 mins", unit: "per holder" }
          ]
        }
      ],
      seo: {
        metaTitle: "Soap Holder Installation in Hyderabad | From ₹99",
        metaDescription: "Soap holder installation in Hyderabad from ₹99 per holder. Soap dishes and dispensers fixed on tiles with rust-free screws in 15 mins. Book a carpenter.",
        h1: "Soap Holder Installation in Hyderabad",
        intro: "We install wall-mounted soap holders, soap dishes and liquid soap dispensers in bathrooms and kitchens across Hyderabad. The price is ₹99 per holder and each one takes about 15 minutes to fit. A soap holder looks like a small job, but it sits in the wettest part of the bathroom and gets knocked every day, so loose plugs and rusted screws are the usual reasons they fall off. Our technician helps you choose a spot that is easy to reach from the shower or basin but out of the direct spray, checks the wall for concealed pipes, and drills through the tile with a tile bit after taping the surface. The holder is then fixed with snug nylon plugs and stainless steel screws, which resist the hard borewell and tanker water common in Hyderabad gated communities. If you are replacing an old holder, we remove it and fill unused holes with white cement or silicone so they do not trap water.",
        inclusions: [
          "Position marking at a comfortable height",
          "Concealed pipe check and tile-safe drilling",
          "Nylon plugs and stainless steel screws",
          "Removal of an old holder if needed"
        ],
        exclusions: [
          "The soap holder or dispenser itself",
          "Tile replacement or regrouting"
        ],
        faqs: [
          {
            question: "What is the charge for soap holder installation in Hyderabad?",
            answer: "Soap holder installation costs ₹99 per holder and takes about 15 minutes. The price includes marking, tile drilling, plugs and stainless steel screws. If you are fitting several accessories at once, the bathroom fittings combo lets you add towel racks, mirrors and shelves in the same visit."
          },
          {
            question: "Can you fix a soap holder without drilling?",
            answer: "We recommend drilling for anything that gets daily use, because adhesive pads weaken with steam and soap residue in a few months. If you are renting and want to avoid holes, tell us before the visit and we can discuss suitable adhesive-mounted holders, though their life is shorter."
          },
          {
            question: "Why did my old soap holder keep coming loose?",
            answer: "Most loose holders were fixed with plugs too small for the hole or with plain steel screws that rusted in the wet zone. We size the plug to the hole, seat it into the masonry behind the tile and use stainless steel screws so the holder stays firm."
          }
        ],
        keywords: [
          "soap holder installation hyderabad",
          "soap dish fitting near me",
          "soap dispenser wall mounting",
          "bathroom soap holder fixing on tiles"
        ]
      }
    },
    {
      id: "bath-accessories-installation",
      name: "Bath Accessories Installation – Towel Rack, Holders & Rods",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 4,
      bullets: [
        "Towel racks, towel rings, grab rods, toothbrush and tumbler holders",
        "Grab rods anchored deep into masonry for safe support",
        "Matching heights and spacing for a tidy bathroom wall"
      ],
      imageUrl: "/images/carpentry/bath-accessories-installation.webp",
      description: "Install towel racks, grab rods and small holders on bathroom tiles with tile-safe drilling and stainless steel fixings.",
      categoryTitle: "Bathroom Fittings",
      categorySlug: "bathroom-fittings",
      section: "Bath accessories",
      optionGroups: [
        {
          name: "Select accessories",
          selection: "multi",
          options: [
            { id: "soap-holder", name: "Soap holder", price: 99, duration: "15 mins", unit: "per item" },
            { id: "small-holder", name: "Small holder (toothbrush / tumbler)", price: 99, duration: "15 mins", unit: "per item" },
            { id: "holding-rod", name: "Holding rod / grab rod", price: 149, duration: "20 mins", unit: "per item" },
            { id: "towel-rack", name: "Towel rack installation", price: 149, duration: "20 mins", unit: "per item" }
          ]
        }
      ],
      seo: {
        metaTitle: "Towel Rack & Bath Accessories Fitting Hyderabad | ₹99",
        metaDescription: "Bath accessories installation in Hyderabad from ₹99. Towel racks, grab rods, toothbrush and soap holders fixed firmly on tiles. Book a carpenter today.",
        h1: "Towel Rack & Bath Accessories Installation in Hyderabad",
        intro: "We fit towel racks, towel rails, grab rods and small bathroom holders on tiled walls across Hyderabad. Soap holders and toothbrush or tumbler holders cost ₹99 each and take about 15 minutes; towel racks and holding or grab rods cost ₹149 each and take about 20 minutes. A towel rack carries wet towels and gets pulled every morning, and a grab rod near the toilet or shower may have to hold a person's weight, so both need deep anchors in the brick or concrete behind the tile. Our technician plans the layout with you so rods and holders sit at matching heights, checks for concealed CPVC lines, tapes the tile and drills with a tile bit before switching to masonry drilling. Everything is fixed with nylon plugs and stainless steel screws, which stand up to the hard water used in most Hyderabad apartments. Grab rods are especially useful for elderly parents in multi-generation homes in areas like Secunderabad, Ameerpet and Kukatpally.",
        inclusions: [
          "Layout planning and level marking for all accessories",
          "Concealed pipe check before drilling",
          "Tile-safe drilling with nylon plugs and stainless steel screws",
          "Pull test on towel racks and grab rods"
        ],
        exclusions: [
          "Accessories, racks and rods themselves",
          "Plumbing, shower or geyser work",
          "Tile replacement or regrouting"
        ],
        faqs: [
          {
            question: "What is the towel rack installation charge in Hyderabad?",
            answer: "Towel rack installation costs ₹149 per rack and takes about 20 minutes. Grab or holding rods are also ₹149 each, while soap holders and toothbrush or tumbler holders are ₹99 each. Prices cover labour, tile drilling, plugs and screws; the accessories themselves are bought by you."
          },
          {
            question: "Is a grab rod strong enough to hold an elderly person?",
            answer: "A good quality grab rod fixed into solid masonry can safely support body weight. We drill through the tile into the brick or concrete, use long plugs and stainless steel screws, and pull-test the rod before leaving. On hollow block walls we tell you first and suggest stronger anchors."
          },
          {
            question: "Can you remove old rusted bathroom accessories and fit new ones?",
            answer: "Yes. We unscrew or cut out rusted fittings carefully, reuse holes where the new piece lines up, and fill unused holes with white cement or silicone. New accessories are then fitted with stainless steel screws, so the hard-water rust stains do not come back as quickly."
          },
          {
            question: "How many accessories can be fitted in one visit?",
            answer: "There is no fixed limit. A typical bathroom set of towel rack, grab rod, soap holder and toothbrush holder takes about an hour. If you also want a mirror, mirror cabinet or shelf, book the bathroom fittings combo so everything is planned and drilled together in one visit."
          }
        ],
        keywords: [
          "towel rack installation hyderabad",
          "bathroom accessories fitting near me",
          "grab rod installation bathroom",
          "towel rail fixing on tiles",
          "toothbrush holder installation",
          "bath fittings carpenter hyderabad"
        ]
      }
    },
    {
      id: "bath-shelf-installation",
      name: "Bathroom Shelf Installation – Corner & Glass Shelves",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Corner shelves and glass floating shelves fixed level on tiles",
        "Brackets anchored into masonry for shampoo and toiletry loads",
        "Placed clear of the shower spray and door swing"
      ],
      imageUrl: "/images/carpentry/bath-shelf-installation.webp",
      description: "Fit corner shelves and glass floating shelves in the shower or above the wash basin, levelled and anchored firmly into the wall behind the tiles.",
      categoryTitle: "Bathroom Fittings",
      categorySlug: "bathroom-fittings",
      section: "Bathroom shelves",
      optionGroups: [
        {
          name: "Select shelf type",
          selection: "multi",
          options: [
            { id: "corner-shelf", name: "Corner shelf", price: 99, duration: "15 mins", unit: "per shelf" },
            { id: "glass-floating-shelf", name: "Glass floating shelf", price: 149, duration: "15 mins", unit: "per shelf" }
          ]
        }
      ],
      seo: {
        metaTitle: "Bathroom Shelf Installation in Hyderabad | From ₹99",
        metaDescription: "Bathroom shelf installation in Hyderabad from ₹99. Corner shelves and glass floating shelves fixed level on tiles in about 15 mins. Book a carpenter now.",
        h1: "Bathroom Shelf Installation in Hyderabad",
        intro: "We install corner shelves and glass floating shelves in bathrooms across Hyderabad. A corner shelf costs ₹99 and a glass floating shelf costs ₹149 and each takes about 15 minutes to fit. Bathroom shelves hold heavy shampoo and toiletry bottles in a wet area, so they fail when the brackets are fixed only into the tile or with plugs that are too short. Our technician marks the shelf position with you, keeping it out of the direct shower spray and clear of the door, then checks for concealed pipes before drilling. Holes are made through the tile with a tile bit after taping the surface, and the brackets are set into nylon plugs in the masonry with stainless steel screws. Glass shelves are levelled carefully so water drains off instead of pooling. Stainless fixings matter in Hyderabad, where hard borewell and tanker water in areas like Gachibowli, Nallagandla and Miyapur quickly rusts ordinary screws and stains the grout below them.",
        inclusions: [
          "Position marking and levelling",
          "Concealed pipe check and tile-safe drilling",
          "Nylon plugs and stainless steel screws for brackets",
          "Load check after fitting"
        ],
        exclusions: [
          "The shelf and its brackets",
          "Cutting glass or stone to size",
          "Tile replacement or regrouting"
        ],
        faqs: [
          {
            question: "How much does bathroom shelf installation cost in Hyderabad?",
            answer: "A corner shelf costs ₹99 to install and a glass floating shelf costs ₹149. Each takes about 15 minutes. The price includes marking, tile drilling, plugs and stainless steel screws. Shelves and brackets are bought by you, and we confirm the price before starting."
          },
          {
            question: "Can a glass shelf hold shampoo and toiletry bottles safely?",
            answer: "Yes, when the brackets are fixed into the masonry and the glass is toughened and at least 6 mm thick. We check the glass and brackets before fitting and keep the load spread evenly. Very thin plain glass shelves are best used only for light items."
          },
          {
            question: "Where should a corner shelf go in a shower area?",
            answer: "Usually at chest or shoulder height in the corner opposite the shower head, so bottles stay reachable but out of the main spray. We also keep it clear of the mixer and any concealed pipe route, which we check before drilling the tiles."
          }
        ],
        keywords: [
          "bathroom shelf installation hyderabad",
          "corner shelf fitting bathroom",
          "glass shelf installation near me",
          "shower shelf fixing on tiles",
          "bathroom glass shelf fitting cost"
        ]
      }
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does bathroom fittings installation cost in Hyderabad?",
      answer: "Bathroom fittings installation in Hyderabad starts at ₹99 for a soap holder, small holder or corner shelf. Towel racks, grab rods, small mirrors and glass shelves are ₹149 each, a large mirror ₹399 and a mirror cabinet ₹499 or ₹699. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
    },
    {
      question: "Will drilling crack my bathroom tiles?",
      answer: "Not when it is done carefully. We tape the tile, drill slowly with a tile or diamond bit without hammer action until we reach the masonry, and point out any hollow-sounding tiles before starting, so you can decide where to fix the accessory."
    },
    {
      question: "How long does bathroom fittings installation take?",
      answer: "Each accessory or shelf takes about 15 to 20 minutes, a mirror 15 to 30 minutes and a mirror cabinet 20 to 30 minutes. A full set for a new bathroom is usually finished in one to one and a half hours."
    },
    {
      question: "Do you check for hidden water pipes before drilling?",
      answer: "Yes. Bathroom walls carry concealed CPVC and GI lines, so we trace likely pipe routes from the taps and mixer and check the wall before every hole. If a point looks risky, we suggest a nearby position instead."
    },
    {
      question: "Do you supply the bathroom accessories?",
      answer: "No, the price covers labour. Please keep your accessories, mirror or cabinet ready. We bring the drill, tile bits, nylon plugs and stainless steel screws, which resist rust from Hyderabad's hard borewell and tanker water."
    },
    {
      question: "Is there a guarantee on bathroom fittings work?",
      answer: "Yes. Every installation carries our 30-day guarantee. If a fitting we installed comes loose within 30 days, we return and refix it at no extra labour cost. We work Monday to Sunday, 8 AM to 9:30 PM."
    }
  ]
};
