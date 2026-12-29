import type { ServiceCategory } from "../catalogTypes";

// 9. FURNITURE ASSEMBLY — options and prices mirror the Urban Company Hyderabad
// furniture-assembly rate card at the same prices (see note in ../catalogTypes).
// Generated literal numbers; keep numericPrice/price/fixedRate equal to the cheapest option.
export const furnitureAssembly: ServiceCategory = {
  slug: "furniture-assembly",
  title: "Furniture Assembly, Bed & Wardrobe Installation",
  shortTitle: "Furniture Assembly",
  metaTitle: "Furniture Assembly in Hyderabad | Beds, Wardrobes from ₹179",
  metaDescription: "Furniture assembly in Hyderabad from ₹179. Beds, wardrobes, sofas, dining sets & study tables from IKEA, Pepperfry or Amazon assembled at home. Book now.",
  iconName: "Package",
  startingPrice: "₹179",
  heroImage: "/images/hero/cat-assembly.webp",
  description: "Doorstep assembly for flat-pack and knock-down furniture across Hyderabad, from ₹179. Pick the exact job and size — a 6-shelf bookcase, a hydraulic double bed, a 3-seater recliner or a 6-seater dining set — and see its own price and time before you book. Our carpenters bring every tool, sort the hardware against the manual, assemble, level and gather the packaging when they finish.",
  highIntentKeywords: [
    "furniture assembly near me",
    "furniture assembly service hyderabad",
    "bed assembly hyderabad",
    "wardrobe assembly near me",
    "ikea furniture assembly hyderabad",
    "sofa assembly near me",
    "dining table assembly near me",
    "office chair assembly near me",
    "study table assembly hyderabad",
    "carpenter for furniture assembly hyderabad"
  ],
  features: [
    "59 assembly services with option-level prices, from ₹179 for a foot stool",
    "All tools brought — Allen keys, power drill, torque driver, spirit level",
    "Hardware sorted against the manual before the first bolt goes in",
    "Hydraulic bed piston fitting and sliding wardrobe track alignment",
    "Levelling, wobble check and packaging debris gathered after every job",
    "30-day guarantee on workmanship; ₹149 visiting charge on jobs under ₹500 (adjusted in the bill for ₹500+)"
  ],
  sections: [
    "Beds",
    "Wardrobes",
    "Dining",
    "Tables & desks",
    "Chairs & seating",
    "Sofas & living room",
    "Storage & cabinets",
    "Pooja units",
    "Kids furniture",
    "Bar & outdoor"
  ],
  skus: [
    {
      id: "single-bed-assembly",
      name: "Single bed assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr 10 mins",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "3,812 reviews",
      optionsCount: 2,
      bullets: [
        "Frame, headboard and slats assembled, squared and checked for squeaks",
        "Storage box base and lids fitted on single beds with storage",
        "Legs levelled on tile or marble floors before the mattress goes on"
      ],
      imageUrl: "/images/carpentry/single-bed-assembly.webp",
      description: "Single or twin bed frame assembly in Hyderabad — headboard bolting, centre support leg fitting, wooden slat alignment and anti-squeak rubber pad placement. Ideal for kids rooms and PG accommodations across Kondapur, Gachibowli, and Madhapur.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Beds",
      optionGroups: [
        {
          name: "Select bed type",
          selection: "single",
          options: [
            {
              id: "without-storage",
              name: "Without storage",
              price: 449,
              duration: "1 hr 10 mins"
            },
            {
              id: "with-storage",
              name: "With storage",
              price: 549,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Single Bed Assembly in Hyderabad | From ₹449",
        metaDescription: "Single bed assembly in Hyderabad from ₹449. IKEA, Wakefit & Pepperfry beds with or without storage fitted at home. 30-day guarantee. Book a carpenter today.",
        h1: "Single Bed Assembly in Hyderabad",
        intro: "Single bed assembly in Hyderabad starts at ₹449 for a frame without storage and takes about 1 hr 10 mins. A single bed with a storage box base costs ₹549 and needs around 2 hrs, because the box panels, lids and supports are fitted before the slats. Our carpenter unpacks the flat-pack carton, sorts the bolts and cam locks against the manual, joins the headboard, side rails and footboard, sets the centre support and lays the slats so the mattress sits flat. Legs are levelled on vitrified tile or marble, which is common in Kondapur, Gachibowli and Madhapur flats. We regularly assemble single beds bought from IKEA Hyderabad, Wakefit, Pepperfry, Urban Ladder and Amazon or Flipkart sellers, including beds for kids' rooms and PG rooms. The price covers labour only; missing or broken parts must be replaced by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work carries a 30-day guarantee. Slots run Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking the carton and sorting hardware against the manual",
          "Frame, headboard, side rail and slat assembly",
          "Storage box and lid fitting on the with-storage option",
          "Levelling the legs and a final wobble and squeak check",
          "Packaging debris gathered in one place for disposal"
        ],
        exclusions: [
          "Missing, damaged or wrong parts supplied by the brand",
          "Dismantling or removing an old bed (booked separately)",
          "Wall drilling or headboard anchoring unless requested"
        ],
        faqs: [
          {
            question: "How much does single bed assembly cost in Hyderabad?",
            answer: "Single bed assembly costs ₹449 for a bed without storage and ₹549 for a bed with a storage box. These are labour charges; any replacement hardware is extra. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble a single bed?",
            answer: "A single bed without storage usually takes about 1 hr 10 mins to assemble. A single bed with a storage box takes around 2 hrs because the base box, lids and extra supports are fitted first. Time can vary slightly with the brand and the number of loose parts."
          },
          {
            question: "Can you assemble an IKEA or Wakefit single bed?",
            answer: "Yes. Our carpenters assemble single beds from IKEA Hyderabad, Wakefit, Pepperfry, Urban Ladder, Sleepyhead and Amazon or Flipkart sellers. They follow the brand's manual, use their own tools and check every joint, so the bed does not wobble or creak once the mattress is placed on it."
          },
          {
            question: "What if a part is missing from my bed box?",
            answer: "If a bolt, slat or panel is missing or broken, the carpenter shows you the gap, photographs it for your claim with the seller, and completes whatever can safely be assembled. Spare parts are not part of the assembly price, and we can return once the brand sends the replacement."
          }
        ],
        keywords: [
          "single bed assembly near me",
          "single bed assembly hyderabad",
          "ikea single bed assembly hyderabad",
          "wakefit bed assembly hyderabad",
          "storage bed assembly near me",
          "carpenter for bed fitting hyderabad"
        ]
      }
    },
    {
      id: "double-bed-assembly",
      name: "Double bed assembly",
      price: "Starts at ₹599",
      fixedRate: "₹599",
      numericPrice: 599,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "11,240 reviews",
      optionsCount: 2,
      bullets: [
        "Queen and king beds bolted, squared and slat gaps checked for the mattress",
        "Storage box base, lids and partitions fitted on storage models",
        "Centre legs levelled so the bed stays silent on tiles"
      ],
      imageUrl: "/images/carpentry/double-bed-assembly.webp",
      description: "Queen and king-size wooden double bed assembly in Hyderabad — all bolt connections torque-tightened, centre support legs levelled on tiles or marble, headboard plumb-aligned, slat platform gap-checked for mattress compatibility. Popular in 2BHK and 3BHK flats across Banjara Hills, Jubilee Hills, and Kukatpally.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Beds",
      optionGroups: [
        {
          name: "Select bed type",
          selection: "single",
          options: [
            {
              id: "without-storage",
              name: "Without storage",
              price: 599,
              duration: "2 hrs"
            },
            {
              id: "with-storage",
              name: "With storage",
              price: 899,
              duration: "3 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Double Bed Assembly in Hyderabad | From ₹599",
        metaDescription: "Double bed assembly in Hyderabad from ₹599. Queen & king beds with or without storage assembled at home by expert carpenters. Book your slot online today.",
        h1: "Double Bed Assembly in Hyderabad",
        intro: "Double bed assembly in Hyderabad costs ₹599 for a queen or king bed without storage, which takes roughly 2 hrs. A double bed with a box storage base is ₹899 and takes about 3 hrs, since the storage compartments, partitions and lid panels are built before the slat platform. Double beds are the most common delivery we handle after a move into a new 2BHK or 3BHK in Kukatpally, Banjara Hills, Tellapur or Narsingi, often from Wakefit, Pepperfry, Urban Ladder, HomeTown or IKEA Hyderabad. Heavy cartons are usually brought up by lift in gated communities; where the bed has to go up a narrow staircase, our carpenter can assemble it inside the bedroom so nothing scrapes the walls. Every bolt is tightened, the headboard is set plumb, centre legs are adjusted to the floor and the slat spacing is checked against your mattress. Charges are for labour only. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, work is covered by a 30-day guarantee, and we visit 8 AM to 9:30 PM, all seven days.",
        inclusions: [
          "Unpacking and sorting all bolts, dowels and fittings",
          "Headboard, rails, footboard and centre support assembly",
          "Storage box, partitions and lids on the with-storage option",
          "Levelling of centre legs and a load and squeak check",
          "Packaging waste collected neatly in one spot"
        ],
        exclusions: [
          "Missing or broken parts that the brand must replace",
          "Removal or dismantling of your old bed",
          "Mattress delivery or lifting heavy cartons from the ground floor"
        ],
        faqs: [
          {
            question: "What is the double bed assembly charge in Hyderabad?",
            answer: "We charge ₹599 to assemble a double bed without storage and ₹899 for a double bed with a storage box. Both prices are labour only. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work is covered by our 30-day service guarantee."
          },
          {
            question: "How long does a king or queen size bed take to assemble?",
            answer: "A queen or king bed without storage takes about 2 hrs to assemble. A double bed with storage takes about 3 hrs because the box base, partitions and lids are fitted before the slats. Large brands with many loose panels can take slightly longer."
          },
          {
            question: "Can the bed be assembled if it cannot go through the door assembled?",
            answer: "Yes. That is the usual approach. Our carpenter carries the flat-pack parts into the bedroom and builds the bed in place, which avoids damage in narrow corridors, lifts and staircases. If you are moving an existing bed, dismantling the old frame is booked as a separate job."
          },
          {
            question: "Which bed brands do you assemble?",
            answer: "We assemble double beds from Wakefit, Pepperfry, Urban Ladder, HomeTown, IKEA Hyderabad, Durian, Godrej Interio and online sellers on Amazon and Flipkart. Our carpenters read the brand manual, bring their own tools and check that the slat platform suits your mattress size before they leave."
          }
        ],
        keywords: [
          "double bed assembly near me",
          "king size bed assembly hyderabad",
          "queen bed assembly hyderabad",
          "storage bed assembly hyderabad",
          "wakefit bed assembly near me",
          "bed fitting carpenter hyderabad"
        ]
      }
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
        "Gas piston pair fitted and tensioned so the lid stays open on its own",
        "Storage base box, slat platform and headboard assembled in one visit",
        "Single and queen or king hydraulic beds from all major brands"
      ],
      imageUrl: "/images/carpentry/hydraulic-bed-assembly.webp",
      description: "Hydraulic lift-up storage bed expert assembly in Hyderabad — metal base box, dual piston pair fitting, pressure-calibration so lid stays open hands-free, wooden slat platform, and headboard. Handles HomeTown, Pepperfry, Urban Ladder, and Durian hydraulic beds.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Beds",
      optionGroups: [
        {
          name: "Select bed size",
          selection: "single",
          options: [
            {
              id: "single-hydraulic",
              name: "Single hydraulic bed",
              price: 1299,
              duration: "2 hrs"
            },
            {
              id: "double-hydraulic",
              name: "Double hydraulic bed (queen/king)",
              price: 1499,
              duration: "2 hrs 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Hydraulic Bed Assembly in Hyderabad | From ₹1,299",
        metaDescription: "Hydraulic bed assembly in Hyderabad from ₹1,299. Piston fitting, storage box & slat platform set up by trained carpenters. 30-day guarantee. Book today.",
        h1: "Hydraulic Storage Bed Assembly in Hyderabad",
        intro: "Hydraulic bed assembly in Hyderabad starts at ₹1,299 for a single hydraulic storage bed and takes about 2 hrs. A double hydraulic bed in queen or king size costs ₹1,499 and takes around 2 hrs 30 mins. These beds need more care than a regular frame: the storage box has to be perfectly square, and the gas pistons must be mounted on the correct side and angle so the platform lifts smoothly, stays open on its own and closes without slamming. Our carpenter assembles the base box, fixes the lifting brackets, installs the piston pair, builds the slat platform and headboard, then tests the lift with the mattress in place. We regularly set up hydraulic beds from Wakefit, Pepperfry, Urban Ladder, HomeTown, Durian and Amazon or Flipkart sellers in apartments across Gachibowli, Manikonda, Kompally and Miyapur. Prices are for labour; replacement pistons or missing brackets are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job carries a 30-day guarantee, and bookings are open every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking, part check and hardware sorting",
          "Storage base box assembly and squaring",
          "Hydraulic piston and lifting bracket installation",
          "Slat platform and headboard assembly",
          "Lift test with mattress and packaging waste gathered"
        ],
        exclusions: [
          "New gas pistons or brackets if the supplied ones are faulty",
          "Repair of an old hydraulic bed (booked as a repair service)",
          "Dismantling or removal of existing furniture"
        ],
        faqs: [
          {
            question: "How much does hydraulic bed assembly cost?",
            answer: "Hydraulic bed assembly costs ₹1,299 for a single bed and ₹1,499 for a double bed in queen or king size. The price covers labour for the base box, pistons, platform and headboard. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and hardware replacements are charged separately."
          },
          {
            question: "Why does my hydraulic bed lid not stay open?",
            answer: "Usually the pistons are mounted at the wrong point, on the wrong side, or their force rating does not match the mattress weight. During assembly our carpenter mounts them as the manual specifies and tests the lift with your mattress on top, so the platform stays open hands-free and closes gently."
          },
          {
            question: "How long does a hydraulic storage bed take to assemble?",
            answer: "A single hydraulic bed takes about 2 hrs, and a double hydraulic bed takes about 2 hrs 30 mins. The time includes building the storage box, fitting both pistons, assembling the slat platform and headboard, and a final lift test before the carpenter leaves your home."
          },
          {
            question: "Do you assemble Wakefit and Pepperfry hydraulic beds?",
            answer: "Yes. We assemble hydraulic beds from Wakefit, Pepperfry, Urban Ladder, HomeTown, Durian, Godrej Interio and sellers on Amazon and Flipkart. Our carpenters have assembled many lift-up storage beds over 20+ years of work and bring all tools needed for piston and bracket fitting."
          }
        ],
        keywords: [
          "hydraulic bed assembly near me",
          "hydraulic bed assembly hyderabad",
          "storage bed piston fitting hyderabad",
          "wakefit hydraulic bed assembly",
          "lift up storage bed assembly",
          "hydraulic bed fitting carpenter"
        ]
      }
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
      bullets: [
        "Day beds and diwans with or without pull-out drawers assembled",
        "Drawer runners aligned so drawers glide and close flush",
        "Back and side rails tightened for firm seating and sleeping"
      ],
      imageUrl: "/images/carpentry/day-bed-assembly.webp",
      description: "Day bed and diwan assembly in Hyderabad — flat wooden platform, bolster back-support rail, pull-out trundle drawer if present, and non-slip rubber leg feet. Commonly requested for balcony reading nooks and study rooms in Hyderabad apartments.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Beds",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "day-bed",
              name: "Day bed / diwan",
              price: 549,
              duration: "1 hr 10 mins"
            },
            {
              id: "with-2-drawers",
              name: "Day bed with 2 drawers",
              price: 919,
              duration: "1 hr 25 mins"
            },
            {
              id: "with-3-plus-drawers",
              name: "Day bed with 3+ drawers",
              price: 1049,
              duration: "3 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Day Bed & Diwan Assembly in Hyderabad | From ₹549",
        metaDescription: "Day bed and diwan assembly in Hyderabad from ₹549. Plain diwans and models with 2 or 3+ drawers fitted at home. 30-day guarantee. Book a carpenter now.",
        h1: "Day Bed & Diwan Assembly in Hyderabad",
        intro: "Day bed or diwan assembly in Hyderabad starts at ₹549 for a plain model and takes about 1 hr 10 mins. A day bed with 2 drawers costs ₹919 and takes around 1 hr 25 mins, while a day bed with 3 or more drawers is ₹1,049 and can take up to 3 hrs, because each drawer box is built and its runners are aligned. Diwans are popular in Hyderabad living rooms, study rooms and balcony corners as extra seating that turns into a guest bed. Our carpenter unpacks the carton, sorts the fittings, assembles the platform, back rail and arm panels, then fits drawers so they open fully and close flush. Pull-out trundle-style drawers get extra attention on the castors. We assemble day beds from Pepperfry, Urban Ladder, Wooden Street, IKEA Hyderabad and Amazon or Flipkart sellers in homes from Begumpet to Kokapet. Prices cover labour only. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, every job has a 30-day guarantee, and slots are available 8 AM to 9:30 PM, Monday to Sunday.",
        inclusions: [
          "Unpacking and sorting of fittings and panels",
          "Platform, back rail and side panel assembly",
          "Drawer box building and runner alignment on drawer models",
          "Levelling and a final sitting and sliding check",
          "Packaging debris gathered for disposal"
        ],
        exclusions: [
          "Missing or damaged parts from the seller",
          "Upholstery, cushion or mattress work",
          "Dismantling of an existing diwan or sofa"
        ],
        faqs: [
          {
            question: "What does day bed assembly cost in Hyderabad?",
            answer: "A plain day bed or diwan costs ₹549 to assemble. A day bed with 2 drawers is ₹919 and one with 3 or more drawers is ₹1,049. These are labour charges, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why does a diwan with drawers take longer?",
            answer: "Each drawer is a separate box with its own runners or castors. The carpenter builds every drawer, aligns the runners and checks that it slides smoothly and closes flush. That is why a day bed with 3 or more drawers can take up to 3 hrs."
          },
          {
            question: "Can you assemble a trundle or pull-out day bed?",
            answer: "Yes. Trundle and pull-out day beds are assembled like a drawer model: the main frame first, then the pull-out section with its castors. The carpenter tests that the lower bed rolls out fully and tucks back without scraping your floor tiles before finishing the job."
          }
        ],
        keywords: [
          "day bed assembly near me",
          "diwan assembly hyderabad",
          "diwan with drawers assembly",
          "trundle bed assembly hyderabad",
          "pepperfry day bed assembly",
          "carpenter for diwan fitting hyderabad"
        ]
      }
    },
    {
      id: "bunk-bed-assembly",
      name: "Loft / Bunk bed assembly",
      price: "Starts at ₹929",
      fixedRate: "₹929",
      numericPrice: 929,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "561 reviews",
      optionsCount: 1,
      bullets: [
        "Upper and lower frames bolted and guardrails checked for firmness",
        "Ladder fitted and every rung tested before children use it",
        "Optional wall anchoring for tall loft beds on request"
      ],
      imageUrl: "/images/carpentry/bunk-bed-assembly.webp",
      description: "Loft and bunk bed assembly in Hyderabad — upper and lower frame bolting, safety guardrail anchor point testing, integrated ladder rungs, and wall anti-tip bracket drilling on request. Popular for children rooms in gated communities across Miyapur, Bachupally, and Chandanagar.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Beds",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "loft-or-bunk",
              name: "Loft bed or bunk bed",
              price: 929,
              duration: "2 hrs 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bunk Bed & Loft Bed Assembly in Hyderabad | From ₹929",
        metaDescription: "Bunk and loft bed assembly in Hyderabad from ₹929. Frames, ladder and guardrails assembled and safety-checked for kids' rooms. Book a carpenter today.",
        h1: "Loft & Bunk Bed Assembly in Hyderabad",
        intro: "Loft or bunk bed assembly in Hyderabad costs ₹929 and usually takes about 2 hrs 30 mins. The price covers a standard two-tier bunk bed or a single loft bed with space underneath for a desk or storage. Because children climb and sleep on the upper tier, our carpenter treats this as a safety job: every bolt in the frame is tightened in sequence, the upper bed is squared on the lower one, guardrails are fixed and pushed for firmness, and the ladder is mounted and tested rung by rung. Tall loft beds can be anchored to the wall on request, which is useful in high-rise flats in Bachupally, Miyapur, Chandanagar and Kollur. We assemble metal and wooden bunk beds from IKEA Hyderabad, Pepperfry, Urban Ladder, Wakefit and Amazon or Flipkart sellers. Hardware is supplied by the brand, so missing bolts or damaged panels are not included in the labour charge. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee, and we visit 8 AM to 9:30 PM on all days.",
        inclusions: [
          "Unpacking and sorting of frame parts and bolts",
          "Lower and upper frame assembly with slats",
          "Guardrail and ladder fitting with a rung test",
          "Final stability check and packaging waste gathered"
        ],
        exclusions: [
          "Wall anchoring hardware and drilling unless requested",
          "Missing or broken parts that the seller must replace",
          "Separating a bunk bed into two single beds later"
        ],
        faqs: [
          {
            question: "How much does bunk bed assembly cost in Hyderabad?",
            answer: "Loft or bunk bed assembly costs ₹929 for labour and takes about 2 hrs 30 mins. The charge covers both tiers, the ladder and the guardrails. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work comes with a 30-day service guarantee."
          },
          {
            question: "Is a bunk bed safe once you assemble it?",
            answer: "Our carpenter tightens every joint, squares the upper tier, fixes the guardrails and tests the ladder before handing over. For tall loft beds we recommend wall anchoring, which can be done on request. Please also follow the brand's age and weight limits for the upper bunk."
          },
          {
            question: "Do you assemble metal bunk beds too?",
            answer: "Yes. We assemble both wooden and metal bunk and loft beds, including models from IKEA Hyderabad, Pepperfry, Urban Ladder and online sellers. Metal frames are bolted with the supplied hardware and checked for rattle, while wooden frames are also checked for slat spacing and squeaks."
          }
        ],
        keywords: [
          "bunk bed assembly near me",
          "loft bed assembly hyderabad",
          "bunk bed assembly hyderabad",
          "kids bunk bed fitting",
          "ikea loft bed assembly hyderabad",
          "metal bunk bed assembly near me"
        ]
      }
    },
    {
      id: "single-door-wardrobe-assembly",
      name: "Single door wardrobe assembly",
      price: "Starts at ₹599",
      fixedRate: "₹599",
      numericPrice: 599,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "876 reviews",
      optionsCount: 1,
      bullets: [
        "Carcass panels joined square so the door closes evenly",
        "Shelves, hanging rod and hinges fitted and adjusted",
        "Ideal for compact bedrooms, PG rooms and kids' rooms"
      ],
      imageUrl: "/images/carpentry/single-door-wardrobe-assembly.webp",
      description: "Single-door hinged wardrobe assembly in Hyderabad — side panel dowel joining, back board slot-fitting, fixed and adjustable shelf placement, hanging rail bracket fixing, 3D-adjustable cup hinge mounting, and handle alignment. Ideal for 1BHK apartments in Ameerpet, SR Nagar, and Mehdipatnam.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Wardrobes",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "single-door",
              name: "Single door wardrobe",
              price: 599,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Single Door Wardrobe Assembly Hyderabad | From ₹599",
        metaDescription: "Single door wardrobe assembly in Hyderabad from ₹599. Panels, shelves, hanging rod and hinges fitted and aligned at home. 30-day guarantee. Book now.",
        h1: "Single Door Wardrobe Assembly in Hyderabad",
        intro: "Single door wardrobe assembly in Hyderabad costs ₹599 and takes about 2 hrs. It suits the compact one-door almirahs and engineered-wood wardrobes bought for 1BHK flats, PG rooms and children's bedrooms in Ameerpet, SR Nagar, Mehdipatnam and Hitech City. Our carpenter unpacks the panels, sorts the cam locks, dowels and screws, builds the carcass on the floor, slides in the back panel and checks the diagonals so the cabinet is perfectly square before it is stood up. Shelves, the hanging rod, hinges, handle and any internal drawer are then fitted, and the door is adjusted until the gap is even and it closes softly. Wardrobes from Godrej Interio, Nilkamal, Spacewood, IKEA Hyderabad, Pepperfry and Amazon or Flipkart sellers are all handled. Wall anchoring to stop the unit tipping can be added if you request it. The price is labour only. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work is covered by a 30-day guarantee, and we take bookings Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting before assembly",
          "Carcass and back panel assembly checked for square",
          "Shelf, hanging rod, hinge and handle fitting",
          "Door gap adjustment and packaging debris gathered"
        ],
        exclusions: [
          "Anti-tip wall drilling unless you request it",
          "Missing or broken panels and fittings",
          "Steel almirah repair or old wardrobe dismantling"
        ],
        faqs: [
          {
            question: "What is the single door wardrobe assembly cost?",
            answer: "Single door wardrobe assembly costs ₹599 for labour and takes about 2 hrs. This covers the carcass, back panel, shelves, hanging rod, hinges and handle. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, so it is not an extra charge once work is done."
          },
          {
            question: "Will my wardrobe door close properly after assembly?",
            answer: "Yes. The carpenter squares the carcass before standing it up and then adjusts the hinges in all directions until the door sits flush with an even gap. If the door drifts within the 30-day guarantee period, we come back and readjust it at no extra cost."
          },
          {
            question: "Should a single door wardrobe be fixed to the wall?",
            answer: "Tall, narrow wardrobes can tip if a door is pulled hard or a child climbs the shelves, so wall anchoring is a sensible precaution. It is not included by default; tell us while booking and the carpenter will drill and fit the anti-tip bracket supplied with the wardrobe."
          }
        ],
        keywords: [
          "single door wardrobe assembly near me",
          "1 door wardrobe assembly hyderabad",
          "wardrobe assembly hyderabad",
          "almirah assembly near me",
          "ikea wardrobe assembly hyderabad",
          "carpenter for wardrobe fitting"
        ]
      }
    },
    {
      id: "double-door-wardrobe-assembly",
      name: "Double door wardrobe assembly",
      price: "Starts at ₹849",
      fixedRate: "₹849",
      numericPrice: 849,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "1,634 reviews",
      optionsCount: 1,
      bullets: [
        "Two-door wardrobes squared, doors aligned with an even centre gap",
        "Shelves, drawers, hanging rod and mirror panel fitted",
        "Soft-close and standard hinges adjusted for smooth closing"
      ],
      imageUrl: "/images/carpentry/double-door-wardrobe-assembly.webp",
      description: "Two-door wardrobe full assembly in Hyderabad — carcass panel joining, back panel fixing, internal shelf and hanging rail setup, soft-close hinge fitting with door gap equalization, mirror panel mounting if included, and handle placement. Standard for master bedrooms in Hyderabad 2BHK and 3BHK housing.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Wardrobes",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "double-door",
              name: "Double door wardrobe",
              price: 849,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Double Door Wardrobe Assembly Hyderabad | From ₹849",
        metaDescription: "Double door wardrobe assembly in Hyderabad from ₹849. Doors aligned, shelves, drawers and hanging rod fitted by expert carpenters. Book your slot now.",
        h1: "Double Door Wardrobe Assembly in Hyderabad",
        intro: "Double door wardrobe assembly in Hyderabad costs ₹849 and takes about 2 hrs. Two-door wardrobes are the standard choice for master and guest bedrooms in 2BHK and 3BHK flats, and most arrive flat-packed from Godrej Interio, Spacewood, Nilkamal, Pepperfry, Urban Ladder, IKEA Hyderabad or Amazon and Flipkart sellers. Our carpenter lays out every panel, sorts the fittings, assembles the carcass and back panel, and measures the diagonals so the frame is true. Internal shelves, drawers, the hanging rod and any mirror panel are fitted next. The two doors are then hung and the hinges adjusted until both doors meet with an even centre gap and close without rubbing. In gated communities across Kondapur, Nallagandla and Kukatpally, cartons usually come up by lift; where only stairs are available, assembling the wardrobe inside the room avoids scraping walls. Charges are for labour only, and missing parts are claimed from the seller. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, each job has a 30-day guarantee, and slots run 8 AM to 9:30 PM daily.",
        inclusions: [
          "Unpacking, panel layout and hardware sorting",
          "Carcass and back panel assembly checked for square",
          "Shelves, drawers, hanging rod and mirror panel fitting",
          "Door hanging and hinge adjustment for an even gap",
          "Packaging waste gathered after the job"
        ],
        exclusions: [
          "Wall anchoring unless you ask for it",
          "Missing or damaged parts from the seller",
          "Dismantling and removing an old wardrobe"
        ],
        faqs: [
          {
            question: "How much does double door wardrobe assembly cost?",
            answer: "Double door wardrobe assembly costs ₹849 for labour and takes around 2 hrs. The price includes carcass assembly, internal shelves and drawers, hanging rod, mirror panel if supplied, and door alignment. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why are my wardrobe doors uneven at the top?",
            answer: "Uneven doors usually mean the carcass is slightly out of square or the hinges are not adjusted. Our carpenter checks the diagonals during assembly and then sets each hinge for height, depth and side gap, so both doors line up evenly at the top and in the centre."
          },
          {
            question: "Can you assemble a Godrej or Spacewood two-door wardrobe?",
            answer: "Yes. We assemble engineered-wood wardrobes from Godrej Interio, Spacewood, Nilkamal, Zuari, Pepperfry, Urban Ladder and IKEA Hyderabad, along with online brands. Our carpenters follow each brand's manual and bring their own drills, hex keys and levelling tools to every booking."
          }
        ],
        keywords: [
          "double door wardrobe assembly near me",
          "2 door wardrobe assembly hyderabad",
          "wardrobe assembly hyderabad",
          "godrej wardrobe assembly near me",
          "spacewood wardrobe fitting hyderabad",
          "ikea wardrobe assembly hyderabad"
        ]
      }
    },
    {
      id: "three-door-wardrobe-assembly",
      name: "Three door wardrobe assembly",
      price: "Starts at ₹949",
      fixedRate: "₹949",
      numericPrice: 949,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.81,
      reviewsCount: "2,891 reviews",
      optionsCount: 1,
      bullets: [
        "Wide three-door carcass built and squared on site",
        "Drawers, shelves and hanging rods fitted to the brand's layout",
        "All three doors aligned with matching gaps"
      ],
      imageUrl: "/images/carpentry/three-door-wardrobe-assembly.webp",
      description: "3-door wardrobe complete assembly in Hyderabad — full carcass construction, three hinged door mounting with soft-close cup hinges, internal drawer unit assembly, trouser hanging rail, top cornice fitting, and final door gap calibration. Handles Godrej, Spacewood, Zuari, and Nilkamal wardrobes.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Wardrobes",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "three-door",
              name: "Three door wardrobe",
              price: 949,
              duration: "2 hrs 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Three Door Wardrobe Assembly Hyderabad | From ₹949",
        metaDescription: "Three door wardrobe assembly in Hyderabad from ₹949. Large carcass, drawers, shelves and three doors aligned at your home. 30-day guarantee. Book today.",
        h1: "Three Door Wardrobe Assembly in Hyderabad",
        intro: "Three door wardrobe assembly in Hyderabad costs ₹949 and takes about 2 hrs 30 mins. A three-door unit is wide and heavy, often with a full-length hanging section on one side and shelves and drawers on the other, so it must be built square to keep the doors aligned. Our carpenter unpacks and sorts the panels and fittings, assembles the carcass and partitions, fixes the back panel and checks that the diagonals match before the wardrobe is lifted upright. Drawers are built and their runners set, shelves and hanging rods are placed as per the layout, and all three doors are hung and adjusted until the gaps match. We handle three-door wardrobes from Godrej Interio, Spacewood, Zuari, Nilkamal, Pepperfry, Urban Ladder and Amazon or Flipkart sellers in flats across Jubilee Hills, Kokapet, Bachupally and Uppal. Wall anchoring is available on request. The charge is labour only; missing panels or fittings are replaced by the brand. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job has a 30-day guarantee, and we work 8 AM to 9:30 PM, seven days a week.",
        inclusions: [
          "Unpacking and sorting of panels and fittings",
          "Carcass, partition and back panel assembly",
          "Drawer building and runner alignment",
          "Shelf, hanging rod and door fitting with gap adjustment",
          "Packaging debris gathered in one place"
        ],
        exclusions: [
          "Anti-tip wall drilling unless requested",
          "Missing, wrong or damaged parts",
          "Disassembly of an old wardrobe before the new one"
        ],
        faqs: [
          {
            question: "What is the cost of three door wardrobe assembly?",
            answer: "Three door wardrobe assembly costs ₹949 for labour and takes about 2 hrs 30 mins. It covers the carcass, partitions, drawers, shelves, hanging rods and door alignment. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the job is covered by a 30-day guarantee."
          },
          {
            question: "Can one carpenter lift a three door wardrobe upright?",
            answer: "A three-door wardrobe is heavy once assembled, so the carpenter may ask for a helping hand from someone at home while standing it upright. Building it close to its final spot keeps the lift short and avoids dragging the unit across your floor tiles."
          },
          {
            question: "How do you keep three wardrobe doors aligned?",
            answer: "Alignment starts with a square carcass, so the carpenter checks diagonals before standing the wardrobe up. Each door is then hung and its hinges adjusted for height, depth and side gap until all three doors line up and close evenly. Any drift within 30 days is readjusted free."
          }
        ],
        keywords: [
          "three door wardrobe assembly near me",
          "3 door wardrobe assembly hyderabad",
          "wardrobe assembly hyderabad",
          "large wardrobe assembly near me",
          "godrej 3 door wardrobe fitting",
          "carpenter for wardrobe assembly hyderabad"
        ]
      }
    },
    {
      id: "four-door-wardrobe-assembly",
      name: "Four door wardrobe assembly",
      price: "Starts at ₹1,049",
      fixedRate: "₹1,049",
      numericPrice: 1049,
      timeEstimate: "3 hrs",
      warranty: "30 Days",
      rating: 4.79,
      reviewsCount: "1,473 reviews",
      optionsCount: 1,
      bullets: [
        "Large four-door wardrobes built, squared and safely stood up",
        "Internal drawers, shelves and hanging rods fitted to layout",
        "Hinged or bi-fold doors adjusted with even gaps throughout"
      ],
      imageUrl: "/images/carpentry/four-door-wardrobe-assembly.webp",
      description: "Large 4-door wardrobe expert assembly in Hyderabad — all panels joined and squared, four hinged or bi-fold doors with independent hinge adjustment, pull-out drawer assembly, adjustable shelf pin placement, and anti-tilt wall anchor drilling. Suited for luxury apartments in Jubilee Hills, Gachibowli, and Tellapur.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Wardrobes",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "four-door",
              name: "Four door wardrobe",
              price: 1049,
              duration: "3 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Four Door Wardrobe Assembly Hyderabad | From ₹1,049",
        metaDescription: "Four door wardrobe assembly in Hyderabad from ₹1,049. Large wardrobes with drawers & four doors built and aligned at home. 30-day guarantee. Book now.",
        h1: "Four Door Wardrobe Assembly in Hyderabad",
        intro: "Four door wardrobe assembly in Hyderabad costs ₹1,049 and takes about 3 hrs. These are the largest freestanding wardrobes we assemble, usually two connected carcasses or one long unit with multiple partitions, drawers and hanging sections. Our carpenter starts by unpacking and sorting every panel and fitting, then builds and squares the carcass, fixes partitions and back panels, assembles drawers on their runners, and places shelves and rods to the brand's layout. The four doors, hinged or bi-fold, are hung and adjusted one by one until the gaps are even and every door closes without touching its neighbour. Because a four-door wardrobe is tall and heavy, we recommend anchoring it to the wall, which is done on request. We regularly assemble large wardrobes from Godrej Interio, Spacewood, Pepperfry, Urban Ladder, HomeTown and IKEA Hyderabad in villas and apartments across Gachibowli, Tellapur, Jubilee Hills and Kompally. Labour only; missing parts go back to the seller. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, a 30-day guarantee applies, and visits run 8 AM to 9:30 PM daily.",
        inclusions: [
          "Unpacking, part check and hardware sorting",
          "Carcass, partition and back panel assembly",
          "Drawer building, shelf and hanging rod fitting",
          "Hanging and aligning all four doors",
          "Packaging waste gathered after assembly"
        ],
        exclusions: [
          "Wall anchoring and drilling unless chosen",
          "Missing or damaged parts from the brand",
          "Removing or dismantling an old wardrobe"
        ],
        faqs: [
          {
            question: "How much does four door wardrobe assembly cost in Hyderabad?",
            answer: "Four door wardrobe assembly costs ₹1,049 for labour and takes about 3 hrs. The price covers carcass assembly, internal drawers and shelves, hanging rods and alignment of all four doors. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, with a 30-day guarantee on the work."
          },
          {
            question: "Is wall anchoring needed for a four door wardrobe?",
            answer: "We strongly recommend it. A tall four-door wardrobe can tip forward if several doors are opened together or a drawer is pulled hard. Anchoring is done on request using the bracket supplied by the brand, so mention it while booking so the carpenter carries the right drill bits."
          },
          {
            question: "Will a four door wardrobe fit through my bedroom door?",
            answer: "Flat-pack four door wardrobes are delivered as panels, so they pass easily through standard doors, lifts and staircases. The carpenter assembles the wardrobe inside the bedroom close to where it will stand, then raises it into place with a helper to avoid scraping walls or flooring."
          }
        ],
        keywords: [
          "four door wardrobe assembly near me",
          "4 door wardrobe assembly hyderabad",
          "large wardrobe assembly hyderabad",
          "wardrobe fitting carpenter near me",
          "pepperfry wardrobe assembly hyderabad",
          "bi fold wardrobe assembly"
        ]
      }
    },
    {
      id: "sliding-door-wardrobe-assembly",
      name: "Sliding door wardrobe assembly",
      price: "Starts at ₹799",
      fixedRate: "₹799",
      numericPrice: 799,
      timeEstimate: "3 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.81,
      reviewsCount: "934 reviews",
      optionsCount: 1,
      bullets: [
        "Top and bottom tracks fitted level so doors glide without jumping",
        "Rollers adjusted and stoppers fixed for a soft, even close",
        "Internal shelves, drawers and hanging rods assembled"
      ],
      imageUrl: "/images/carpentry/sliding-wardrobe-assembly.webp",
      description: "Sliding door wardrobe assembly in Hyderabad — aluminium top and bottom track installation, door panel hanging on nylon roller system, stopper clip fitting, soft-brush seal placement, and internal shelf and hanging rod setup. Handles 2-door and 3-door sliding units from HomeTown, Pepperfry, and Durian.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Wardrobes",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "sliding-door",
              name: "Sliding door wardrobe",
              price: 799,
              duration: "3 hrs 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Sliding Wardrobe Assembly in Hyderabad | From ₹799",
        metaDescription: "Sliding door wardrobe assembly in Hyderabad from ₹799. Tracks levelled, rollers adjusted, shelves and rods fitted at home. Book an expert carpenter now.",
        h1: "Sliding Door Wardrobe Assembly in Hyderabad",
        intro: "Sliding door wardrobe assembly in Hyderabad costs ₹799 and takes about 3 hrs 30 mins. Sliding wardrobes save floor space in compact bedrooms, but they are less forgiving than hinged ones: if the carcass is even slightly out of square or the tracks are not level, the doors drift open, jump off the rail or leave an uneven gap. Our carpenter assembles and squares the carcass first, fixes the back panel and internal shelves, drawers and hanging rods, then installs the top and bottom tracks, hangs the doors on their rollers, adjusts the roller height until both doors run parallel, and fits stoppers so they close softly. We assemble two-door and three-door sliding wardrobes from Pepperfry, HomeTown, Durian, Godrej Interio, Urban Ladder and Amazon or Flipkart sellers in flats across Financial District, Madhapur, Kondapur and Attapur. Wall anchoring is added if you ask. Charges cover labour; missing rollers or damaged tracks are claimed from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee, and we visit 8 AM to 9:30 PM all week.",
        inclusions: [
          "Unpacking and sorting of panels, tracks and rollers",
          "Carcass, back panel and internal fitting assembly",
          "Top and bottom track installation and levelling",
          "Door hanging, roller adjustment and stopper fitting",
          "Packaging debris gathered after the job"
        ],
        exclusions: [
          "Replacement rollers or tracks if missing or damaged",
          "Wall anchoring unless requested",
          "Repair of an old sliding wardrobe (separate repair service)"
        ],
        faqs: [
          {
            question: "What is the sliding wardrobe assembly charge in Hyderabad?",
            answer: "Sliding door wardrobe assembly costs ₹799 for labour and takes about 3 hrs 30 mins. It includes carcass assembly, internal shelves and rods, track installation, door hanging and roller adjustment. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work has a 30-day guarantee."
          },
          {
            question: "Why do sliding wardrobe doors jump off the track?",
            answer: "Doors usually jump when the bottom track is not level, the carcass is out of square or the rollers are set at different heights. During assembly our carpenter levels both tracks, squares the frame and adjusts each roller, so the doors run parallel and stay on the rail."
          },
          {
            question: "Do you assemble three-door sliding wardrobes?",
            answer: "Yes. We assemble two-door and three-door sliding wardrobes, including models with mirror doors. Three-door units take a little more time to align because the middle door runs on a separate track, but the same labour charge applies for standard flat-pack sliding wardrobes."
          }
        ],
        keywords: [
          "sliding wardrobe assembly near me",
          "sliding door wardrobe assembly hyderabad",
          "sliding wardrobe fitting hyderabad",
          "wardrobe track alignment hyderabad",
          "pepperfry sliding wardrobe assembly",
          "mirror sliding wardrobe assembly"
        ]
      }
    },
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
      bullets: [
        "Tabletop, apron and legs bolted square with a wobble test at the end",
        "Leg levelling for uneven vitrified, marble or granite floors",
        "Priced by table size: 2 seater, 4 seater or 6+ seater"
      ],
      imageUrl: "/images/carpentry/dining-table-assembly.webp",
      description: "Wooden dining table assembly in Hyderabad for 2, 4 and 6+ seater tables: tabletop-to-frame bolting, leg fitting, levelling on tile or marble and a wobble check. Covers IKEA, Pepperfry, Urban Ladder and HomeTown flat-pack tables.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Dining",
      optionGroups: [
        {
          name: "Table size",
          selection: "single",
          options: [
            {
              id: "2-seater",
              name: "2 seater table",
              price: 349,
              duration: "45 mins"
            },
            {
              id: "4-seater",
              name: "4 seater table",
              price: 449,
              duration: "1 hr"
            },
            {
              id: "6-plus-seater",
              name: "6+ seater table",
              price: 549,
              duration: "1 hr 15 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Dining Table Assembly in Hyderabad | From ₹349",
        metaDescription: "Wooden dining table assembly in Hyderabad from ₹349. 2, 4 & 6+ seater IKEA, Pepperfry & Urban Ladder tables fitted and levelled. Book a carpenter today.",
        h1: "Wooden Dining Table Assembly in Hyderabad",
        intro: "Our carpenters assemble flat-pack and knock-down wooden dining tables at your home in Hyderabad, starting at ₹349 for a 2 seater table, which usually takes about 45 minutes. A 4 seater table costs ₹449 and takes around an hour, while a 6+ seater table costs ₹549 and needs roughly 1 hour 15 minutes. Most of the tables we build arrive as boxed kits from IKEA Hyderabad, Pepperfry, Urban Ladder, HomeTown or Amazon and Flipkart sellers, often delivered to the ground floor of a gated community and carried up by lift or stairs. The carpenter unpacks the cartons, sorts every bolt and dowel against the manual, joins the apron and legs to the top, then levels the table so it sits flat on vitrified tiles or marble. Prices cover labour only; missing fittings or replacement hardware are billed separately. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee, and slots run Monday to Sunday from 8 AM to 9:30 PM across Gachibowli, Kondapur, Miyapur and the rest of the city.",
        inclusions: [
          "Unpacking cartons and sorting bolts, dowels and cam locks",
          "Joining legs, apron and tabletop as per the manufacturer manual",
          "Levelling the legs and a final wobble test on your floor",
          "Packaging waste gathered into one pile for disposal"
        ],
        exclusions: [
          "Missing, broken or replacement hardware and parts",
          "Dining chair assembly (book chairs or a dining set separately)",
          "Dismantling an old dining table"
        ],
        faqs: [
          {
            question: "How much does dining table assembly cost in Hyderabad?",
            answer: "Dining table assembly costs ₹349 for a 2 seater table, ₹449 for a 4 seater table and ₹549 for a 6+ seater table. These are labour charges only. Any missing bolts or replacement parts are extra, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more once work is done."
          },
          {
            question: "How long does it take to assemble a wooden dining table?",
            answer: "A 2 seater table takes about 45 minutes, a 4 seater about an hour and a 6+ seater around 1 hour 15 minutes. Solid sheesham or marble-top tables can take a little longer because the top is heavy and needs two people to position safely on the frame."
          },
          {
            question: "Can you assemble an IKEA dining table bought in Hyderabad?",
            answer: "Yes. We regularly assemble IKEA Hyderabad dining tables along with Pepperfry, Urban Ladder, HomeTown, Wakefit and Amazon or Flipkart flat-pack models. Keep the manual and all hardware bags in the box; the carpenter checks every part before starting so nothing is missed during assembly."
          },
          {
            question: "Will the table wobble on my tiled floor?",
            answer: "No. After assembly the carpenter tightens every joint, adjusts the levelling feet if your table has them and checks the top for rock on the actual spot where it will stand. If a floor tile is uneven, he will point it out and suggest felt pads or a shim."
          }
        ],
        keywords: [
          "dining table assembly near me",
          "dining table assembly hyderabad",
          "ikea dining table assembly hyderabad",
          "pepperfry dining table assembly",
          "wooden dining table fitting at home",
          "6 seater dining table assembly cost"
        ]
      }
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
      bullets: [
        "Slide rails and leaf hinges set so the table opens without forcing",
        "Leaf alignment checked so the extended top sits flush",
        "Two sizes: 2 seater or 4+ seater extendable tables"
      ],
      imageUrl: "/images/carpentry/extendable-dining-table.webp",
      description: "Extendable butterfly-leaf dining table assembly in Hyderabad — central sliding mechanism fitting and smoothness check, leaf hinge alignment, rubber edge stopper installation, and leg leveling. Ideal for compact Hyderabad apartments where 4-seater expands to 8-seater for guests.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Dining",
      optionGroups: [
        {
          name: "Table size",
          selection: "single",
          options: [
            {
              id: "2-seater",
              name: "2 seater table",
              price: 499,
              duration: "1 hr 15 mins"
            },
            {
              id: "4-plus-seater",
              name: "4+ seater table",
              price: 649,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Extendable Dining Table Assembly Hyderabad | From ₹499",
        metaDescription: "Extendable dining table assembly in Hyderabad from ₹499. Slide rails, leaves and legs fitted and levelled for IKEA and Pepperfry tables. Book your slot now.",
        h1: "Extendable Dining Table Assembly in Hyderabad",
        intro: "Extendable dining table assembly in Hyderabad starts at ₹499 for a 2 seater table and takes about 1 hour 15 minutes. A larger 4+ seater extendable table costs ₹649 and usually needs around 2 hours, because the sliding mechanism and extra leaves must be fitted and tested in both positions. These tables are popular in compact 2BHK flats in Kukatpally, Manikonda and Nallagandla, where a small table has to open up for weekend guests. Our carpenter unpacks the kit, sorts the hardware, fits the runners or butterfly hinge, mounts the top and legs, and then opens and closes the table several times to check that the leaf lines up flush and the rails glide without sticking. We assemble models from IKEA Hyderabad, Pepperfry, Urban Ladder and online flat-pack brands. The price is for labour; spare runners or missing screws are charged at cost. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and every job has a 30-day guarantee. Book any day between 8 AM and 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting against the manual",
          "Fitting slide runners, butterfly or drop-in leaf mechanism",
          "Mounting the top and legs, then levelling",
          "Open-and-close test in both extended and compact positions",
          "Packaging waste collected in one place"
        ],
        exclusions: [
          "Replacement runners, hinges or missing hardware",
          "Chair assembly, which is booked separately",
          "Repair of a mechanism damaged in transit"
        ],
        faqs: [
          {
            question: "What is the cost of extendable dining table assembly?",
            answer: "Assembly costs ₹499 for a 2 seater extendable table and ₹649 for a 4+ seater table. The price covers the full build and a mechanism test. Spare runners or missing fittings are extra, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why does an extendable table take longer than a regular one?",
            answer: "The slide rails or butterfly hinge must be fitted precisely so the leaf lines up flush with the top. Our carpenter tests the table open and closed several times, so a 4+ seater usually takes about 2 hours compared with around an hour for a fixed table."
          },
          {
            question: "My extendable table's leaf does not sit level. Can you fix it during assembly?",
            answer: "Yes. Misaligned leaves are usually caused by uneven runner screws or a loose locating pin. Our carpenter adjusts the runners and pins during assembly. If a part arrived bent or cracked, he will show you the damage so you can claim a replacement from the seller."
          }
        ],
        keywords: [
          "extendable dining table assembly",
          "extendable dining table assembly hyderabad",
          "butterfly dining table assembly",
          "ikea extendable table assembly near me",
          "expandable dining table fitting"
        ]
      }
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
      bullets: [
        "Seat, backrest and legs bolted tight with an even stance",
        "Wooden, metal-leg and upholstered chairs covered",
        "Book 1 chair or a pair; larger sets suit the dining set option"
      ],
      imageUrl: "/images/carpentry/dining-chair-assembly.webp",
      description: "Dining chair assembly service in Hyderabad — backrest-to-seat joint bolting, all four leg socket tightening, rubber non-slip foot pad fitting, and structural stability check. Supports wooden, metal-legged, and upholstered dining chair models. Priced per chair.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Dining",
      optionGroups: [
        {
          name: "Number of chairs",
          selection: "single",
          options: [
            {
              id: "1-chair",
              name: "1 chair",
              price: 199,
              duration: "30 mins"
            },
            {
              id: "2-chairs",
              name: "2 chairs",
              price: 379,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Dining Chair Assembly in Hyderabad | From ₹199",
        metaDescription: "Dining chair assembly in Hyderabad from ₹199 per chair. Wooden, metal and upholstered chairs fitted tight with no wobble. Book a carpenter at home today.",
        h1: "Dining Chair Assembly in Hyderabad",
        intro: "Dining chair assembly in Hyderabad costs ₹199 for one chair, which takes about 30 minutes, or ₹379 for two chairs, which takes about an hour. Flat-pack dining chairs from IKEA Hyderabad, Pepperfry, Urban Ladder and Amazon sellers usually arrive with the backrest, seat and legs separate, and a loosely fitted chair starts creaking within weeks. Our carpenter unpacks each chair, sorts the bolts and Allen screws, joins the backrest to the seat frame, fits the legs and tightens every joint evenly so the chair stands square. Wooden, metal-legged and fully upholstered chairs are all covered. If you are buying a table along with four or more chairs, the dining table with chair option is usually better value. The price is for labour only; missing bolts or felt pads are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, work is covered by a 30-day guarantee, and our carpenters visit homes from Kompally to Kokapet every day between 8 AM and 9:30 PM.",
        inclusions: [
          "Unpacking chairs and sorting fasteners",
          "Joining backrest, seat and legs as per the manual",
          "Even tightening of all joints and a sit test for wobble",
          "Cartons and plastic gathered for disposal"
        ],
        exclusions: [
          "Replacement bolts, missing parts or new felt pads",
          "Re-upholstery or repair of damaged chairs",
          "Dining table assembly"
        ],
        faqs: [
          {
            question: "How much does it cost to assemble a dining chair?",
            answer: "Assembling one dining chair costs ₹199 and two chairs cost ₹379. The price covers the full build and a wobble test. For a table with four or more chairs, book the dining table with chair option instead. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does dining chair assembly take?",
            answer: "One chair takes about 30 minutes and a pair takes around an hour. Upholstered chairs with hidden bolts behind the seat fabric may take slightly longer. The carpenter tightens every joint evenly, so the chairs stay firm instead of loosening after a few weeks of daily use."
          },
          {
            question: "Do you assemble metal-leg and upholstered dining chairs?",
            answer: "Yes. We assemble solid wood, engineered wood, metal-leg and upholstered dining chairs from IKEA, Pepperfry, Urban Ladder, HomeTown and online brands. Our carpenter brings Allen keys, screwdrivers and a drill, so you only need the chair kit with all its hardware bags."
          }
        ],
        keywords: [
          "dining chair assembly near me",
          "dining chair assembly hyderabad",
          "ikea chair assembly hyderabad",
          "chair fitting carpenter near me",
          "upholstered dining chair assembly"
        ]
      }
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
        "Table and all chairs built in one visit, matched for height",
        "Final layout and level check where the set will stand",
        "Sets for 2, 4, 6 or 8 people"
      ],
      imageUrl: "/images/carpentry/dining-set-assembly.webp",
      description: "Complete dining set assembly in Hyderabad — table base and top fixed, all chairs assembled and ergonomically aligned at equal height, final floor level verification. Best value when booking table plus 4 or 6 chairs together. Covers sets from Pepperfry, HomeTown, and IKEA.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Dining",
      optionGroups: [
        {
          name: "Dining set size",
          selection: "single",
          options: [
            {
              id: "2-seater",
              name: "2 seater set",
              price: 699,
              duration: "55 mins"
            },
            {
              id: "4-seater",
              name: "4 seater set",
              price: 999,
              duration: "1 hr 35 mins"
            },
            {
              id: "6-seater",
              name: "6 seater set",
              price: 1299,
              duration: "2 hrs 20 mins"
            },
            {
              id: "8-seater",
              name: "8 seater set",
              price: 1499,
              duration: "3 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Dining Set Assembly in Hyderabad | From ₹699",
        metaDescription: "Dining table with chair assembly in Hyderabad from ₹699. 2, 4, 6 & 8 seater sets from IKEA & Pepperfry built and levelled in one visit. Book now online.",
        h1: "Dining Table with Chair Assembly in Hyderabad",
        intro: "Our dining set assembly service builds the table and every chair in one visit, starting at ₹699 for a 2 seater set that takes about 55 minutes. A 4 seater set costs ₹999 (about 1 hour 35 minutes), a 6 seater set costs ₹1,299 (about 2 hours 20 minutes) and an 8 seater set costs ₹1,499 (about 3 hours). Booking the set together works out cheaper than paying for the table and each chair separately. Most sets we assemble in Hyderabad come from IKEA, Pepperfry, Urban Ladder, HomeTown or Flipkart and arrive in several heavy cartons, so our carpenter plans the work around your lift or stair access. He unpacks everything, sorts hardware by piece, builds and levels the table, assembles each chair, then arranges the set and checks it for rock on your floor. Prices cover labour only; missing parts are extra. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, a 30-day guarantee applies, and visits are available from 8 AM to 9:30 PM all week in Kondapur, Tellapur, Uppal and beyond.",
        inclusions: [
          "Unpacking all cartons and sorting hardware per piece",
          "Full table assembly with leg levelling",
          "Assembly of every chair in the set",
          "Arranging the set and a final wobble check",
          "Packaging waste gathered for disposal"
        ],
        exclusions: [
          "Missing, damaged or replacement parts",
          "Dismantling or removal of your old dining set",
          "Wall-mounted crockery units or sideboards"
        ],
        faqs: [
          {
            question: "How much does dining set assembly cost in Hyderabad?",
            answer: "Dining set assembly costs ₹699 for a 2 seater set, ₹999 for 4 seats, ₹1,299 for 6 seats and ₹1,499 for 8 seats. Each price includes the table and all chairs. Hardware is extra if missing, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble a 6 seater dining set?",
            answer: "A 6 seater dining set usually takes about 2 hours 20 minutes, covering the table and all six chairs. A 4 seater takes around 1 hour 35 minutes, and an 8 seater takes about 3 hours. Marble-top tables may need an extra helper to lift the top safely."
          },
          {
            question: "Is it cheaper to book the table and chairs together?",
            answer: "Yes. A 4 seater set costs ₹999 when booked together, which is less than booking a table and four chairs separately. One carpenter builds everything in a single visit, so you also save time and get chairs and table checked for matching height."
          },
          {
            question: "Can you assemble an IKEA or Pepperfry dining set?",
            answer: "Yes. We assemble dining sets from IKEA Hyderabad, Pepperfry, Urban Ladder, HomeTown, Wakefit and Amazon or Flipkart sellers. Keep all cartons in one room and the manuals handy. The carpenter checks every part before starting and tells you at once if anything is missing."
          }
        ],
        keywords: [
          "dining set assembly near me",
          "dining table and chairs assembly hyderabad",
          "6 seater dining set assembly",
          "ikea dining set assembly hyderabad",
          "pepperfry dining set installation",
          "4 seater dining table assembly cost"
        ]
      }
    },
    {
      id: "utensil-rack-assembly",
      name: "Utensil rack assembly",
      price: "Starts at ₹269",
      fixedRate: "₹269",
      numericPrice: 269,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      rating: 4.78,
      reviewsCount: "834 reviews",
      optionsCount: 1,
      bullets: [
        "Freestanding or wall-mounted kitchen racks assembled and fixed",
        "Shelves set level so plates and bottles do not slide",
        "Wall fixing with plugs and screws when the rack needs it"
      ],
      imageUrl: "/images/carpentry/utensil-rack-assembly.webp",
      description: "Kitchen utensil rack assembly and wall-mounting in Hyderabad — anchor point marking, concrete or drywall drilling, stainless steel wall plug insertion, rack bracket mounting, and 15 kg load test. Handles freestanding and wall-mounted utensil racks, dish drainers, and spice holder units.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Dining",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "utensil-rack",
              name: "Utensil rack",
              price: 269,
              duration: "30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Utensil Rack Assembly in Hyderabad | From ₹269",
        metaDescription: "Utensil rack assembly in Hyderabad from ₹269. Kitchen racks, dish drainers and spice units assembled, levelled or wall-fixed by a carpenter. Book today.",
        h1: "Kitchen Utensil Rack Assembly in Hyderabad",
        intro: "Utensil rack assembly in Hyderabad costs ₹269 and usually takes about 30 minutes. We assemble freestanding steel and wooden kitchen racks, multi-tier dish drainers, corner racks and spice holders bought from IKEA Hyderabad, Amazon, Flipkart or local steel shops. Kitchens in most Hyderabad flats are compact, so a rack that leans or wobbles quickly becomes a hazard near the gas stove. Our carpenter unpacks the rack, sorts the screws and connectors, assembles each tier, levels it on the kitchen floor or counter and, where the design needs it, marks and fixes it to the wall with plugs and screws so it carries a full load of steel vessels. The price is labour only; extra brackets or replacement screws are charged separately. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more and the work is backed by a 30-day guarantee. We serve homes in Ameerpet, Kukatpally, Gachibowli, LB Nagar and across the city, Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and sorting rack parts and screws",
          "Assembly of all tiers, hooks and drip trays",
          "Levelling on floor or countertop",
          "Wall fixing with plugs and screws where the rack is designed for it"
        ],
        exclusions: [
          "Extra brackets, hooks or replacement hardware",
          "Drilling through tiles with concealed pipes or wiring",
          "Fitting modular kitchen baskets inside cabinets"
        ],
        faqs: [
          {
            question: "How much does utensil rack assembly cost?",
            answer: "Utensil rack assembly costs ₹269 and takes about 30 minutes for a standard rack. The price covers assembly, levelling and wall fixing where the rack is designed for it. Extra brackets or screws are charged separately, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you fix a utensil rack to a tiled kitchen wall?",
            answer: "Yes. Our carpenter drills through ceramic tiles with a tile bit, inserts wall plugs and screws the rack firmly. He avoids areas above or beside switchboards and pipes. If you are unsure where pipes run, show him the plumbing layout before drilling starts."
          },
          {
            question: "Do you assemble steel and wooden utensil racks?",
            answer: "Yes. We assemble stainless steel, powder-coated and wooden utensil racks, dish drainers and spice racks from IKEA, Amazon, Flipkart and local brands. The carpenter brings drills and bits, so you only need the rack kit and a clear patch of kitchen floor or wall."
          }
        ],
        keywords: [
          "utensil rack assembly near me",
          "kitchen rack fitting hyderabad",
          "dish rack installation near me",
          "steel utensil rack assembly",
          "kitchen stand assembly hyderabad"
        ]
      }
    },
    {
      id: "study-table-assembly",
      name: "Study table assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "7,318 reviews",
      optionsCount: 2,
      bullets: [
        "Desktop, legs and modesty panel squared so the desk stays rigid",
        "Drawer runners aligned so drawers close evenly",
        "Two options: desks without drawers or with drawers"
      ],
      imageUrl: "/images/carpentry/study-table-assembly.webp",
      description: "Study table and computer desk assembly in Hyderabad — desktop panel fixing, side pedestal drawer unit assembly, CPU tower holder mounting, cable management grommet installation, and leveling foot adjustment. Covers L-shaped, corner, and straight desk variants from Flipkart, Amazon, and Pepperfry brands.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Tables & desks",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "without-drawers",
              name: "Without drawers",
              price: 449,
              duration: "1 hr"
            },
            {
              id: "with-drawers",
              name: "With drawers",
              price: 699,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Study Table Assembly in Hyderabad | From ₹449",
        metaDescription: "Study table assembly in Hyderabad from ₹449. Computer desks and study tables with or without drawers built and levelled at home. Book a carpenter today.",
        h1: "Study Table Assembly in Hyderabad",
        intro: "Study table assembly in Hyderabad starts at ₹449 for a desk without drawers, which takes about an hour. A study table with drawers costs ₹699 and needs around 2 hours, because each drawer runner has to be aligned so the drawers glide and close evenly. Work-from-home desks, kids' study tables and computer tables are among the most common flat-pack orders we see in IT corridors such as Gachibowli, Madhapur, Hitec City and Kondapur, usually delivered by Amazon, Flipkart, Pepperfry, Wakefit or IKEA Hyderabad. Our carpenter unpacks the kit, lays out panels and fittings, joins the desktop to the legs or side panels, fits the modesty panel, keyboard tray or CPU stand if supplied, installs drawers, and levels the desk so your monitor does not tilt. Prices are for labour; missing cams, runners or screws are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and every assembly carries a 30-day guarantee. Bookings are open every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and sorting panels, cams, dowels and screws",
          "Desktop, legs or side panel and modesty panel assembly",
          "Drawer, keyboard tray and CPU stand fitting where supplied",
          "Levelling and a final stability check",
          "Packaging waste gathered for disposal"
        ],
        exclusions: [
          "Wall-mounted shelves above the desk (book separately)",
          "Missing or damaged parts and hardware",
          "Electrical work for sockets or lights"
        ],
        faqs: [
          {
            question: "How much does study table assembly cost in Hyderabad?",
            answer: "Study table assembly costs ₹449 for a desk without drawers and ₹699 for a desk with drawers. The price covers full assembly and levelling. Missing hardware is extra, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble a computer desk?",
            answer: "A simple computer desk without drawers takes about an hour. A desk with drawers, a keyboard tray or a hutch takes around 2 hours, since every drawer runner needs careful alignment. L-shaped corner desks fall in the drawer category because of their extra panels and joints."
          },
          {
            question: "Can you assemble a study table ordered from Amazon or Flipkart?",
            answer: "Yes. Many online study tables come with thin manuals and unlabelled hardware bags. Our carpenter has assembled hundreds of such kits from Amazon, Flipkart, Wakefit, Pepperfry and IKEA, sorts every fitting first and checks for missing parts before building, so you can raise a seller claim early."
          }
        ],
        keywords: [
          "study table assembly near me",
          "study table assembly hyderabad",
          "computer table assembly near me",
          "office desk assembly hyderabad",
          "wakefit study table installation",
          "ikea desk assembly hyderabad"
        ]
      }
    },
    {
      id: "standing-table-assembly",
      name: "Standing desk assembly",
      price: "Starts at ₹999",
      fixedRate: "₹999",
      numericPrice: 999,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Lifting columns, crossbar and motor control box fitted to the frame",
        "Desktop mounted square with cables routed clear of moving parts",
        "Full height range and memory presets tested before handover"
      ],
      imageUrl: "/images/carpentry/standing-table-assembly.webp",
      description: "Electric and manual standing desk assembly in Hyderabad: frame, lifting columns, motor and controller fitted, the desktop mounted and the full height range tested before we leave.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Tables & desks",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "standing-desk",
              name: "Standing / sit-stand desk",
              price: 999,
              duration: "2 hrs 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Standing Desk Assembly in Hyderabad | From ₹999",
        metaDescription: "Standing desk assembly in Hyderabad from ₹999. Electric and manual sit-stand desks fitted, wired and height-tested by an expert carpenter. Book a visit now.",
        h1: "Standing Desk Assembly in Hyderabad",
        intro: "Standing desk assembly in Hyderabad costs ₹999 and typically takes about 2 hours 30 minutes. A sit-stand desk is heavier and more technical than a regular table: the steel frame, lifting columns, motors, control box and handset must be fitted correctly or the desk will rise unevenly or stop halfway. Our carpenter unpacks both cartons, checks the frame and column parts against the manual, builds the frame, attaches the motor wiring, mounts your desktop with pilot holes so the screws hold, and routes cables away from the moving legs. He then runs the desk through its full height range, sets memory presets if the handset supports them and checks that the top stays level at every height. We handle electric and crank-type desks from brands sold on Amazon, Flipkart and IKEA Hyderabad, common in home offices in Hitec City, Financial District and Kokapet. The price covers labour; replacement motors or missing parts are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the job is covered by a 30-day guarantee. Book any day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and checking frame, column and motor parts",
          "Frame assembly and lifting column installation",
          "Desktop mounting with pilot holes",
          "Motor and handset wiring with cable routing",
          "Full height-range test and preset setup"
        ],
        exclusions: [
          "Replacement motors, control boxes or missing parts",
          "Monitor arm or wall shelf installation",
          "Electrical socket or extension wiring"
        ],
        faqs: [
          {
            question: "How much does standing desk assembly cost in Hyderabad?",
            answer: "Standing desk assembly costs ₹999 covering frame building, column and motor fitting, desktop mounting and a full height test. Missing parts or replacement motors are charged separately. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work carries a 30-day guarantee."
          },
          {
            question: "How long does it take to assemble an electric standing desk?",
            answer: "Most electric standing desks take about 2 hours 30 minutes. Dual-motor desks with a separate tabletop take the longest because the top needs pilot holes and careful centring on the frame. Our carpenter also tests every height and preset before handing the desk over."
          },
          {
            question: "My desktop is separate from the frame. Can you still assemble it?",
            answer: "Yes. Many buyers order the frame and a solid wood or engineered top separately. Our carpenter centres the frame on the top, drills pilot holes to the right depth so screws do not break through, and fixes it firmly. Keep both cartons together for the visit."
          }
        ],
        keywords: [
          "standing desk assembly near me",
          "standing desk assembly hyderabad",
          "electric standing desk installation",
          "sit stand desk assembly",
          "height adjustable desk assembly hyderabad"
        ]
      }
    },
    {
      id: "coffee-table-assembly",
      name: "Coffee table assembly",
      price: "Starts at ₹269",
      fixedRate: "₹269",
      numericPrice: 269,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Regular, foldable and nest-of-tables designs covered",
        "Lift-top and folding mechanisms tested for smooth action",
        "Legs levelled so the top sits flat on rugs and tiles"
      ],
      imageUrl: "/images/carpentry/coffee-table-assembly.webp",
      description: "Coffee table assembly in Hyderabad for regular, foldable and nest-of-tables designs, with tops fixed square, legs levelled and fold mechanisms tested.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Tables & desks",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "regular",
              name: "Regular coffee table",
              price: 269,
              duration: "30 mins"
            },
            {
              id: "foldable",
              name: "Foldable coffee table",
              price: 399,
              duration: "45 mins"
            },
            {
              id: "nest-of-tables",
              name: "Nest of tables",
              price: 499,
              duration: "1 hr 15 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Coffee Table Assembly in Hyderabad | From ₹269",
        metaDescription: "Coffee table assembly in Hyderabad from ₹269. Regular, foldable and nest of tables from IKEA & Pepperfry assembled and levelled at home. Book a slot now.",
        h1: "Coffee Table Assembly in Hyderabad",
        intro: "Coffee table assembly in Hyderabad starts at ₹269 for a regular coffee table and takes about 30 minutes. A foldable or lift-top coffee table costs ₹399 and takes around 45 minutes, while a nest of tables costs ₹499 and takes roughly 1 hour 15 minutes because each table in the set is built and sized to slide under the next. Living-room tables from IKEA Hyderabad, Pepperfry, Urban Ladder, Wakefit and Amazon usually come flat-packed with cam locks, dowels and storage shelves underneath. Our carpenter unpacks the box, sorts the fittings, joins the top, legs and lower shelf, fits drawers or lift-up hinges if present, and levels the table so it sits flat on tiles or a rug. Foldable designs get a few open-and-close cycles to make sure the mechanism locks properly. The price is for labour only; missing parts are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, every job has a 30-day guarantee, and we visit homes in Jubilee Hills, Begumpet, Kompally and nearby areas daily from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Top, legs, lower shelf and drawer assembly",
          "Lift-top or folding mechanism fitting and test",
          "Levelling and wobble check",
          "Packaging debris gathered for disposal"
        ],
        exclusions: [
          "Glass top cutting or replacement glass",
          "Missing or damaged parts and hardware",
          "Polishing or refinishing the table"
        ],
        faqs: [
          {
            question: "How much does coffee table assembly cost in Hyderabad?",
            answer: "A regular coffee table costs ₹269 to assemble, a foldable or lift-top coffee table costs ₹399 and a nest of tables costs ₹499. These are labour prices. Missing hardware is extra, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more after assembly."
          },
          {
            question: "How long does it take to assemble a coffee table?",
            answer: "A regular coffee table takes about 30 minutes, a foldable table about 45 minutes and a nest of tables around 1 hour 15 minutes. Tables with drawers or lift-up tops take the most time, as the hinges and runners must be adjusted for smooth movement."
          },
          {
            question: "Do you assemble lift-top coffee tables?",
            answer: "Yes. Lift-top tables are booked under the foldable option at ₹399. The carpenter fits the gas or spring hinges, checks that the top rises evenly and locks at working height, then adjusts the hinges if one side lifts faster than the other."
          }
        ],
        keywords: [
          "coffee table assembly near me",
          "coffee table assembly hyderabad",
          "ikea coffee table assembly",
          "nest of tables assembly",
          "lift top coffee table assembly",
          "centre table assembly hyderabad"
        ]
      }
    },
    {
      id: "side-table-assembly",
      name: "Side table assembly",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Side tables, end tables and bedside tables with drawers",
        "Drawer runners aligned for smooth, even closing",
        "Quick job that pairs well with bed or sofa assembly"
      ],
      imageUrl: "/images/carpentry/side-table-assembly.webp",
      description: "Side table and bedside table assembly in Hyderabad: legs, top, shelf and drawer fitted, levelled and checked so the table stands firm next to your sofa or bed.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Tables & desks",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "side-table",
              name: "Side table",
              price: 199,
              duration: "15 mins"
            },
            {
              id: "bedside-table",
              name: "Bedside table",
              price: 249,
              duration: "30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Side Table Assembly in Hyderabad | From ₹199",
        metaDescription: "Side table assembly in Hyderabad from ₹199. Side, end and bedside tables from IKEA, Pepperfry & Amazon assembled and levelled at home. Book a carpenter now.",
        h1: "Side Table & Bedside Table Assembly in Hyderabad",
        intro: "Side table assembly in Hyderabad costs ₹199 and takes about 15 minutes for a simple side or end table. A bedside table, which usually has a drawer or a small cabinet, costs ₹249 and takes about 30 minutes. These small pieces often arrive in the same delivery as a bed or sofa from IKEA Hyderabad, Pepperfry, Urban Ladder, Wakefit or Amazon, so many customers add them to a larger assembly visit. Our carpenter unpacks the box, sorts the screws and cam locks, fixes the legs or side panels to the top, fits the lower shelf, installs the drawer runners and checks that the drawer closes flush. He finishes by levelling the table so lamps and water glasses stay steady. Prices are for labour only; replacement knobs or missing screws cost extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee, and we visit flats and villas in Kondapur, Bachupally, Attapur and the rest of Hyderabad every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and fastener sorting",
          "Leg, top and lower shelf assembly",
          "Drawer and runner fitting for bedside tables",
          "Levelling and a stability check"
        ],
        exclusions: [
          "Missing, broken or replacement parts and knobs",
          "Wall-mounted floating bedside shelves",
          "Lamp or electrical fitting"
        ],
        faqs: [
          {
            question: "How much does side table assembly cost?",
            answer: "A side or end table costs ₹199 to assemble and a bedside table with a drawer costs ₹249. Both are labour-only prices. Missing knobs or screws are extra, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does bedside table assembly take?",
            answer: "A bedside table takes about 30 minutes, including drawer runner alignment. A plain side table takes about 15 minutes. If you are booking a pair of bedside tables with a bed, the carpenter can build all of them in the same visit."
          },
          {
            question: "Can I add side tables to a bed or sofa assembly booking?",
            answer: "Yes. Simply add the side table option to the same booking and our carpenter will assemble everything in one visit. Keep all cartons in the same room and the manuals handy so the hardware can be sorted for each piece before work starts."
          }
        ],
        keywords: [
          "side table assembly near me",
          "bedside table assembly hyderabad",
          "nightstand assembly near me",
          "end table assembly",
          "ikea bedside table assembly hyderabad"
        ]
      }
    },
    {
      id: "office-chair-assembly",
      name: "Office chair assembly",
      price: "Starts at ₹249",
      fixedRate: "₹249",
      numericPrice: 249,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "2,104 reviews",
      optionsCount: 3,
      bullets: [
        "Gas-lift cylinder seated firmly so the height lever works smoothly",
        "Tilt lock, armrests and lumbar support set up and adjusted to you",
        "Choose a no-wheel chair or a hydraulic chair with or without arms"
      ],
      imageUrl: "/images/carpentry/office-chair-assembly.webp",
      description: "Doorstep office and study chair assembly in Hyderabad: star base, castors, gas-lift cylinder, seat plate, backrest and armrests fitted and tested for smooth height, tilt and swivel. Works for mesh, executive and ergonomic chairs from Green Soul, Featherlite, IKEA and online brands.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Chairs & seating",
      optionGroups: [
        {
          name: "Select chair type",
          selection: "single",
          options: [
            {
              id: "without-wheels",
              name: "Without wheels",
              price: 249,
              duration: "20 mins"
            },
            {
              id: "hydraulic-with-arms",
              name: "Hydraulic with arm support",
              price: 299,
              duration: "30 mins"
            },
            {
              id: "hydraulic-without-arms",
              name: "Hydraulic without arm support",
              price: 299,
              duration: "30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Office Chair Assembly in Hyderabad | From ₹249",
        metaDescription: "Office chair assembly in Hyderabad from ₹249. Hydraulic, mesh, ergonomic and no-wheel chairs fitted at home in 20–30 mins. 30-day guarantee. Book now.",
        h1: "Office Chair Assembly in Hyderabad",
        intro: "Office chair assembly at your home in Hyderabad starts at ₹249 and usually takes 20 to 30 minutes. A chair without wheels costs ₹249 while a hydraulic chair, with or without arm support, costs ₹299. Our carpenter unboxes the chair, sorts the screws and fits the five-star base, castors, gas-lift cylinder, seat mechanism, backrest and armrests in the right order, then checks height adjustment, tilt tension and swivel before handing it over. Most of our bookings are for chairs delivered flat in a box by Amazon, Flipkart, Green Soul, Featherlite or IKEA Hyderabad for work-from-home setups in Gachibowli, Kondapur, Madhapur and Kukatpally. If you have bought several chairs for a home office or a small startup, each chair is billed separately and assembled one after another. Prices are for labour only; a missing bolt or a damaged cylinder has to come from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. Every job carries a 30-day workmanship guarantee, and you can book any day between 8 AM and 9:30 PM.",
        inclusions: [
          "Unpacking the chair and sorting all screws and parts",
          "Fitting base, castors, gas-lift cylinder, seat, backrest and armrests",
          "Height, tilt and swivel test with tension adjusted to your weight",
          "Packaging and plastic gathered in one place for disposal"
        ],
        exclusions: [
          "Replacement of missing or damaged parts such as cylinders or castors",
          "Repair of torn upholstery, mesh or foam",
          "Disassembly of an old chair (booked separately)"
        ],
        faqs: [
          {
            question: "How much does office chair assembly cost in Hyderabad?",
            answer: "Office chair assembly costs ₹249 for a chair without wheels and ₹299 for a hydraulic chair, with or without arm support. The price covers labour for one chair. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble an office chair?",
            answer: "A chair without wheels takes about 20 minutes, and a hydraulic chair takes about 30 minutes, including the function test. If you have bought several chairs for a home office, the carpenter assembles them one after another, so plan roughly half an hour per hydraulic chair."
          },
          {
            question: "Can you fix a chair that keeps sinking after I assembled it?",
            answer: "Often yes. A chair that sinks is usually caused by a cylinder not seated firmly in the base or seat plate. The carpenter refits it during a ₹299 hydraulic chair booking. If the gas cylinder itself is faulty, you will need a replacement from the seller or a hardware store."
          },
          {
            question: "Do you assemble gaming chairs under this service?",
            answer: "No, gaming chairs have a separate booking because they are heavier and include more adjustable parts, such as recline mechanisms, footrests and pillows. This service covers standard office and study chairs: chairs without wheels and hydraulic chairs with or without arm support, which are the most common work-from-home models."
          }
        ],
        keywords: [
          "office chair assembly near me",
          "office chair assembly hyderabad",
          "ergonomic chair assembly hyderabad",
          "study chair assembly at home",
          "ikea chair assembly hyderabad",
          "green soul chair assembly service"
        ]
      }
    },
    {
      id: "gaming-chair-assembly",
      name: "Gaming chair assembly",
      price: "Starts at ₹799",
      fixedRate: "₹799",
      numericPrice: 799,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Heavy backrest bolted to the seat with both side brackets aligned",
        "Recline, rocking lock, 4D armrests and footrest checked one by one",
        "Neck and lumbar pillows strapped in at a comfortable height"
      ],
      imageUrl: "/images/carpentry/gaming-chair-assembly.webp",
      description: "Gaming chair assembly at home in Hyderabad, covering the base, cylinder, recline mechanism, backrest, armrests, footrest and cushions. Each function is tested before the carpenter leaves.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Chairs & seating",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "gaming-chair",
              name: "Gaming chair",
              price: 799,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Gaming Chair Assembly in Hyderabad | From ₹799",
        metaDescription: "Gaming chair assembly in Hyderabad from ₹799. Recline, armrests, footrest and gas lift fitted and tested at home in about 1 hour. Book a carpenter today.",
        h1: "Gaming Chair Assembly in Hyderabad",
        intro: "Gaming chair assembly in Hyderabad costs ₹799 and takes about one hour at your home. Gaming chairs are heavier than regular office chairs, and the backrest has to be held in place while the side brackets are bolted to the seat, which is where most self-assembly attempts go wrong. Our carpenter fits the wheelbase and castors, inserts the gas-lift cylinder, mounts the seat and recline mechanism, attaches the backrest, armrests and any pull-out footrest, then straps in the neck and lumbar pillows. Before leaving, recline angle, rocking lock, armrest adjustment and height lever are each tested. We assemble chairs from Green Soul, Cellbell, Razer, Ant Esports and other brands shipped through Amazon and Flipkart to homes and hostels in Gachibowli, Hitech City, Ameerpet and Dilsukhnagar. The price is for labour; missing parts must be claimed from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work has a 30-day guarantee, and slots are open Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unboxing and laying out every bolt and bracket",
          "Base, castors, gas-lift cylinder and recline mechanism fitting",
          "Backrest, armrests, footrest and pillows attached",
          "Recline, rocking lock and height adjustment tested",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Missing, bent or broken parts from the seller",
          "Repair of torn leatherette or foam",
          "Disassembly of an old chair (booked separately)"
        ],
        faqs: [
          {
            question: "What is the gaming chair assembly cost in Hyderabad?",
            answer: "Gaming chair assembly costs ₹799 per chair, which covers the base, cylinder, recline mechanism, backrest, armrests, footrest and pillows. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. Hardware and missing parts are not included and must come from the seller."
          },
          {
            question: "How long does a gaming chair take to assemble?",
            answer: "Expect about one hour for a typical gaming chair. Models with a pull-out footrest, 4D armrests or a massage pad can take slightly longer because each mechanism is tested. The carpenter also tightens all backrest bolts again after the first recline test to prevent wobble."
          },
          {
            question: "Why does my gaming chair backrest wobble after assembly?",
            answer: "A wobbly backrest usually means the side bracket bolts were not fully tightened or were cross-threaded. During a ₹799 booking, the carpenter aligns both brackets, tightens the bolts evenly and checks the recline lever. Bent brackets cannot be repaired on site and need replacement from the seller."
          }
        ],
        keywords: [
          "gaming chair assembly near me",
          "gaming chair assembly hyderabad",
          "green soul gaming chair assembly",
          "gaming chair installation at home",
          "chair assembly service hyderabad"
        ]
      }
    },
    {
      id: "chair-assembly",
      name: "Chair assembly",
      price: "Starts at ₹249",
      fixedRate: "₹249",
      numericPrice: 249,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Legs, seat and backrest joined with every bolt tightened evenly",
        "Wobble check on tiles or marble with floor pads fitted",
        "Works for accent, cafe, folding and lounge chairs"
      ],
      imageUrl: "/images/carpentry/chair-assembly.webp",
      description: "Assembly of everyday chairs at home in Hyderabad, including accent chairs, cafe chairs, folding chairs and lounge chairs. Each joint is tightened and the chair is checked for wobble on your floor.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Chairs & seating",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "chair",
              name: "Chair (accent, cafe or folding)",
              price: 249,
              duration: "45 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Chair Assembly in Hyderabad | From ₹249 per Chair",
        metaDescription: "Chair assembly in Hyderabad from ₹249. Accent, cafe, folding and lounge chairs assembled at home in about 45 mins, wobble-checked. Book a carpenter now.",
        h1: "Chair Assembly Service in Hyderabad",
        intro: "Chair assembly at home in Hyderabad costs ₹249 per chair and takes about 45 minutes. This booking is for regular chairs that are not office, gaming or dining chairs: accent chairs for the living room, cafe-style chairs for the balcony, folding chairs, lounge chairs and occasional seating that arrives flat-packed from Pepperfry, IKEA Hyderabad, Urban Ladder, Amazon or Flipkart. The carpenter lays out every part, fixes the legs and seat frame, attaches the backrest and arms, tightens all bolts evenly, fits felt or rubber pads and checks the chair for wobble on your actual floor, since Hyderabad flats often have slightly uneven vitrified tiles or marble. If you have several chairs, each is priced separately. The fee covers labour; missing screws or broken parts must be claimed from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work carries a 30-day guarantee. Our carpenters have more than 20 years of experience and visit homes across Hyderabad from 8 AM to 9:30 PM, every day of the week.",
        inclusions: [
          "Unpacking and sorting fittings",
          "Leg, seat, backrest and armrest assembly",
          "Even bolt tightening and wobble check",
          "Floor protector pads fitted if supplied",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Office, gaming and dining chairs (separate bookings)",
          "Missing or broken parts",
          "Re-upholstery or cushion repair"
        ],
        faqs: [
          {
            question: "How much is chair assembly per chair in Hyderabad?",
            answer: "Chair assembly costs ₹249 per chair for accent, cafe, folding and lounge chairs. Each additional chair is billed at the same rate. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. The price covers labour only, while hardware and missing parts come from the seller."
          },
          {
            question: "Which chairs come under this chair assembly service?",
            answer: "This service covers chairs that do not have their own booking, including accent chairs, cafe chairs, folding chairs, lounge chairs and occasional seating. Office chairs, gaming chairs, dining chairs, bar stools and baby high chairs are listed separately because their parts and assembly times are different."
          },
          {
            question: "My new chair wobbles. Can the carpenter fix it?",
            answer: "Yes. Most wobble comes from bolts tightened in the wrong order or uneven floor tiles. The carpenter loosens the joints, squares the frame, tightens everything evenly and adds pads where needed, all within the ₹249 booking. A bent leg or cracked frame needs a replacement part from the seller."
          }
        ],
        keywords: [
          "chair assembly near me",
          "chair assembly hyderabad",
          "accent chair assembly hyderabad",
          "folding chair assembly service",
          "ikea chair assembly hyderabad",
          "furniture chair fitting at home"
        ]
      }
    },
    {
      id: "stool-assembly",
      name: "Stool assembly",
      price: "Starts at ₹179",
      fixedRate: "₹179",
      numericPrice: 179,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Foot stools and seating stools, wooden or metal",
        "Legs and rungs joined square so the stool sits flat",
        "Quick 30 to 45 minute job, ideal to add to a bigger booking"
      ],
      imageUrl: "/images/carpentry/stool-assembly.webp",
      description: "Foot stool and seating stool assembly at home in Hyderabad. Legs, rungs and seat top are fitted square and checked so the stool sits flat.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Chairs & seating",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "foot-stool",
              name: "Foot stool",
              price: 179,
              duration: "30 mins"
            },
            {
              id: "seating-stool",
              name: "Seating stool",
              price: 249,
              duration: "45 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Stool Assembly in Hyderabad | From ₹179",
        metaDescription: "Stool assembly in Hyderabad from ₹179. Foot stools and seating stools assembled at home in 30–45 mins, levelled and wobble-free. Book a carpenter now.",
        h1: "Stool Assembly in Hyderabad",
        intro: "Stool assembly in Hyderabad starts at ₹179 for a foot stool, which takes about 30 minutes. A seating stool, such as a kitchen, dressing table or plant stool, costs ₹249 and takes about 45 minutes. Small stools seem easy, but a stool with legs that are not square will rock on every floor, so our carpenter assembles the legs and rungs first, checks the diagonals, and then fixes the seat top and tightens everything evenly. Upholstered ottoman-style foot stools have their legs screwed into the base plates at the correct angle. Many customers add a stool to a larger booking, such as a dressing table or sofa, delivered by Pepperfry, IKEA Hyderabad, Wakefit or Amazon. This saves a separate visit to flats in Manikonda, Nizampet, Miyapur or Attapur. Prices cover labour only, and missing hardware comes from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and each job is covered by a 30-day guarantee. Book any day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and checking all parts",
          "Leg, rung and seat assembly",
          "Squaring and even tightening for a flat, steady stool",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Bar stools (separate booking)",
          "Missing or broken parts",
          "Cushion or fabric repair"
        ],
        faqs: [
          {
            question: "What does stool assembly cost in Hyderabad?",
            answer: "Stool assembly costs ₹179 for a foot stool and ₹249 for a seating stool, per stool. These prices cover labour for assembly and levelling. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. Any missing screws or damaged legs must be replaced by the seller."
          },
          {
            question: "What is the difference between a foot stool and a seating stool?",
            answer: "A foot stool is a low piece for resting your feet or a small ottoman, and it takes about 30 minutes to assemble. A seating stool is taller and made for sitting, such as a kitchen or dressing table stool. It has more rungs and takes about 45 minutes."
          },
          {
            question: "Are bar stools included in this booking?",
            answer: "No, bar stools have their own booking because they are taller and often include a footrest ring, swivel plate or gas lift that needs extra time. Use this service for foot stools and regular seating stools. A bar stool can be added to the same visit if you book both together."
          }
        ],
        keywords: [
          "stool assembly near me",
          "stool assembly hyderabad",
          "foot stool assembly",
          "ottoman assembly hyderabad",
          "kitchen stool assembly at home"
        ]
      }
    },
    {
      id: "bench-assembly",
      name: "Bench assembly",
      price: "Starts at ₹249",
      fixedRate: "₹249",
      numericPrice: 249,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Entryway, dining, bed-end and shoe-storage benches",
        "Storage lid hinges and lid stays fitted for a soft, even close",
        "Frame squared and levelled so the bench does not rock"
      ],
      imageUrl: "/images/carpentry/bench-assembly.webp",
      description: "Bench assembly at home in Hyderabad for entryway, dining, bedroom-end and storage benches. Lids and hinges are aligned so storage benches open and close smoothly.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Chairs & seating",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "without-storage",
              name: "Without storage",
              price: 249,
              duration: "45 mins"
            },
            {
              id: "with-storage",
              name: "With storage",
              price: 319,
              duration: "50 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bench Assembly in Hyderabad | From ₹249",
        metaDescription: "Bench assembly in Hyderabad from ₹249. Dining, entryway and storage benches assembled at home in 45–50 mins with lid hinges aligned. Book a carpenter.",
        h1: "Bench Assembly in Hyderabad",
        intro: "Bench assembly in Hyderabad starts at ₹249 for a bench without storage, which takes about 45 minutes. A storage bench with a lift-up lid or a shoe compartment costs ₹319 and takes about 50 minutes. Benches are popular in compact flats in Kokapet, Narsingi and Bachupally because they combine seating with a place for shoes, blankets or toys. They are usually delivered flat-packed by Pepperfry, IKEA Hyderabad, Wakefit, Amazon or Flipkart. Our carpenter joins the side panels and legs, fixes the seat or box, fits the lid hinges and gas or friction lid stays, and checks that the lid closes evenly without pinching. The bench is then levelled so it does not rock on tiled floors. If the bench is part of a dining set, the matching chairs can be booked in the same visit. Prices cover labour only, and missing parts must be replaced by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work has a 30-day guarantee. We serve all of Hyderabad, 8 AM to 9:30 PM daily.",
        inclusions: [
          "Unpacking and sorting hardware",
          "Frame, seat and storage box assembly",
          "Lid hinge and lid stay fitting on storage benches",
          "Levelling and wobble check",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Wall anchoring of tall bench-and-rack units unless booked",
          "Missing or broken parts",
          "Upholstery or cushion repair"
        ],
        faqs: [
          {
            question: "How much does bench assembly cost in Hyderabad?",
            answer: "Bench assembly costs ₹249 for a bench without storage and ₹319 for a storage bench with a lid or compartment. Both prices cover labour for one bench. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. Hardware and missing parts are supplied by the seller."
          },
          {
            question: "How long does it take to assemble a storage bench?",
            answer: "A storage bench takes about 50 minutes, compared with about 45 minutes for a plain bench. The extra time is used to fit the lid hinges and the lid stay, which stops the lid from slamming. The carpenter then adjusts the lid so it closes flush and evenly."
          },
          {
            question: "Can you assemble a dining bench with the dining table?",
            answer: "Yes. You can book the dining bench here at ₹249 or ₹319 if it has storage, and book the dining table under the dining section in the same visit. The carpenter assembles both and checks that the bench height matches the table before leaving."
          }
        ],
        keywords: [
          "bench assembly near me",
          "bench assembly hyderabad",
          "storage bench assembly",
          "shoe bench assembly hyderabad",
          "dining bench assembly at home"
        ]
      }
    },
    {
      id: "sofa-assembly",
      name: "Sofa assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr 15 mins",
      warranty: "30 Days",
      optionsCount: 4,
      bullets: [
        "1 to 4 seater sofas, including box-delivered and modular models",
        "Arms, backrest and seat modules bolted and bracketed tightly",
        "Legs levelled and the frame checked for creaks before handover"
      ],
      imageUrl: "/images/carpentry/sofa-assembly.webp",
      description: "Sofa assembly at home in Hyderabad for 1 to 4 seater sofas, covering the legs, arms, backrest, seat modules and connecting brackets. The sofa is aligned, levelled and checked for any creak before the carpenter leaves.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Number of seats",
          selection: "single",
          options: [
            {
              id: "1-seater",
              name: "1 seater",
              price: 449,
              duration: "1 hr 15 mins"
            },
            {
              id: "2-seater",
              name: "2 seater",
              price: 599,
              duration: "1 hr 50 mins"
            },
            {
              id: "3-seater",
              name: "3 seater",
              price: 749,
              duration: "2 hrs 20 mins"
            },
            {
              id: "4-seater",
              name: "4 seater",
              price: 849,
              duration: "2 hrs 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Sofa Assembly in Hyderabad | From ₹449",
        metaDescription: "Sofa assembly in Hyderabad from ₹449. 1 to 4 seater sofas from Wakefit, IKEA and Pepperfry assembled at home, levelled and creak-checked. Book today.",
        h1: "Sofa Assembly in Hyderabad",
        intro: "Sofa assembly in Hyderabad starts at ₹449 for a single-seater and takes about 1 hour 15 minutes. A 2-seater costs ₹599 and takes about 1 hour 50 minutes, a 3-seater costs ₹749 and takes about 2 hours 20 minutes, and a 4-seater costs ₹849 and takes about 2 hours 30 minutes. Sofas from Wakefit, Sleepyhead, IKEA Hyderabad, Pepperfry and Urban Ladder often arrive in several cartons, especially when the delivery team has to carry them up stairs or fit them into a small lift in an older Ameerpet or Himayatnagar building. Our carpenter fixes the legs, attaches the arms and backrest, connects the seat modules with their brackets and tightens every bolt so the frame does not creak. The sofa is then placed, aligned and levelled on your floor. Cushions are fitted back into place, and the cartons are stacked together for disposal. Prices cover labour only; missing bolts or torn fabric must be resolved by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work has a 30-day guarantee. Bookings are open from 8 AM to 9:30 PM, seven days a week.",
        inclusions: [
          "Unpacking all cartons and sorting fittings",
          "Leg, arm, backrest and seat module assembly",
          "Connector bracket fitting between modules",
          "Placement, alignment and levelling",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Fabric, foam or upholstery repair",
          "Missing or broken parts from the seller",
          "Dismantling an old sofa or moving it out (separate)"
        ],
        faqs: [
          {
            question: "What is the sofa assembly cost in Hyderabad?",
            answer: "Sofa assembly costs ₹449 for a 1-seater, ₹599 for a 2-seater, ₹749 for a 3-seater and ₹849 for a 4-seater. The price covers labour for assembly, alignment and levelling. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does a 3 seater sofa take to assemble?",
            answer: "A 3-seater sofa takes about 2 hours 20 minutes, including unpacking, fixing the legs and arms, bracketing the backrest and seat modules, and levelling it on your floor. Modular sofas that arrive in many separate boxes may take slightly longer because each module must be aligned individually."
          },
          {
            question: "Do you assemble a 3+2 sofa set in one visit?",
            answer: "Yes. Select the 3-seater at ₹749 and the 2-seater at ₹599 in the same booking, and one carpenter will assemble both during the visit. If you have also bought a recliner or a corner sofa, add it from its own section so the carpenter has enough time planned."
          }
        ],
        keywords: [
          "sofa assembly near me",
          "sofa assembly hyderabad",
          "wakefit sofa assembly hyderabad",
          "ikea sofa assembly hyderabad",
          "3 seater sofa assembly",
          "sofa installation at home"
        ]
      }
    },
    {
      id: "l-shaped-sofa-assembly",
      name: "L-shaped sofa assembly",
      price: "Starts at ₹599",
      fixedRate: "₹599",
      numericPrice: 599,
      timeEstimate: "1 hr 15 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "2 or 3 seats with chaise, on the left or right side",
        "Connector brackets fitted so the sections do not separate",
        "Cushions aligned flush and the full sofa levelled on your floor"
      ],
      imageUrl: "/images/carpentry/l-shaped-sofa-assembly.webp",
      description: "L-shaped sofa assembly at home in Hyderabad, with seat sections and the chaise lounger joined using connector brackets. Every module is aligned so cushions sit flush and the sofa does not drift apart.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Select size",
          selection: "single",
          options: [
            {
              id: "2-seats-chaise",
              name: "2 seats & chaise lounger",
              price: 599,
              duration: "1 hr 15 mins"
            },
            {
              id: "3-seats-chaise",
              name: "3 seats & chaise lounger",
              price: 749,
              duration: "1 hr 35 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "L-Shaped Sofa Assembly in Hyderabad | From ₹599",
        metaDescription: "L-shaped sofa assembly in Hyderabad from ₹599. Seats and chaise lounger joined, bracketed and levelled at home in under 2 hours. Book a carpenter now.",
        h1: "L-Shaped Sofa Assembly in Hyderabad",
        intro: "L-shaped sofa assembly in Hyderabad starts at ₹599 for two seats with a chaise lounger and takes about 1 hour 15 minutes. A larger L-shape with three seats and a chaise costs ₹749 and takes about 1 hour 35 minutes. L-shaped sofas are the default choice for living rooms in 2BHK and 3BHK gated-community flats in Kondapur, Kokapet and Tellapur. They usually arrive as two or three heavy modules from Wakefit, Pepperfry, Urban Ladder, IKEA Hyderabad or online sellers on Amazon and Flipkart. Our carpenter fixes the legs to each module, checks whether your chaise is designed for the left or right side, attaches the arms and backrest, and links the sections with the supplied connector brackets so they do not drift apart when someone sits down. Seat cushions are then aligned flush, and the full L is levelled on your floor. Prices cover labour only; damaged fabric or missing connectors must be claimed from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work is covered by a 30-day guarantee. Bookings are open every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking modules and sorting fittings",
          "Leg, arm and backrest fitting on each module",
          "Connector brackets between seats and chaise",
          "Cushion alignment, levelling and placement",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Changing the chaise side if the frame is not reversible",
          "Upholstery, foam or fabric repair",
          "Missing or broken parts"
        ],
        faqs: [
          {
            question: "How much does L-shaped sofa assembly cost?",
            answer: "L-shaped sofa assembly costs ₹599 for two seats with a chaise lounger and ₹749 for three seats with a chaise lounger. The price covers labour for joining, bracketing and levelling all modules. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can the chaise be moved from the left side to the right side?",
            answer: "Only if the manufacturer made the chaise reversible, which is common in many IKEA and modular sofas. The carpenter checks the bracket positions on site. If the frame supports both sides, it can be assembled the way you want during the same ₹599 or ₹749 booking."
          },
          {
            question: "Why do the sections of my L-shaped sofa keep separating?",
            answer: "This usually happens because the connector brackets were not fitted or were installed at different heights. The carpenter lifts each module, refits the brackets correctly and levels the legs so the sections stay together. If the brackets are missing from the box, request them from the seller."
          }
        ],
        keywords: [
          "l shaped sofa assembly near me",
          "l shaped sofa assembly hyderabad",
          "sectional sofa assembly hyderabad",
          "sofa with chaise assembly",
          "wakefit l shape sofa assembly"
        ]
      }
    },
    {
      id: "corner-sofa-assembly",
      name: "Corner sofa assembly",
      price: "Starts at ₹599",
      fixedRate: "₹599",
      numericPrice: 599,
      timeEstimate: "50 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Corner module and side sections joined into one solid unit",
        "Sofa bed mechanism opened and closed several times to test it",
        "Fits snugly into the room corner with walls protected"
      ],
      imageUrl: "/images/carpentry/corner-sofa-assembly.webp",
      description: "Corner sofa and corner sofa bed assembly at home in Hyderabad, including the corner module, seat sections and the sofa bed mechanism. The bed mechanism is tested for smooth opening and closing.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "corner-sofa",
              name: "Corner sofa",
              price: 599,
              duration: "50 mins"
            },
            {
              id: "corner-sofa-bed",
              name: "Corner sofa bed",
              price: 869,
              duration: "2 hrs 15 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Corner Sofa Assembly in Hyderabad | From ₹599",
        metaDescription: "Corner sofa assembly in Hyderabad from ₹599. Corner sofas and corner sofa beds assembled at home, bracketed, levelled and tested. Book a carpenter now.",
        h1: "Corner Sofa Assembly in Hyderabad",
        intro: "Corner sofa assembly in Hyderabad starts at ₹599 for a standard corner sofa and takes about 50 minutes. A corner sofa bed, with its pull-out or fold-out sleeping section, costs ₹869 and takes about 2 hours 15 minutes because the bed mechanism needs careful fitting and testing. Corner sofas make good use of space in square living rooms and are common in newer flats in Gachibowli, Puppalaguda and Pragathi Nagar. Deliveries from IKEA Hyderabad, Pepperfry, Urban Ladder and online stores usually include a separate corner module and two side sections. Our carpenter fixes the legs, attaches the backrests, joins the corner block to each side with brackets, and positions the unit so it sits squarely in the corner without scraping the wall paint. For sofa beds, the mechanism is opened and closed several times to make sure it runs smoothly, locks in place, and does not catch the fabric. Prices cover labour only. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work comes with a 30-day guarantee. Book any day between 8 AM and 9:30 PM.",
        inclusions: [
          "Unpacking and sorting fittings",
          "Corner module and side section assembly",
          "Bracket joining, levelling and positioning",
          "Sofa bed mechanism fitting and open/close test",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Fabric, foam or mattress repair",
          "Missing or broken parts or mechanisms",
          "Moving the sofa between floors without lift access"
        ],
        faqs: [
          {
            question: "What does corner sofa assembly cost in Hyderabad?",
            answer: "Corner sofa assembly costs ₹599 for a standard corner sofa and ₹869 for a corner sofa bed with a pull-out or fold-out mechanism. Both prices are for labour only. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why does a corner sofa bed take longer to assemble?",
            answer: "A corner sofa bed takes about 2 hours 15 minutes because the sleeping mechanism must be fitted, aligned and tested several times. The carpenter checks that it opens smoothly, locks in position and folds back without pinching the fabric. A plain corner sofa takes about 50 minutes."
          },
          {
            question: "Is a corner sofa the same as an L-shaped sofa?",
            answer: "Not always. A corner sofa has a separate square corner seat that joins two side sections, while an L-shaped sofa usually ends in a chaise lounger. If your sofa includes a chaise, book L-shaped sofa assembly instead, as its timing and bracket setup are different."
          }
        ],
        keywords: [
          "corner sofa assembly near me",
          "corner sofa assembly hyderabad",
          "corner sofa bed assembly",
          "sectional sofa installation hyderabad",
          "ikea corner sofa assembly"
        ]
      }
    },
    {
      id: "sofa-cum-bed-assembly",
      name: "Sofa cum bed assembly",
      price: "Starts at ₹549",
      fixedRate: "₹549",
      numericPrice: 549,
      timeEstimate: "1 hr 35 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Pull-out and fold-down convertible models",
        "Mechanism tested until it opens flat and closes without force",
        "Ideal for guest rooms and compact 1BHK or 2BHK living rooms"
      ],
      imageUrl: "/images/carpentry/sofa-cum-bed-assembly.webp",
      description: "Sofa cum bed assembly at home in Hyderabad, covering pull-out and fold-down convertible models. The frame is assembled and the bed mechanism is tested so it opens flat and closes back easily.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Select mechanism",
          selection: "single",
          options: [
            {
              id: "pull-out",
              name: "Pull-out sofa cum bed",
              price: 549,
              duration: "1 hr 35 mins"
            },
            {
              id: "convertible",
              name: "Convertible (fold-down) sofa cum bed",
              price: 749,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Sofa Cum Bed Assembly in Hyderabad | From ₹549",
        metaDescription: "Sofa cum bed assembly in Hyderabad from ₹549. Pull-out and convertible sofa beds assembled at home, mechanism tested open and closed. Book a carpenter.",
        h1: "Sofa Cum Bed Assembly in Hyderabad",
        intro: "Sofa cum bed assembly in Hyderabad starts at ₹549 for a pull-out model and takes about 1 hour 35 minutes. A convertible or fold-down sofa cum bed, where the backrest drops flat to form the bed, costs ₹749 and takes about 2 hours. Sofa cum beds are popular in compact 1BHK and 2BHK flats in Ameerpet, Kukatpally and LB Nagar, where the living room also has to work as a guest room. Most arrive flat-packed from Wakefit, Pepperfry, Furny, IKEA Hyderabad, or sellers on Amazon and Flipkart. Our carpenter assembles the base frame and arms, fits the slatted bed platform or click-clack hinge, attaches the backrest and runs the mechanism through several full cycles. It must open flat, lock securely, and close without force or pinching fabric. The legs are then levelled so the sofa does not rock in either position. Prices cover labour only; faulty mechanisms or missing parts must be claimed from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work has a 30-day guarantee. Booking hours are 8 AM to 9:30 PM daily.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Base frame, arm and backrest assembly",
          "Bed platform or click-clack mechanism fitting",
          "Several open-and-close test cycles",
          "Levelling and placement"
        ],
        exclusions: [
          "Mattress, foam or fabric repair",
          "Replacement of faulty mechanisms",
          "Disassembly of an old sofa (separate)"
        ],
        faqs: [
          {
            question: "How much is sofa cum bed assembly in Hyderabad?",
            answer: "Sofa cum bed assembly costs ₹549 for a pull-out model and ₹749 for a convertible or fold-down model. The price covers labour for assembly and mechanism testing. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "What is the difference between pull-out and convertible sofa beds?",
            answer: "In a pull-out sofa bed, a hidden platform slides out from under the seat. In a convertible sofa bed, the backrest folds down flat to meet the seat. Convertible models have more hinge parts and take about 2 hours, compared with about 1 hour 35 minutes for a pull-out model."
          },
          {
            question: "My sofa bed is hard to open. Can you fix it?",
            answer: "A stiff mechanism is often caused by brackets mounted unevenly or bolts tightened too much. During a booking, the carpenter realigns the brackets, adjusts the bolt tension and tests the mechanism until it moves smoothly. A bent or cracked mechanism must be replaced by the seller."
          }
        ],
        keywords: [
          "sofa cum bed assembly near me",
          "sofa cum bed assembly hyderabad",
          "sofa bed assembly hyderabad",
          "wakefit sofa cum bed assembly",
          "convertible sofa bed installation"
        ]
      }
    },
    {
      id: "recliner-assembly",
      name: "Recliner assembly",
      price: "Starts at ₹399",
      fixedRate: "₹399",
      numericPrice: 399,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Manual and power recliners in 1, 2 and 3 seater sizes",
        "Backrests clipped in and every seat tested through full recline",
        "Wall clearance checked so the recliner opens without hitting the wall"
      ],
      imageUrl: "/images/carpentry/recliner-assembly.webp",
      description: "Recliner assembly at home in Hyderabad for 1, 2 and 3 seater manual and motorised recliners. The backrest is fitted, sections are connected and each seat is tested through its full recline.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Number of seats",
          selection: "single",
          options: [
            {
              id: "1-seater",
              name: "1 seater recliner",
              price: 399,
              duration: "30 mins"
            },
            {
              id: "2-seater",
              name: "2 seater recliner",
              price: 549,
              duration: "45 mins"
            },
            {
              id: "3-seater",
              name: "3 seater recliner",
              price: 699,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Recliner Assembly in Hyderabad | From ₹399",
        metaDescription: "Recliner assembly in Hyderabad from ₹399. 1, 2 and 3 seater manual and power recliners fitted at home and tested through full recline. Book now.",
        h1: "Recliner Assembly in Hyderabad",
        intro: "Recliner assembly in Hyderabad starts at ₹399 for a single-seater and takes about 30 minutes. A 2-seater recliner costs ₹549 and takes about 45 minutes, while a 3-seater costs ₹699 and takes about 1 hour. Recliners from Wakefit, Sleepyhead, Pepperfry, Durian and HomeTown usually arrive with the backrests removed so they can fit into lifts and narrow staircases in older buildings in Secunderabad and Begumpet. Our carpenter slides each backrest onto its brackets until it locks, fits the arms and any console sections, connects the seats, and then tests every seat through a full recline and return. Power recliners are connected to their supplied adaptors and checked for smooth motor movement. The final step is positioning: wall-hugger models need only a little clearance, but standard recliners need more space behind them, so the carpenter checks this before you settle in. Prices cover labour only. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work has a 30-day guarantee, and bookings are available every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware check",
          "Backrest, arm and console section fitting",
          "Connecting sections of multi-seat recliners",
          "Full recline test on every seat, including power models",
          "Wall clearance check and placement"
        ],
        exclusions: [
          "Electrical wiring or new socket installation",
          "Motor, mechanism or upholstery repair",
          "Missing or broken parts"
        ],
        faqs: [
          {
            question: "What is the recliner assembly cost in Hyderabad?",
            answer: "Recliner assembly costs ₹399 for a 1-seater, ₹549 for a 2-seater and ₹699 for a 3-seater recliner. The price includes backrest fitting, connecting the sections and a full recline test. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Do you assemble electric or power recliners?",
            answer: "Yes. The carpenter assembles the frame, connects the supplied motor cables and adaptor, and tests each seat using the remote or buttons. A working power socket must already be available nearby, because electrical wiring and socket installation are not included in this service."
          },
          {
            question: "How much space should I leave behind a recliner?",
            answer: "It depends on the model. Wall-hugger recliners need only a small gap, while standard recliners need more space to recline fully. During assembly, the carpenter reclines each seat in your room and moves the unit forward if the backrest touches the wall."
          }
        ],
        keywords: [
          "recliner assembly near me",
          "recliner assembly hyderabad",
          "recliner sofa installation",
          "power recliner assembly hyderabad",
          "wakefit recliner assembly"
        ]
      }
    },
    {
      id: "chaise-lounger-assembly",
      name: "Chaise lounger assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr 15 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Legs, backrest and arm fitted on bedroom or living room loungers",
        "Frame levelled so the long seat does not rock or creak",
        "Also suitable for reading-corner and balcony loungers"
      ],
      imageUrl: "/images/carpentry/chaise-lounger-assembly.webp",
      description: "Chaise lounger assembly at home in Hyderabad, covering the legs, backrest and arms, with the frame levelled for a steady seat. Suitable for bedroom, living room and reading-corner loungers.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "chaise-lounger",
              name: "Chaise lounger",
              price: 449,
              duration: "1 hr 15 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Chaise Lounger Assembly in Hyderabad | From ₹449",
        metaDescription: "Chaise lounger assembly in Hyderabad from ₹449. Loungers fitted at home in about 1 hr 15 mins, levelled and creak-free. Book a carpenter online today.",
        h1: "Chaise Lounger Assembly in Hyderabad",
        intro: "Chaise lounger assembly in Hyderabad costs ₹449 and takes about 1 hour 15 minutes. A chaise lounger is a long, single seat with a raised backrest, often used in bedroom corners, reading nooks, or alongside a sofa in larger living rooms in Jubilee Hills, Banjara Hills, and Financial District villas. Most loungers from Pepperfry, Urban Ladder, IKEA Hyderabad, and Amazon arrive with the legs and backrest detached. Some also include a separate arm or bolster. Our carpenter attaches the legs at the correct angle, bolts the backrest and arm to the base frame, and tightens every joint evenly. Because the seat is long, any slight imbalance shows as a rock or creak, so the carpenter levels it on your floor and checks it with a full sitting load. If your chaise is a standalone module from an L-shaped sofa, book L-shaped sofa assembly instead. Prices cover labour only. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work has a 30-day guarantee, and visits are available daily from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and sorting fittings",
          "Leg, backrest and arm assembly",
          "Even tightening and levelling",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "Chaise sections of L-shaped sofas (separate booking)",
          "Upholstery or foam repair",
          "Missing or broken parts"
        ],
        faqs: [
          {
            question: "How much does chaise lounger assembly cost?",
            answer: "Chaise lounger assembly costs ₹449 per lounger in Hyderabad. This covers fitting the legs, backrest and arm, tightening the frame and levelling it on your floor. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. Hardware and missing parts are supplied by the seller."
          },
          {
            question: "How long does it take to assemble a chaise lounger?",
            answer: "A chaise lounger takes about 1 hour 15 minutes, including unpacking, assembling and levelling. Loungers with tufted backrests or separate bolsters can take a little longer because each part must line up neatly. The carpenter also tests it under a full sitting load before finishing."
          },
          {
            question: "Is a chaise lounger the same as the chaise in an L-shaped sofa?",
            answer: "No. This booking is for a standalone lounger. A chaise that attaches to sofa seats is part of an L-shaped sofa and needs connector brackets and alignment with the other modules, so it should be booked under L-shaped sofa assembly instead."
          }
        ],
        keywords: [
          "chaise lounger assembly near me",
          "chaise lounge assembly hyderabad",
          "lounger chair assembly",
          "bedroom lounger installation hyderabad"
        ]
      }
    },
    {
      id: "tv-unit-assembly",
      name: "TV unit assembly",
      price: "Starts at ₹699",
      fixedRate: "₹699",
      numericPrice: 699,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "3,621 reviews",
      optionsCount: 3,
      bullets: [
        "Bench, side cabinets and storage towers built as one aligned set",
        "Doors, drawers and shelves adjusted for even gaps",
        "Cable cut-outs kept clear behind the TV and set-top box"
      ],
      imageUrl: "/images/carpentry/tv-unit-assembly.webp",
      description: "TV unit assembly in Hyderabad, from simple benches with storage to full wall sets with a bench, cabinets and open storage. Panels are squared, doors and drawers aligned, and cable holes kept clear.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Select configuration",
          selection: "single",
          options: [
            {
              id: "bench-storage",
              name: "Bench & storage",
              price: 699,
              duration: "1 hr"
            },
            {
              id: "bench-cabinet",
              name: "Bench & cabinet",
              price: 999,
              duration: "3 hrs"
            },
            {
              id: "bench-cabinet-storage",
              name: "Bench, cabinet & storage",
              price: 1499,
              duration: "4 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "TV Unit Assembly in Hyderabad | From ₹699",
        metaDescription: "TV unit assembly in Hyderabad from ₹699. Bench, cabinet and storage TV units from IKEA and Pepperfry assembled at home and aligned. Book a carpenter now.",
        h1: "TV Unit Assembly in Hyderabad",
        intro: "TV unit assembly in Hyderabad starts at ₹699 for a bench with storage and takes about 1 hour. A bench with a cabinet costs ₹999 and takes about 3 hours, while a full set with a bench, cabinet and storage costs ₹1,499 and takes about 4 hours. These larger entertainment units, sold by IKEA Hyderabad, Pepperfry, Urban Ladder, HomeTown and Wakefit, often arrive in four to eight cartons with hundreds of screws, cam locks and dowels. Our carpenter sorts the hardware by step, builds the carcasses, fits the back panels, mounts the doors on adjustable hinges, installs drawer runners, and then aligns every section so the gaps are even and the top is level. Cable cut-outs are kept clear for the set-top box, soundbar and router. Tall storage towers can be anchored to the wall if you request it. Prices cover labour only; wall drilling for TV brackets is a separate service. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work has a 30-day guarantee. Bookings are available every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and sorting hardware by step",
          "Carcass, back panel, shelf and drawer assembly",
          "Door hinge adjustment for even gaps",
          "Levelling and alignment of all sections",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "TV wall mounting or bracket installation",
          "Wall anchoring of tall units unless requested",
          "Missing or broken parts",
          "Electrical or cable wiring"
        ],
        faqs: [
          {
            question: "How much does TV unit assembly cost in Hyderabad?",
            answer: "TV unit assembly costs ₹699 for a bench with storage, ₹999 for a bench with a cabinet, and ₹1,499 for a full set with a bench, cabinet and storage. The price covers labour for assembly and alignment. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble a large TV unit?",
            answer: "A bench with storage takes about 1 hour. A bench with a cabinet takes about 3 hours, and a full set with a bench, cabinet and storage takes about 4 hours. Units with many drawers or glass doors may take longer because each part needs alignment."
          },
          {
            question: "Will you mount my TV on the wall as well?",
            answer: "TV wall mounting is not included in this booking. This service covers assembly of the furniture unit only. You can book wall mounting or wall anchoring for a tall cabinet separately, and the carpenter can complete both tasks during the same visit if time allows."
          }
        ],
        keywords: [
          "tv unit assembly near me",
          "tv unit assembly hyderabad",
          "ikea tv unit assembly hyderabad",
          "entertainment unit assembly",
          "tv cabinet assembly at home",
          "pepperfry tv unit assembly"
        ]
      }
    },
    {
      id: "tv-bench-assembly",
      name: "TV bench assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Open benches and benches with 2 or 3 drawers",
        "Drawer runners aligned so the fronts close evenly",
        "Top levelled to support the TV and soundbar safely"
      ],
      imageUrl: "/images/carpentry/tv-bench-assembly.webp",
      description: "TV bench assembly at home in Hyderabad, covering open benches and benches with two or three drawers. Drawers run smoothly, the top is level and cable cut-outs line up behind the TV.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "tv-bench",
              name: "Open TV bench",
              price: 449,
              duration: "1 hr 30 mins"
            },
            {
              id: "2-drawers",
              name: "TV bench with 2 drawers",
              price: 449,
              duration: "1 hr 30 mins"
            },
            {
              id: "3-drawers",
              name: "TV bench with 3 drawers",
              price: 719,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "TV Bench Assembly in Hyderabad | From ₹449",
        metaDescription: "TV bench assembly in Hyderabad from ₹449. Open and drawer TV benches assembled at home in 1 hr 30 mins to 2 hrs, drawers aligned. Book a carpenter.",
        h1: "TV Bench Assembly in Hyderabad",
        intro: "TV bench assembly in Hyderabad starts at ₹449 and takes about 1 hour 30 minutes. An open TV bench and a TV bench with two drawers are both priced at ₹449 while a bench with three drawers costs ₹719 and takes about 2 hours. A TV bench is the low, single-piece console that sits under a wall-mounted or table-top TV. It is common in rented flats in Madhapur, Kondapur and Manikonda, where tenants want storage without a full wall unit. Most benches come flat-packed from IKEA Hyderabad, Pepperfry, Wakefit, Amazon or Flipkart. Our carpenter builds the frame and shelves, fits the back panel, mounts the drawer runners and drawer boxes, and then adjusts each drawer front so the gaps are even. The top is checked with a level so the TV and soundbar sit straight, and the cable cut-out is positioned where your sockets are. Prices cover labour only. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work has a 30-day guarantee, and bookings are available every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Frame, shelf and back panel assembly",
          "Drawer runner and drawer box fitting",
          "Drawer front alignment and top levelling",
          "Packaging gathered for disposal"
        ],
        exclusions: [
          "TV wall mounting",
          "Missing or broken parts",
          "Large wall-unit TV sets (see TV unit assembly)"
        ],
        faqs: [
          {
            question: "What does TV bench assembly cost?",
            answer: "TV bench assembly costs ₹449 for an open bench or a bench with two drawers, and ₹719 for a bench with three drawers. These prices cover labour only. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "What is the difference between a TV bench and a TV unit?",
            answer: "A TV bench is a single low console with shelves or drawers. A TV unit is a larger set that adds cabinets, storage towers or wall sections around the bench. If you bought a multi-piece wall set, book TV unit assembly instead, because it takes much longer to assemble."
          },
          {
            question: "My TV bench drawers do not close evenly. Can you fix them?",
            answer: "Yes. Uneven drawers are usually caused by runners that are fitted slightly off level. The carpenter realigns the runners and adjusts the drawer fronts so they close evenly. This adjustment is included when you book the ₹449 or ₹719 option for your bench."
          }
        ],
        keywords: [
          "tv bench assembly near me",
          "tv bench assembly hyderabad",
          "tv console assembly",
          "ikea tv bench assembly",
          "tv stand assembly at home hyderabad"
        ]
      }
    },
    {
      id: "hanging-screen-divider-assembly",
      name: "Hanging screen & room divider assembly",
      price: "Starts at ₹649",
      fixedRate: "₹649",
      numericPrice: 649,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Folding screens, hanging jali panels and freestanding room dividers",
        "Ceiling hooks or tracks fixed securely for hanging screens",
        "Panels plumbed and spaced evenly for a neat partition"
      ],
      imageUrl: "/images/carpentry/hanging-screen-divider-assembly.webp",
      description: "Assembly and installation of hanging screens, partition panels and room dividers at home in Hyderabad. Includes ceiling or floor fixing and panel alignment for a straight, stable fit.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Sofas & living room",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "screen-divider",
              name: "Hanging screen / room divider",
              price: 649,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Room Divider Installation in Hyderabad | From ₹649",
        metaDescription: "Room divider and hanging screen installation in Hyderabad from ₹649. Jali panels, folding screens and partitions fitted in about 1 hr. Book a carpenter.",
        h1: "Hanging Screen & Room Divider Installation in Hyderabad",
        intro: "Hanging screen and room divider assembly in Hyderabad costs ₹649 and takes about 1 hour. Use this service for folding screens, decorative MDF or wooden jali panels hung from the ceiling, and freestanding partition units that separate a dining area from the living room or create a pooja corner in an open-plan flat. These dividers are common in newer gated communities in Kokapet, Tellapur and Gopanpally, where living and dining areas are often one long space. Most screens are bought from Pepperfry, Urban Ladder, IKEA Hyderabad or Amazon. Our carpenter joins the panel hinges or frames, marks the ceiling or floor fixing points, drills and fits the hooks, track or base plates, hangs the panels and checks that each one is plumb and evenly spaced. For false ceilings, the fixing is made into the main slab or the supporting framework, not the gypsum board alone. Prices cover labour only; hooks or tracks not supplied with the screen are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work has a 30-day guarantee, and bookings are available daily from 8 AM to 9:30 PM.",
        inclusions: [
          "Panel and hinge assembly",
          "Marking and drilling ceiling or floor fixing points",
          "Hook, track or base plate installation",
          "Hanging, plumbing and spacing the panels"
        ],
        exclusions: [
          "Hooks, tracks or anchors not supplied with the screen",
          "False ceiling repair or reinforcement",
          "Custom-made carpentry partitions"
        ],
        faqs: [
          {
            question: "How much does room divider installation cost in Hyderabad?",
            answer: "Hanging screen and room divider assembly with installation costs ₹649 and takes about 1 hour. The price includes panel assembly, drilling the fixing points and hanging or positioning the screen. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. Additional hardware costs extra."
          },
          {
            question: "Can a hanging screen be fixed to a false ceiling?",
            answer: "Yes, if the carpenter can reach the concrete slab or the metal framework above the gypsum board. Fixing a hanging screen only into gypsum is unsafe. The carpenter checks the ceiling first, so ask about it during your ₹649 booking before the hooks are marked."
          },
          {
            question: "Will a jali divider damage my floor tiles?",
            answer: "Freestanding dividers rest on their base and do not need drilling. Floor-fixed partitions need a few small holes for the base plates, which the carpenter places along tile joints wherever possible. If you prefer not to drill the floor, a ceiling-hung option avoids it completely."
          }
        ],
        keywords: [
          "room divider installation hyderabad",
          "hanging screen installation near me",
          "jali partition fitting hyderabad",
          "room partition assembly",
          "folding screen assembly"
        ]
      }
    },
    {
      id: "bookshelf-assembly",
      name: "Bookshelf / bookcase assembly",
      price: "Starts at ₹249",
      fixedRate: "₹249",
      numericPrice: 249,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "1,289 reviews",
      optionsCount: 5,
      bullets: [
        "Priced by shelf count, from a single shelf to 12 shelves",
        "Uprights squared and shelves set at even heights",
        "Works with IKEA BILLY, KALLAX-style and ladder bookshelves"
      ],
      imageUrl: "/images/carpentry/bookshelf-assembly.webp",
      description: "Open bookshelf and bookcase assembly in Hyderabad, priced by the number of shelves, from a single wall-style shelf up to a 12-shelf unit. Uprights are squared, shelf pins set evenly and the unit levelled on your floor.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Number of shelves",
          selection: "single",
          options: [
            {
              id: "1-shelf",
              name: "Single shelf",
              price: 249,
              duration: "30 mins"
            },
            {
              id: "3-shelves",
              name: "3 shelves",
              price: 299,
              duration: "45 mins"
            },
            {
              id: "6-shelves",
              name: "6 shelves",
              price: 399,
              duration: "1 hr"
            },
            {
              id: "9-shelves",
              name: "9 shelves",
              price: 499,
              duration: "1 hr 30 mins"
            },
            {
              id: "12-shelves",
              name: "12 shelves",
              price: 599,
              duration: "1 hr 45 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bookshelf Assembly in Hyderabad | From ₹249",
        metaDescription: "Bookshelf and bookcase assembly in Hyderabad from ₹249. IKEA, Pepperfry and Amazon units, 1 to 12 shelves, 30-day guarantee. Book a carpenter today.",
        h1: "Bookshelf & Bookcase Assembly in Hyderabad",
        intro: "Bookshelf assembly in Hyderabad starts at ₹249 for a single-shelf unit and takes about 30 minutes. Larger open bookcases are priced by shelf count: 3 shelves at ₹299 (45 mins), 6 shelves at ₹399 (1 hr), 9 shelves at ₹499 (1 hr 30 mins) and 12 shelves at ₹599 (1 hr 45 mins). Our carpenter unpacks the carton, sorts the cam locks, dowels and shelf pins, joins the side panels, slides in the back board and checks the frame is square before the shelves go in. Tall units are levelled so books do not lean or slide. We regularly assemble IKEA BILLY and cube-style shelves picked up from IKEA Hyderabad in HITEC City, as well as Pepperfry, Urban Ladder, Wakefit and Amazon flat-pack bookcases delivered to flats in Kondapur, Manikonda and Kukatpally. Prices cover labour only; wall anchoring of tall units is quoted separately if you want it. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work carries our 30-day guarantee. Slots run every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and sorting of all panels and hardware",
          "Full assembly of side panels, back board and shelves",
          "Square and level check on tiles, marble or wooden floors",
          "Packaging and debris gathered in one place"
        ],
        exclusions: [
          "Wall anchoring or anti-tip brackets unless booked separately",
          "Missing or damaged parts from the brand",
          "Dismantling of an old bookshelf"
        ],
        faqs: [
          {
            question: "How much does bookshelf assembly cost in Hyderabad?",
            answer: "Bookshelf assembly costs ₹249 for a single shelf, ₹299 for 3 shelves, ₹399 for 6 shelves, ₹499 for 9 shelves and ₹599 for 12 shelves. These are labour charges; any extra hardware you ask for is billed at cost, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble a 6-shelf bookcase?",
            answer: "A 6-shelf bookcase usually takes about an hour. Smaller units are done in 30 to 45 minutes, while a 12-shelf unit needs around 1 hour 45 minutes. Time can vary slightly if panels arrive damaged or the manual is unclear, but the price stays as booked."
          },
          {
            question: "Can you assemble an IKEA BILLY bookcase?",
            answer: "Yes. Our carpenters assemble IKEA BILLY, cube shelves and similar flat-pack bookcases regularly, along with Pepperfry, Urban Ladder, Wakefit and Amazon models. They follow the brand manual step by step, use the supplied fittings and check that the frame is square before inserting the shelves."
          },
          {
            question: "Will you fix a tall bookshelf to the wall?",
            answer: "Wall anchoring is not part of the assembly price, but we strongly recommend it for tall units in homes with children. Mention it while booking and the carpenter will drill and fit anti-tip brackets after checking your wall type, with the extra charge confirmed before starting."
          }
        ],
        keywords: [
          "bookshelf assembly near me",
          "bookcase assembly hyderabad",
          "ikea billy assembly hyderabad",
          "book rack assembly service",
          "carpenter for bookshelf assembly",
          "open shelf assembly hyderabad"
        ]
      }
    },
    {
      id: "bookcase-with-door-assembly",
      name: "Bookcase with door assembly",
      price: "Starts at ₹499",
      fixedRate: "₹499",
      numericPrice: 499,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      optionsCount: 5,
      bullets: [
        "Wooden and glass door bookcases, 2 to 24 shelves",
        "Hinges tuned so doors close flush with even gaps",
        "Glass panels handled carefully and seated in their grooves"
      ],
      imageUrl: "/images/carpentry/bookcase-with-door-assembly.webp",
      description: "Assembly of bookcases with wooden or glass doors in Hyderabad, from compact 2-shelf cabinets to 24-shelf display units. Doors are hung, hinges adjusted for even gaps and glass panels seated securely.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Select size",
          selection: "single",
          options: [
            {
              id: "6-shelves-glass-door",
              name: "6 shelves with glass door",
              price: 499,
              duration: "1 hr 30 mins"
            },
            {
              id: "2-shelves-single-door",
              name: "2 shelves with single door",
              price: 519,
              duration: "45 mins"
            },
            {
              id: "4-shelves-double-door",
              name: "4 shelves with double door",
              price: 749,
              duration: "2 hrs"
            },
            {
              id: "12-shelves-glass-door",
              name: "12 shelves with glass door",
              price: 769,
              duration: "2 hrs"
            },
            {
              id: "24-shelves-glass-door",
              name: "24 shelves with glass door",
              price: 1199,
              duration: "4 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bookcase With Door Assembly Hyderabad | From ₹499",
        metaDescription: "Glass and wooden door bookcase assembly in Hyderabad from ₹499. Hinges aligned, glass seated, unit levelled. 30-day guarantee. Book your slot now.",
        h1: "Bookcase With Door Assembly in Hyderabad",
        intro: "Bookcase-with-door assembly in Hyderabad starts at ₹499 for a 6-shelf glass-door unit, which typically takes 1 hour 30 minutes. Other sizes are a 2-shelf single-door bookcase at ₹519 (45 mins), a 4-shelf double-door unit at ₹749 (2 hrs), a 12-shelf glass-door unit at ₹769 (2 hrs) and a large 24-shelf glass-door library unit at ₹1,199 (4 hrs). Door bookcases take more care than open shelves: hinges must be set so doors close flush, magnetic catches line up and glass panels sit in their grooves without stress. Our carpenter unpacks and checks every glass sheet before starting, builds the carcass, hangs the doors and tunes each hinge for even gaps. We handle units from Pepperfry, Urban Ladder, Godrej Interio and IKEA Hyderabad, including heavy cartons carried up by stairs in older Ameerpet or Secunderabad buildings. Charges are for labour only; missing fittings are billed at cost. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job carries a 30-day guarantee and bookings are open 8 AM to 9:30 PM daily.",
        inclusions: [
          "Unpacking with a check of glass panels before assembly",
          "Carcass assembly, shelf placement and back panel fitting",
          "Door hanging with hinge adjustment for flush closing",
          "Levelling and gathering of packaging waste"
        ],
        exclusions: [
          "Replacement of broken glass or missing parts",
          "Wall anchoring unless requested and quoted",
          "Removal of an old bookcase"
        ],
        faqs: [
          {
            question: "What does glass door bookcase assembly cost?",
            answer: "A 6-shelf glass-door bookcase costs ₹499 a 12-shelf unit ₹769 and a 24-shelf library unit ₹1,199. Wooden-door versions are ₹519 for 2 shelves with a single door and ₹749 for 4 shelves with double doors. All prices are labour only, with a ₹149 visiting charge on jobs under ₹500 (adjusted in the bill for ₹500+)."
          },
          {
            question: "What happens if a glass panel arrives broken?",
            answer: "Our carpenter inspects every glass panel before starting and photographs any cracks or chips so you can claim a replacement from the seller. We assemble everything else that is safe to fit and return to install the glass once the new panel arrives, at a time you choose."
          },
          {
            question: "How long does a 24-shelf bookcase take to assemble?",
            answer: "A 24-shelf glass-door unit usually takes around 4 hours because it involves several modules, many shelves and multiple doors to align. Smaller units are much quicker, from 45 minutes for a 2-shelf single-door bookcase to about 2 hours for 12 shelves with glass doors."
          },
          {
            question: "Why do my bookcase doors not close evenly?",
            answer: "Uneven doors are almost always a hinge adjustment issue or an uneven floor. During assembly our carpenter levels the unit first, then uses the three adjustment screws on each cup hinge to set equal gaps, so the doors meet neatly and the catches engage properly."
          }
        ],
        keywords: [
          "glass door bookcase assembly",
          "bookcase with doors assembly hyderabad",
          "library cabinet assembly near me",
          "bookshelf with glass door installation",
          "pepperfry bookcase assembly hyderabad"
        ]
      }
    },
    {
      id: "shelving-unit-assembly",
      name: "Shelving unit assembly",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Basic racks to tall units with up to 16 shelves",
        "Metal slotted-angle, wooden and modular plastic units",
        "Shelves set level and frame checked for wobble"
      ],
      imageUrl: "/images/carpentry/shelving-unit-assembly.webp",
      description: "Assembly of metal, wooden and plastic shelving units in Hyderabad, from a basic rack to tall units with up to 16 shelves. Ideal for storerooms, kitchens, balconies and home offices.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Number of shelves",
          selection: "single",
          options: [
            {
              id: "basic-unit",
              name: "Basic shelving unit",
              price: 199,
              duration: "30 mins"
            },
            {
              id: "up-to-4-shelves",
              name: "Up to 4 shelves",
              price: 299,
              duration: "1 hr"
            },
            {
              id: "up-to-16-shelves",
              name: "Up to 16 shelves",
              price: 699,
              duration: "3 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Shelving Unit Assembly in Hyderabad | From ₹199",
        metaDescription: "Shelving unit assembly in Hyderabad from ₹199. Metal, wooden and modular racks up to 16 shelves, levelled and wobble-free. Book a carpenter today.",
        h1: "Shelving Unit Assembly in Hyderabad",
        intro: "Shelving unit assembly in Hyderabad starts at ₹199 for a basic rack and takes about 30 minutes. A unit with up to 4 shelves costs ₹299 and takes about an hour, while large units with up to 16 shelves cost ₹699 and take around 3 hours. This covers storage racks for kitchens, utility areas, balconies, storerooms and home offices, whether metal slotted-angle frames, wooden open units or modular plastic shelving bought on Amazon, Flipkart or from IKEA Hyderabad. Our carpenter unpacks the kit, sorts bolts and clips, builds the frame, sets each shelf at the height you want and checks the rack does not rock on uneven tiles. For long multi-bay units in garages or society storerooms in Gachibowli and Miyapur, we join bays carefully so the load spreads evenly. Prices are for labour; extra brackets or wall anchors are charged only if you ask for them. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work comes with a 30-day guarantee. Book any day between 8 AM and 9:30 PM.",
        inclusions: [
          "Unpacking and sorting of frames, shelves and fasteners",
          "Frame assembly and shelf fitting at your chosen heights",
          "Wobble check and levelling on the floor",
          "Packaging material gathered after the job"
        ],
        exclusions: [
          "Wall fixing or anchoring unless booked",
          "Missing clips, bolts or damaged shelves",
          "Dismantling of existing racks"
        ],
        faqs: [
          {
            question: "How much does shelving unit assembly cost?",
            answer: "A basic shelving unit costs ₹199 to assemble, a unit with up to 4 shelves costs ₹299 and a large unit with up to 16 shelves costs ₹699. These are labour charges. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and extra hardware is billed only if used."
          },
          {
            question: "Do you assemble metal slotted-angle racks?",
            answer: "Yes. Our carpenters assemble metal slotted-angle racks, boltless steel shelving, wooden open units and modular plastic racks. Each upright is aligned, shelves are bolted or clipped at the right heights and the finished rack is checked so it stands steady without rocking on your floor."
          },
          {
            question: "How long does a 16-shelf unit take?",
            answer: "A unit with up to 16 shelves usually takes around 3 hours, because it often comes as several bays that need joining and levelling. A 4-shelf unit takes about an hour, and a basic rack is normally done within 30 minutes of the carpenter starting work."
          }
        ],
        keywords: [
          "shelving unit assembly near me",
          "metal rack assembly hyderabad",
          "storage rack assembly service",
          "slotted angle rack assembly",
          "ikea shelving unit assembly hyderabad"
        ]
      }
    },
    {
      id: "cabinet-assembly",
      name: "Cabinet assembly",
      price: "Starts at ₹499",
      fixedRate: "₹499",
      numericPrice: 499,
      timeEstimate: "1 hr 20 mins",
      warranty: "30 Days",
      optionsCount: 4,
      bullets: [
        "1, 2 and 3 door cabinets plus glass-door display units",
        "Hinges adjusted so doors align and close softly",
        "Handles, knobs and shelf pins fitted as per manual"
      ],
      imageUrl: "/images/carpentry/cabinet-assembly.webp",
      description: "Freestanding cabinet assembly in Hyderabad for 1, 2 and 3 door units and glass-door display cabinets. Carcass squared, doors hung on adjusted hinges and handles fitted.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "1-door",
              name: "1 door cabinet",
              price: 499,
              duration: "1 hr 20 mins"
            },
            {
              id: "2-doors",
              name: "2 door cabinet",
              price: 549,
              duration: "1 hr 30 mins"
            },
            {
              id: "glass-door",
              name: "Glass door cabinet",
              price: 549,
              duration: "2 hrs"
            },
            {
              id: "3-doors",
              name: "3 door cabinet",
              price: 599,
              duration: "1 hr 40 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Cabinet Assembly in Hyderabad | From ₹499",
        metaDescription: "Cabinet assembly in Hyderabad from ₹499. 1, 2 and 3 door storage cabinets and glass display units assembled and aligned. Book a carpenter now.",
        h1: "Cabinet Assembly in Hyderabad",
        intro: "Cabinet assembly in Hyderabad starts at ₹499 for a single-door storage cabinet and takes about 1 hour 20 minutes. A 2-door cabinet costs ₹549 (1 hr 30 mins), a 3-door cabinet costs ₹599 (1 hr 40 mins) and a glass-door display cabinet costs ₹549 taking about 2 hours because glass needs careful handling. This service covers freestanding storage, linen, utility and crockery cabinets from Pepperfry, Urban Ladder, Godrej Interio, Nilkamal and IKEA Hyderabad, as well as Amazon and Flipkart flat-pack orders. Our carpenter lays out every panel, joins the carcass with cam locks and dowels, fixes the back board, hangs the doors and adjusts each hinge until the gaps are even. Shelves, handles and knobs are fitted before the cabinet is levelled in place. Wall-mounted kitchen or bathroom cabinets are handled under their own services. Prices cover labour only, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more and you get a 30-day guarantee on the work. We take bookings from 8 AM to 9:30 PM, Monday to Sunday.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Carcass, back panel and shelf assembly",
          "Door hanging with hinge alignment and handle fitting",
          "Levelling and gathering of packaging debris"
        ],
        exclusions: [
          "Wall anchoring unless requested",
          "Missing or broken panels, glass or fittings",
          "Disassembly or removal of old cabinets"
        ],
        faqs: [
          {
            question: "How much does cabinet assembly cost in Hyderabad?",
            answer: "Cabinet assembly costs ₹499 for a 1-door cabinet, ₹549 for a 2-door cabinet, ₹599 for a 3-door cabinet and ₹549 for a glass-door display cabinet. These are labour charges, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Is a glass-door cabinet harder to assemble?",
            answer: "It takes a little longer, about 2 hours, because glass panels must be checked for chips, seated in their channels and the doors aligned without stressing the glass. Our carpenters handle glass carefully and will flag any damaged pane before fitting so you can claim a replacement."
          },
          {
            question: "Do you assemble Nilkamal and Godrej cabinets?",
            answer: "Yes. We assemble cabinets from Nilkamal, Godrej Interio, Pepperfry, Urban Ladder, IKEA and most online sellers. Whether the cabinet uses cam locks, confirmat screws or bolt joints, the carpenter follows the manual and brings the tools needed, so you do not have to arrange anything."
          }
        ],
        keywords: [
          "cabinet assembly near me",
          "storage cabinet assembly hyderabad",
          "glass display cabinet assembly",
          "almirah assembly hyderabad",
          "crockery cabinet assembly near me"
        ]
      }
    },
    {
      id: "shoe-rack-assembly",
      name: "Shoe rack assembly",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Regular open racks and tilt-out flap shoe racks",
        "Tilt-out flaps tuned to open and close smoothly",
        "Rack levelled so it stands steady by the door"
      ],
      imageUrl: "/images/carpentry/shoe-rack-assembly.webp",
      description: "Shoe rack assembly in Hyderabad for open regular racks and tilt-out shoe racks. Flaps are adjusted to open smoothly and the rack is levelled near your entrance.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "regular",
              name: "Regular shoe rack",
              price: 199,
              duration: "30 mins"
            },
            {
              id: "tilt-out",
              name: "Tilt-out shoe rack",
              price: 349,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Shoe Rack Assembly in Hyderabad | From ₹199",
        metaDescription: "Shoe rack assembly in Hyderabad from ₹199. Regular and tilt-out shoe racks from IKEA, Amazon and Pepperfry assembled and levelled. Book a slot now.",
        h1: "Shoe Rack Assembly in Hyderabad",
        intro: "Shoe rack assembly in Hyderabad starts at ₹199 for a regular open shoe rack and takes about 30 minutes. A tilt-out shoe rack, the slim kind with flip-down compartments, costs ₹349 and takes around an hour because the pivot fittings and flaps need careful adjustment. Shoe racks are one of the most common flat-pack orders delivered to apartments in Hyderabad, whether from Amazon, Flipkart, Pepperfry, Wakefit or IKEA Hyderabad, and the narrow entrance passages in many gated-community flats leave little room for error. Our carpenter unpacks the rack, sorts the hardware, assembles the frame and shelves, sets tilt-out flaps so they open evenly and stay closed, and levels the unit so it does not rock on the floor. If you want a tall or slim tilt-out rack fixed to the wall for stability, mention it while booking. Pricing is for labour only. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work is covered by our 30-day guarantee and we visit between 8 AM and 9:30 PM daily.",
        inclusions: [
          "Unpacking and sorting of all parts",
          "Frame and shelf assembly",
          "Tilt-out flap pivot fitting and adjustment",
          "Levelling and packaging waste gathered"
        ],
        exclusions: [
          "Wall fixing unless chosen while booking",
          "Missing or damaged parts",
          "Removal of an old shoe rack"
        ],
        faqs: [
          {
            question: "How much does shoe rack assembly cost?",
            answer: "A regular shoe rack costs ₹199 to assemble and a tilt-out shoe rack costs ₹349. Both prices are for labour only. If any extra hardware is needed it is billed separately, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why does my tilt-out shoe rack flap not close?",
            answer: "Tilt-out flaps usually fail to close because the pivot fittings are set unevenly or the cabinet is not level. During assembly our carpenter fits each pivot as per the manual, levels the unit and tests every flap so it opens fully and shuts flush."
          },
          {
            question: "Should a slim shoe rack be fixed to the wall?",
            answer: "Yes, slim tilt-out racks can tip forward when several flaps open at once, so wall fixing is advisable, especially with children at home. It is not included in the assembly price; ask while booking and the carpenter will confirm the extra charge before drilling."
          }
        ],
        keywords: [
          "shoe rack assembly near me",
          "shoe rack assembly hyderabad",
          "tilt out shoe rack assembly",
          "ikea shoe cabinet assembly hyderabad",
          "amazon shoe rack installation"
        ]
      }
    },
    {
      id: "shoe-cabinet-assembly",
      name: "Shoe cabinet assembly",
      price: "Starts at ₹299",
      fixedRate: "₹299",
      numericPrice: 299,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      optionsCount: 4,
      bullets: [
        "Priced by compartments: 2, 3, 4 or more than 4",
        "Doors and drawers aligned for even gaps",
        "Covers closed shoe cabinets with seat tops too"
      ],
      imageUrl: "/images/carpentry/shoe-cabinet-assembly.webp",
      description: "Shoe cabinet assembly in Hyderabad priced by number of compartments, from 2 to more than 4. Doors, drawers and shelves fitted and aligned for a neat entryway.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Number of compartments",
          selection: "single",
          options: [
            {
              id: "2-compartments",
              name: "2 compartments",
              price: 299,
              duration: "45 mins"
            },
            {
              id: "3-compartments",
              name: "3 compartments",
              price: 349,
              duration: "1 hr"
            },
            {
              id: "4-compartments",
              name: "4 compartments",
              price: 449,
              duration: "1 hr 15 mins"
            },
            {
              id: "4-plus-compartments",
              name: "More than 4 compartments",
              price: 549,
              duration: "1 hr 20 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Shoe Cabinet Assembly in Hyderabad | From ₹299",
        metaDescription: "Shoe cabinet assembly in Hyderabad from ₹299. 2 to 4+ compartment cabinets with doors and drawers aligned, levelled and checked. Book a carpenter.",
        h1: "Shoe Cabinet Assembly in Hyderabad",
        intro: "Shoe cabinet assembly in Hyderabad starts at ₹299 for a 2-compartment cabinet and takes about 45 minutes. A 3-compartment cabinet costs ₹349 (1 hr), a 4-compartment cabinet ₹449 (1 hr 15 mins) and a cabinet with more than 4 compartments ₹549 (1 hr 20 mins). Closed shoe cabinets keep entryways tidy in compact flats across Kukatpally, Nizampet and Kondapur, and many double as a seat or a key-and-mail stand. Our carpenter unpacks the cabinet, checks panels for transit damage, builds the carcass, fits shelves and drawers, hangs the doors and adjusts hinges and runners so everything closes evenly. The finished unit is levelled so doors do not swing open on their own. We assemble cabinets from Pepperfry, Urban Ladder, Wakefit, IKEA Hyderabad and Amazon or Flipkart sellers, and our team handles carrying the carton within your flat. The price covers labour only; wall fixing is optional and quoted separately. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the job has a 30-day guarantee. Book between 8 AM and 9:30 PM.",
        inclusions: [
          "Unpacking and panel damage check",
          "Carcass, shelf and drawer assembly",
          "Door hinge and drawer runner alignment",
          "Levelling and packaging debris gathered"
        ],
        exclusions: [
          "Wall anchoring unless booked",
          "Missing or broken components",
          "Disassembly of old shoe furniture"
        ],
        faqs: [
          {
            question: "What does shoe cabinet assembly cost?",
            answer: "Shoe cabinet assembly costs ₹299 for 2 compartments, ₹349 for 3, ₹449 for 4 and ₹549 for more than 4 compartments. Prices cover labour; hardware is extra only if needed. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does a 4-compartment shoe cabinet take?",
            answer: "A 4-compartment shoe cabinet usually takes about 1 hour 15 minutes, including door and drawer adjustment. Smaller 2-compartment units are done in roughly 45 minutes, while cabinets with more than 4 compartments take around 1 hour 20 minutes from unpacking to cleanup."
          },
          {
            question: "Do you assemble shoe cabinets with a seat?",
            answer: "Yes. Shoe cabinets with a cushioned seat top, bench-style shoe cabinets and those with a mirror or key shelf are all covered. The carpenter assembles the storage first, then fixes the seat or top panel securely so it can take everyday weight."
          }
        ],
        keywords: [
          "shoe cabinet assembly near me",
          "shoe cabinet assembly hyderabad",
          "shoe storage cabinet installation",
          "wooden shoe cabinet assembly",
          "pepperfry shoe cabinet assembly"
        ]
      }
    },
    {
      id: "dresser-assembly",
      name: "Dresser / dressing table assembly",
      price: "Starts at ₹499",
      fixedRate: "₹499",
      numericPrice: 499,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Dressers with up to 4 drawers or more than 4 drawers",
        "Drawer runners aligned for smooth, even closing",
        "Dressing mirrors fitted firmly to the frame"
      ],
      imageUrl: "/images/carpentry/dresser-assembly.webp",
      description: "Dresser and dressing table assembly in Hyderabad, priced by drawer count. Drawer runners aligned, mirror fitted securely and the unit levelled in your bedroom.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Number of drawers",
          selection: "single",
          options: [
            {
              id: "up-to-4-drawers",
              name: "Up to 4 drawers",
              price: 499,
              duration: "1 hr"
            },
            {
              id: "more-than-4-drawers",
              name: "More than 4 drawers",
              price: 799,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Dresser & Dressing Table Assembly Hyderabad | From ₹499",
        metaDescription: "Dresser and dressing table assembly in Hyderabad from ₹499. Drawers aligned, mirror fitted, unit levelled. 30-day guarantee. Book a carpenter now.",
        h1: "Dresser & Dressing Table Assembly in Hyderabad",
        intro: "Dresser and dressing table assembly in Hyderabad starts at ₹499 for a unit with up to 4 drawers and takes about an hour. Larger chests and dressers with more than 4 drawers cost ₹799 and take around 2 hours, since every drawer box and runner pair must be built and aligned. Our carpenter unpacks the carton, assembles the carcass, builds each drawer, fits the metal or wooden runners and adjusts them so drawer fronts line up with even gaps. For dressing tables, the mirror frame is attached firmly to the top or back panel and checked for any wobble. We assemble dressers from IKEA Hyderabad, including chest-of-drawers models, plus Pepperfry, Urban Ladder, Wakefit, HomeTown and Amazon flat-pack sets for bedrooms in Jubilee Hills, Tellapur and Manikonda. Prices are for labour only; anti-tip wall straps for tall chests can be fitted on request at extra cost. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more and the work carries our 30-day guarantee. Bookings open 8 AM to 9:30 PM daily.",
        inclusions: [
          "Unpacking and sorting of runners and fittings",
          "Carcass and drawer box assembly",
          "Runner alignment and drawer front adjustment",
          "Mirror fitting for dressing tables",
          "Levelling and packaging waste gathered"
        ],
        exclusions: [
          "Wall anchoring or anti-tip straps unless requested",
          "Missing parts or cracked mirrors",
          "Dismantling of an old dresser"
        ],
        faqs: [
          {
            question: "How much does dresser assembly cost in Hyderabad?",
            answer: "Dresser assembly costs ₹499 for a unit with up to 4 drawers and ₹799 for one with more than 4 drawers. These are labour charges covering full assembly and drawer alignment. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and extra hardware is charged only if used."
          },
          {
            question: "Do you assemble IKEA chests of drawers?",
            answer: "Yes. We assemble IKEA chests of drawers and dressers along with Pepperfry, Urban Ladder and Wakefit models. IKEA chests often include anti-tip hardware; our carpenter can fit it to your wall on request, with the extra charge confirmed before any drilling starts."
          },
          {
            question: "How long does a 6-drawer dresser take?",
            answer: "A dresser with more than 4 drawers, such as a 6-drawer chest, usually takes around 2 hours because each drawer is built and aligned individually. A smaller dressing table with up to 4 drawers is normally finished in about an hour, including mirror fitting."
          }
        ],
        keywords: [
          "dresser assembly near me",
          "dressing table assembly hyderabad",
          "chest of drawers assembly",
          "ikea malm dresser assembly hyderabad",
          "dressing table installation near me"
        ]
      }
    },
    {
      id: "magazine-rack-assembly",
      name: "Magazine & newspaper rack assembly",
      price: "Starts at ₹299",
      fixedRate: "₹299",
      numericPrice: 299,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Floor-standing magazine and newspaper racks",
        "Wooden, metal and cane-style frames",
        "Joints tightened so the rack stands steady"
      ],
      imageUrl: "/images/carpentry/magazine-rack-assembly.webp",
      description: "Assembly of floor-standing magazine and newspaper racks in Hyderabad, in wood, metal or cane. Frame tightened and checked so the rack stands steady.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "magazine-rack",
              name: "Magazine / newspaper rack",
              price: 299,
              duration: "45 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Magazine Rack Assembly in Hyderabad | From ₹299",
        metaDescription: "Magazine and newspaper rack assembly in Hyderabad from ₹299. Wooden and metal racks assembled, tightened and levelled at home. Book a carpenter now.",
        h1: "Magazine & Newspaper Rack Assembly in Hyderabad",
        intro: "Magazine and newspaper rack assembly in Hyderabad costs ₹299 and usually takes about 45 minutes. It covers floor-standing racks for living rooms, study corners and office receptions, made from engineered wood, metal or cane-style frames. Small as they are, these racks often arrive with many tiny screws and slotted dividers, and a rack assembled slightly out of square will lean or wobble once it is loaded with papers. Our carpenter unpacks the kit, sorts the fittings, assembles the sides, dividers and base, tightens every joint and checks the rack stands level on your floor. We assemble racks bought from Pepperfry, Urban Ladder, IKEA Hyderabad, Amazon and Flipkart, and can combine this with other small items in the same visit, such as a side table or shoe rack, to save you a second slot. The price is for labour only; wall-mounted magazine holders that need drilling are quoted separately. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work has a 30-day guarantee and visits run 8 AM to 9:30 PM every day.",
        inclusions: [
          "Unpacking and sorting of screws and dividers",
          "Assembly of frame, dividers and base",
          "Joint tightening and stability check",
          "Packaging material gathered"
        ],
        exclusions: [
          "Wall-mounted holders that need drilling",
          "Missing or damaged parts",
          "Repair of old racks"
        ],
        faqs: [
          {
            question: "How much does magazine rack assembly cost?",
            answer: "Magazine and newspaper rack assembly costs ₹299 which covers labour for a standard floor-standing rack. Any extra hardware is billed only if required. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can I add other small furniture in the same visit?",
            answer: "Yes. Many customers book the magazine rack along with a side table, shoe rack or coffee table. Add each item while booking so the carpenter plans enough time, and each item is billed at its own listed price with a single inspection fee."
          },
          {
            question: "How long does magazine rack assembly take?",
            answer: "Most magazine and newspaper racks take about 45 minutes. Racks with many slotted dividers or a small drawer can take slightly longer, but the price stays the same. The carpenter finishes by tightening every joint and checking the rack does not wobble."
          }
        ],
        keywords: [
          "magazine rack assembly",
          "newspaper stand assembly hyderabad",
          "magazine holder assembly near me",
          "small furniture assembly hyderabad"
        ]
      }
    },
    {
      id: "wash-basin-cabinet-assembly",
      name: "Wash basin cabinet assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Vanity cabinets with 2 drawers or with a shelf",
        "Assembly plus wall mounting and levelling included",
        "Cut-outs checked for waste pipe and tap alignment"
      ],
      imageUrl: "/images/carpentry/wash-basin-cabinet-assembly.webp",
      description: "Assembly and wall installation of vanity cabinets under or around the wash basin in Hyderabad, with drawers or a shelf. Cabinet mounted level so the basin sits correctly.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "with-2-drawers",
              name: "With 2 drawers",
              price: 449,
              duration: "45 mins"
            },
            {
              id: "with-shelf",
              name: "With shelf",
              price: 519,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Wash Basin Cabinet Installation Hyderabad | From ₹449",
        metaDescription: "Wash basin cabinet assembly and installation in Hyderabad from ₹449. Vanity units with drawers or shelf, wall-mounted and levelled. Book now.",
        h1: "Wash Basin Cabinet Assembly & Installation in Hyderabad",
        intro: "Wash basin cabinet assembly and installation in Hyderabad starts at ₹449 for a vanity unit with 2 drawers and takes about 45 minutes. A vanity cabinet with a shelf costs ₹519 and takes around an hour. The service covers assembling the cabinet, marking and drilling the wall, fixing the unit with suitable anchors and levelling it so the basin top sits flat. Our carpenter also checks that the back cut-outs line up with your waste pipe and inlet points, since misaligned holes are the most common problem with online vanity units. We install PVC, WPC and engineered-wood cabinets from Amazon, Flipkart, IKEA Hyderabad and local bath-fittings stores in bathrooms across Gachibowli, Bachupally and Secunderabad. Tap, trap and waste connections are plumbing work and are not part of this service, so plan a plumber if the basin needs reconnecting. Prices cover labour; screws and anchors for standard walls are brought along. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job carries a 30-day guarantee and we work 8 AM to 9:30 PM, Monday to Sunday.",
        inclusions: [
          "Unpacking and assembly of the vanity cabinet",
          "Wall marking, drilling and mounting",
          "Levelling so the basin top sits flat",
          "Alignment check of pipe and tap cut-outs",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Plumbing: tap, trap and waste pipe connections",
          "Basin or countertop supply and missing parts",
          "Removal of an old vanity unit"
        ],
        faqs: [
          {
            question: "How much does wash basin cabinet installation cost?",
            answer: "A wash basin cabinet with 2 drawers costs ₹449 to assemble and install, and one with a shelf costs ₹519. Both prices include wall mounting and levelling. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and plumbing connections are not included."
          },
          {
            question: "Will you connect the tap and waste pipe?",
            answer: "No, plumbing connections such as the tap, bottle trap and waste pipe are outside a carpenter's scope. We assemble and mount the cabinet so the openings line up with your pipes; a plumber can then complete the connections quickly without disturbing the cabinet."
          },
          {
            question: "Can you mount a vanity cabinet on a tiled wall?",
            answer: "Yes. Our carpenters drill tiled walls with tile bits at low speed to avoid cracking, then use suitable anchors for the wall behind. They mark points carefully to stay clear of concealed pipes wherever their position is known or visible."
          }
        ],
        keywords: [
          "wash basin cabinet installation",
          "vanity cabinet assembly hyderabad",
          "bathroom vanity installation near me",
          "basin cabinet fitting hyderabad",
          "under sink cabinet assembly"
        ]
      }
    },
    {
      id: "mirror-cabinet-assembly",
      name: "Mirror cabinet assembly & installation",
      price: "Starts at ₹499",
      fixedRate: "₹499",
      numericPrice: 499,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Single and double door mirror cabinets",
        "Wall drilling and mounting included in the price",
        "Mirror doors aligned and checked for smooth closing"
      ],
      imageUrl: "/images/carpentry/mirror-cabinet-assembly.webp",
      description: "Bathroom mirror cabinet assembly and wall installation in Hyderabad for single and double door units. Cabinet mounted level with mirror doors aligned.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Storage & cabinets",
      optionGroups: [
        {
          name: "Number of doors",
          selection: "single",
          options: [
            {
              id: "1-door",
              name: "1 door mirror cabinet",
              price: 499,
              duration: "1 hr 30 mins"
            },
            {
              id: "2-doors",
              name: "2 door mirror cabinet",
              price: 699,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Mirror Cabinet Installation in Hyderabad | From ₹499",
        metaDescription: "Mirror cabinet assembly and installation in Hyderabad from ₹499. 1 and 2 door bathroom cabinets wall-mounted, levelled and aligned. Book today.",
        h1: "Mirror Cabinet Assembly & Installation in Hyderabad",
        intro: "Mirror cabinet assembly and installation in Hyderabad starts at ₹499 for a single-door unit and takes about 1 hour 30 minutes. A double-door mirror cabinet costs ₹699 and takes around 2 hours. The price includes assembling the cabinet, drilling the wall, fixing it with anchors suited to tile or plaster, levelling it above the basin and aligning the mirror doors so they close evenly. Bathroom walls in Hyderabad flats are usually tiled with concealed plumbing behind, so our carpenter marks the position carefully, drills tiles at low speed to prevent cracks and keeps well clear of visible pipe lines. We fit mirror cabinets from Amazon, Flipkart, IKEA Hyderabad and bath-fittings dealers, including units with internal shelves and soft-close hinges. If your cabinet has built-in lights, the carpenter mounts it but wiring is left to an electrician. Prices cover labour; standard screws and anchors come with the carpenter. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee and visits are available 8 AM to 9:30 PM daily.",
        inclusions: [
          "Unpacking and assembly of the mirror cabinet",
          "Wall marking, tile-safe drilling and anchoring",
          "Mounting and levelling above the basin",
          "Door and hinge alignment",
          "Dust and packaging gathered after the job"
        ],
        exclusions: [
          "Electrical wiring for lit mirror cabinets",
          "Replacement of cracked mirrors or missing parts",
          "Removal of an existing mirror or cabinet"
        ],
        faqs: [
          {
            question: "What is the cost of mirror cabinet installation?",
            answer: "A single-door mirror cabinet costs ₹499 to assemble and install, and a double-door mirror cabinet costs ₹699. Wall drilling, mounting and levelling are included. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, so there is no separate visit charge once the job is done."
          },
          {
            question: "Will drilling crack my bathroom tiles?",
            answer: "Our carpenters use tile drill bits at low speed and start with a small pilot hole, which prevents cracking on ceramic and vitrified tiles. If a tile is already hollow or loose behind, they will point it out before drilling so you can choose a different spot."
          },
          {
            question: "Can you install a mirror cabinet with lights?",
            answer: "We can assemble and mount the cabinet at the correct height near the power point, but the electrical connection must be done by an electrician. Many customers schedule the electrician right after our visit, once the cabinet is securely fixed and levelled."
          }
        ],
        keywords: [
          "mirror cabinet installation near me",
          "bathroom mirror cabinet fitting hyderabad",
          "mirror cabinet assembly",
          "bathroom cabinet installation hyderabad",
          "medicine cabinet installation"
        ]
      }
    },
    {
      id: "mandir-assembly",
      name: "Mandir assembly & installation",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Wall-hanging mandirs assembled and mounted",
        "Drilling and anchors suited to brick or concrete walls",
        "Mounted level at a comfortable height for daily pooja"
      ],
      imageUrl: "/images/carpentry/mandir-assembly.webp",
      description: "Assembly and wall mounting of wall-hanging mandirs in Hyderabad. Mounted level at your chosen height with anchors suited to the wall.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Pooja units",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "wall-hanging-mandir",
              name: "Wall-hanging mandir",
              price: 199,
              duration: "20 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Mandir Installation in Hyderabad | From ₹199",
        metaDescription: "Wall-hanging mandir assembly and installation in Hyderabad from ₹199. Drilled, anchored and levelled at your chosen height. Book a carpenter today.",
        h1: "Mandir Assembly & Installation in Hyderabad",
        intro: "Wall-hanging mandir assembly and installation in Hyderabad costs ₹199 and usually takes about 20 minutes. The service covers putting together the mandir, including its dome, bell hooks, drawer or shelf where present, then marking the wall, drilling, fixing it with suitable anchors and checking it is perfectly level. Many families prefer a specific direction and height for the pooja space, so our carpenter confirms the spot with you before drilling and keeps the mandir at a comfortable height for lighting the diya. We install engineered-wood, sheesham and MDF wall mandirs bought from Pepperfry, Amazon, Flipkart and local furniture shops, in homes from Dilsukhnagar and LB Nagar to Kondapur and Miyapur. Heavier floor-standing mandirs or carved teak units may need a site check first, and the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more. The price covers labour; standard screws and wall plugs are brought along. The installation carries our 30-day guarantee, and you can book any day between 8 AM and 9:30 PM, including early slots before festivals.",
        inclusions: [
          "Unpacking and assembly of the mandir",
          "Position and height confirmed with you",
          "Wall drilling, anchoring and mounting",
          "Level check and cleanup of dust and packaging"
        ],
        exclusions: [
          "Electrical work for lights inside the mandir",
          "Missing or damaged mandir parts",
          "Removal of an old mandir"
        ],
        faqs: [
          {
            question: "How much does mandir installation cost in Hyderabad?",
            answer: "Wall-hanging mandir assembly and installation costs ₹199 including drilling, anchoring and levelling. Standard screws and wall plugs are brought by the carpenter. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you install a mandir before a festival or griha pravesh?",
            answer: "Yes. Slots run every day from 8 AM to 9:30 PM, and early-morning visits are popular before festivals and griha pravesh. Book a day or two ahead during Diwali, Dussehra or Ugadi weeks, when demand for mandir installation is higher across Hyderabad."
          },
          {
            question: "Will the wall hold a heavy wooden mandir?",
            answer: "Brick and concrete walls easily hold a wall-hanging mandir when the right anchors are used. For gypsum or hollow partition walls, the carpenter will advise a different spot or extra support. Very heavy carved mandirs may need a site check before mounting."
          }
        ],
        keywords: [
          "mandir installation near me",
          "wall mandir fitting hyderabad",
          "pooja mandir assembly",
          "wall hanging temple installation",
          "carpenter for mandir fitting"
        ]
      }
    },
    {
      id: "pooja-shelf-assembly",
      name: "Pooja shelf assembly & installation",
      price: "Starts at ₹279",
      fixedRate: "₹279",
      numericPrice: 279,
      timeEstimate: "40 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Wooden and engineered-wood pooja shelves",
        "Wall drilling, anchoring and levelling included",
        "Load-checked to hold idols, lamps and pooja items"
      ],
      imageUrl: "/images/carpentry/pooja-shelf-assembly.webp",
      description: "Pooja shelf assembly and wall installation in Hyderabad. Shelf mounted level and firm so it safely holds idols, lamps and pooja items.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Pooja units",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "pooja-shelf",
              name: "Pooja shelf",
              price: 279,
              duration: "40 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Pooja Shelf Installation in Hyderabad | From ₹279",
        metaDescription: "Pooja shelf assembly and wall installation in Hyderabad from ₹279. Drilled, anchored and levelled to hold idols and lamps safely. Book a slot now.",
        h1: "Pooja Shelf Assembly & Installation in Hyderabad",
        intro: "Pooja shelf assembly and installation in Hyderabad costs ₹279 and takes about 40 minutes. It suits compact flats where a full mandir will not fit, so a wall shelf, sometimes with a back panel, small drawer or bell hooks, becomes the pooja corner. The service includes assembling the shelf, confirming the position and height with you, drilling the wall, fixing brackets with anchors suited to brick, concrete or tiled walls, and levelling the shelf so lamps and idols sit steady. Our carpenter checks the shelf takes the weight of brass idols, diyas and kalash without sagging. We install pooja shelves from Pepperfry, Amazon, Flipkart and local shops in 1BHK and 2BHK apartments across Ameerpet, Kukatpally, Madhapur and Uppal, including kitchen-corner and living-room installations. Pricing is for labour; standard screws and plugs are included. Any lighting inside the unit needs an electrician. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the installation is backed by our 30-day guarantee and we visit 8 AM to 9:30 PM, Monday to Sunday.",
        inclusions: [
          "Unpacking and assembly of the pooja shelf",
          "Position and height agreed before drilling",
          "Wall drilling, bracket fixing and anchoring",
          "Level and load check, with dust and packaging gathered"
        ],
        exclusions: [
          "Electrical work for lights",
          "Missing brackets or damaged panels",
          "Removal of an existing shelf"
        ],
        faqs: [
          {
            question: "What is the cost of pooja shelf installation?",
            answer: "Pooja shelf assembly and wall installation costs ₹279 covering assembly, drilling, anchoring and levelling. Standard screws and wall plugs are included. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How much weight can a pooja shelf hold?",
            answer: "That depends on the shelf design and the wall, but a properly anchored shelf on a brick or concrete wall comfortably holds idols, brass lamps and pooja items. Our carpenter checks the load after mounting and advises if heavy metal idols need extra bracket support."
          },
          {
            question: "Can a pooja shelf be fitted in the kitchen?",
            answer: "Yes. Many Hyderabad flats keep the pooja shelf on a kitchen or dining wall. The carpenter will keep it away from the stove and chimney heat, drill through tiles carefully and mount it at a height that is easy to reach while lighting the diya."
          }
        ],
        keywords: [
          "pooja shelf installation near me",
          "pooja shelf fitting hyderabad",
          "wall pooja unit installation",
          "pooja stand assembly",
          "carpenter for pooja shelf"
        ]
      }
    },
    {
      id: "cot-assembly",
      name: "Baby cot / crib assembly",
      price: "Starts at ₹399",
      fixedRate: "₹399",
      numericPrice: 399,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Side rails, base board and drop-side or convertible parts fitted as per manual",
        "Mattress base set at the height you choose and every bolt tightened",
        "Rail gap, wobble and castor lock check before we leave"
      ],
      imageUrl: "/images/carpentry/cot-assembly.webp",
      description: "Baby cot and crib assembly at home in Hyderabad, with side rails, base height and locking castors set up and safety-checked before your baby uses it.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Kids furniture",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "cot",
              name: "Baby cot / crib",
              price: 399,
              duration: "30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Baby Cot Assembly in Hyderabad | From ₹399",
        metaDescription: "Baby cot and crib assembly in Hyderabad from ₹399. Rails, base and castors fitted and safety-checked in about 30 mins. Book a carpenter at home today.",
        h1: "Baby Cot & Crib Assembly in Hyderabad",
        intro: "Baby cot assembly with us costs ₹399 and usually takes about 30 minutes. Our carpenter unpacks the cot, sorts the bolts and dowels, and builds the frame, side rails and mattress base exactly as the manual describes. Whether your cot came from FirstCry, Mothercare, IKEA Hyderabad or a flat-pack delivery from Amazon or Flipkart, the steps are the same: square frame, tight joints, and a base set at the height you want. Before handing it over we push on every rail to check for wobble, look at the gaps between bars, test drop-side or convertible parts, and lock the castors so the cot does not roll on vitrified tiles. Many parents in Kondapur, Gachibowli, Kukatpally and Manikonda book this a few weeks before the due date so the nursery is ready in time. The price is labour only; missing screws or damaged panels must be replaced by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work carries a 30-day guarantee. Slots run Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and sorting of all hardware",
          "Full cot or crib assembly as per manual",
          "Mattress base set at your chosen height",
          "Rail, joint and castor-lock safety check",
          "Packaging debris gathered in one place"
        ],
        exclusions: [
          "Missing, broken or wrong parts from the seller",
          "Wall anchoring or drilling unless requested",
          "Dismantling an old cot is charged separately"
        ],
        faqs: [
          {
            question: "How much does baby cot assembly cost in Hyderabad?",
            answer: "Baby cot or crib assembly costs ₹399 for labour. This covers unpacking, building the frame and rails, setting the base height and a safety check. Spare parts, if any are missing, are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble a cot?",
            answer: "Most cots and cribs take around 30 minutes. Convertible cots that turn into a toddler bed, or models with a drawer underneath, can take a little longer. The carpenter reads the manual first, so parts go in the right order and nothing has to be opened up again later."
          },
          {
            question: "Do you check the cot for safety after assembly?",
            answer: "Yes. After assembly the carpenter shakes each side rail, checks that the bars are evenly spaced and not loose, tests any drop-side or gate latch, and locks the castors. If a part looks cracked or a bolt does not hold, we point it out so you can claim a replacement from the seller."
          },
          {
            question: "Can you assemble cots bought from FirstCry or Amazon?",
            answer: "Yes. We assemble cots and cribs from FirstCry, Mothercare, IKEA, Pepperfry, Amazon, Flipkart and local furniture shops. Keep the manual and the hardware packet ready. If a part is missing, we note it with photos so you can raise a claim with the seller quickly."
          }
        ],
        keywords: [
          "cot assembly near me",
          "baby cot assembly hyderabad",
          "crib assembly service hyderabad",
          "firstcry cot assembly",
          "ikea crib assembly hyderabad",
          "baby bed fitting at home"
        ]
      }
    },
    {
      id: "childrens-bed-assembly",
      name: "Children's bed assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      optionsCount: 4,
      bullets: [
        "Regular, extendable and bunk kids beds, including models with drawers",
        "Guardrails and ladder fixed firmly with every bolt rechecked",
        "Anti-tip wall bracket fitted on request for tall bunk beds"
      ],
      imageUrl: "/images/carpentry/childrens-bed-assembly.webp",
      description: "Assembly of kids beds in Hyderabad homes, from simple single frames and extendable beds to bunk beds with ladders, guardrails and storage drawers.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Kids furniture",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "regular-bed",
              name: "Regular kids bed",
              price: 449,
              duration: "1 hr"
            },
            {
              id: "extendable-bed",
              name: "Extendable kids bed",
              price: 549,
              duration: "3 hrs"
            },
            {
              id: "bunk-bed",
              name: "Kids bunk bed",
              price: 929,
              duration: "3 hrs"
            },
            {
              id: "bunk-bed-with-drawers",
              name: "Kids bunk bed with drawers",
              price: 1499,
              duration: "4 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Kids Bed Assembly in Hyderabad | From ₹449",
        metaDescription: "Children's bed assembly in Hyderabad from ₹449. Regular, extendable and bunk beds with drawers built and safety-checked at home. Book a carpenter now.",
        h1: "Children's Bed Assembly in Hyderabad",
        intro: "Children's bed assembly starts at ₹449 for a regular kids bed and takes about an hour. Pick the option that matches your box: regular kids bed ₹449 extendable kids bed ₹549 kids bunk bed ₹929 or kids bunk bed with drawers ₹1,499. Extendable and bunk models take around 3 hours, and a bunk bed with storage drawers can take 4 hours because of the extra runners and fronts. Our carpenter unpacks everything, matches parts to the manual and builds the frame square so slats sit flat. On bunk beds we fix the ladder and guardrails firmly, then climb-test and shake the structure to make sure nothing shifts. If the bed is tall, we can fit an anti-tip bracket to the wall on request. We assemble beds from IKEA Hyderabad, Pepperfry, Wakefit, Urban Ladder and Amazon or Flipkart deliveries for homes in Miyapur, Bachupally, Kompally and Tellapur. Prices cover labour; missing parts are the seller's responsibility. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job has a 30-day guarantee, and we work Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and sorting of bolts, dowels and slats",
          "Frame, slat and headboard assembly",
          "Ladder and guardrail fitting on bunk beds",
          "Drawer runner fitting and alignment where included",
          "Stability check and packaging debris gathered"
        ],
        exclusions: [
          "Wall anti-tip bracket drilling unless requested",
          "Missing or damaged parts from the seller",
          "Dismantling of an old bed is charged separately"
        ],
        faqs: [
          {
            question: "What does kids bed assembly cost in Hyderabad?",
            answer: "A regular kids bed costs ₹449 to assemble and an extendable kids bed costs ₹549. A kids bunk bed is ₹929 and a bunk bed with storage drawers is ₹1,499. These are labour charges. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does a kids bunk bed take to assemble?",
            answer: "A standard kids bunk bed takes about 3 hours, while a bunk bed with drawers takes about 4 hours because the runners and drawer boxes need careful alignment. A regular kids bed is usually ready in around an hour, and an extendable bed takes roughly 3 hours."
          },
          {
            question: "Is the bunk bed safe for my child after assembly?",
            answer: "We build it exactly to the manual, tighten every bolt, fit guardrails and the ladder firmly, and shake-test the frame before handing it over. For tall bunk beds we recommend an anti-tip wall bracket, which we can drill and fit on request. Always follow the maker's age and weight guidance."
          },
          {
            question: "Can you assemble a kids bed from IKEA or Wakefit?",
            answer: "Yes. We assemble kids beds from IKEA, Wakefit, Pepperfry, Urban Ladder and Amazon or Flipkart sellers, plus locally made knock-down beds. Keep the manual and hardware packet ready. If something is missing, we photograph it so you can request the part from the seller."
          }
        ],
        keywords: [
          "kids bed assembly hyderabad",
          "bunk bed assembly near me",
          "children's bed assembly service",
          "kids bunk bed with drawers assembly",
          "ikea kids bed assembly hyderabad",
          "extendable kids bed assembly"
        ]
      }
    },
    {
      id: "high-chair-assembly",
      name: "Baby high chair assembly",
      price: "Starts at ₹279",
      fixedRate: "₹279",
      numericPrice: 279,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Frame, seat, tray and footrest fitted as per the manual",
        "Folding, height and recline locks tested before handover",
        "Wheel brakes and harness buckle points checked"
      ],
      imageUrl: "/images/carpentry/high-chair-assembly.webp",
      description: "Baby high chair assembly at home in Hyderabad, with tray, harness, footrest and folding or height locks set up and tested.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Kids furniture",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "high-chair",
              name: "High chair",
              price: 279,
              duration: "30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Baby High Chair Assembly in Hyderabad | From ₹279",
        metaDescription: "Baby high chair assembly in Hyderabad from ₹279. Tray, harness, footrest and locks fitted and tested in about 30 mins. Book a carpenter visit today.",
        h1: "Baby High Chair Assembly in Hyderabad",
        intro: "High chair assembly costs ₹279 and is normally done in about 30 minutes. Our carpenter puts together the legs, seat, footrest and tray, threads the harness through the right slots and sets the folding, height and recline locks so they click in properly. We then test each lock, check the tray release, and press down on the frame to confirm it does not wobble on your floor. Wheeled models get their brakes checked; wooden convertible high chairs get every joint tightened. We work on high chairs from FirstCry, Mothercare, IKEA Hyderabad and Amazon or Flipkart deliveries, and we can do it alongside a cot or changing table assembly in the same visit. Families across Kondapur, Nallagandla, Begumpet and Uppal often book this just before a baby starts solids. Hardware is not included; if a screw or buckle is missing, the seller must replace it. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more and the job carries a 30-day guarantee. Book any day, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Frame, seat, tray and footrest assembly",
          "Harness routing as per manual",
          "Lock, brake and stability check",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Missing or damaged parts from the seller",
          "Repair of an old or broken high chair",
          "Fabric cover washing or stitching"
        ],
        faqs: [
          {
            question: "How much does high chair assembly cost?",
            answer: "High chair assembly costs ₹279 for labour. That covers building the frame, fitting the tray, footrest and harness, and testing the locks. Missing parts are not included. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long will the high chair take?",
            answer: "Most high chairs take about 30 minutes. Wooden convertible chairs that turn into a booster or a small table and chair set can take a few minutes more. The carpenter checks every part against the manual first so the chair is built correctly the first time."
          },
          {
            question: "Do you check the locks and harness?",
            answer: "Yes. We test the folding lock, height and recline settings, the tray release and the wheel brakes if your chair has them. We also confirm the harness straps go through the correct slots. If a lock does not engage properly, we show you so you can contact the seller."
          }
        ],
        keywords: [
          "high chair assembly hyderabad",
          "baby high chair assembly near me",
          "firstcry high chair assembly",
          "baby feeding chair fitting",
          "ikea high chair assembly hyderabad"
        ]
      }
    },
    {
      id: "changing-table-assembly",
      name: "Baby changing table assembly",
      price: "Starts at ₹299",
      fixedRate: "₹299",
      numericPrice: 299,
      timeEstimate: "30 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Frame, top tray, shelves and drawers fitted and aligned",
        "Raised safety edges secured and joints tightened",
        "Wobble check, with wall anchoring available on request"
      ],
      imageUrl: "/images/carpentry/changing-table-assembly.webp",
      description: "Baby changing table assembly in Hyderabad, with shelves, drawers and safety edges fitted and the unit checked for wobble and tip-over.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Kids furniture",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "changing-table",
              name: "Changing table",
              price: 299,
              duration: "30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Changing Table Assembly in Hyderabad | From ₹299",
        metaDescription: "Baby changing table assembly in Hyderabad from ₹299. Shelves, drawers and safety edges fitted and checked in about 30 mins. Book your carpenter now.",
        h1: "Baby Changing Table Assembly in Hyderabad",
        intro: "Changing table assembly costs ₹299 and typically takes about 30 minutes. Our carpenter unpacks the box, sorts the cam locks and dowels, and builds the frame, top tray, shelves and any drawers. Raised safety edges around the changing surface are fixed firmly, drawers are aligned so they slide without catching, and the finished unit is pushed from each side to check for wobble. Because a baby will lie on top, we pay attention to tip-over: if the table is tall or has heavy drawers, we can anchor it to the wall on request. We assemble changing tables and dresser-style changers from IKEA Hyderabad, FirstCry, Mothercare, Pepperfry and Amazon or Flipkart flat-pack deliveries in flats across Gachibowli, Madhapur, Attapur and Sainikpuri. The price covers labour only; any missing hinge, screw or panel must come from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee, and visits are available Monday to Sunday between 8 AM and 9:30 PM.",
        inclusions: [
          "Unpacking and sorting of hardware",
          "Frame, tray, shelf and drawer assembly",
          "Safety edge fixing and drawer alignment",
          "Stability and wobble check",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Wall anchoring unless you choose it",
          "Missing or damaged parts from the seller",
          "Changing mat or accessories"
        ],
        faqs: [
          {
            question: "What is the cost of changing table assembly?",
            answer: "Changing table assembly costs ₹299 for labour, covering frame, tray, shelves, drawers and a stability check. Hardware and missing parts are extra if needed. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you fix the changing table to the wall?",
            answer: "Yes, on request. Tall changing tables or units with heavy drawers can tip if a toddler climbs them, so anchoring is a sensible step. The carpenter checks the wall, drills, and fits the bracket supplied with the unit. Tell us while booking so the right drill bits come along."
          },
          {
            question: "How long does changing table assembly take?",
            answer: "Around 30 minutes for most changing tables. Models with three or more drawers, or dresser-style changers with a removable top, can take a bit longer because each drawer needs runners fitted and aligned. We confirm the expected time once we see the box and the manual."
          }
        ],
        keywords: [
          "changing table assembly hyderabad",
          "baby changing table assembly near me",
          "diaper changing station assembly",
          "ikea changing table assembly hyderabad",
          "nursery furniture assembly hyderabad"
        ]
      }
    },
    {
      id: "kids-desk-chair-assembly",
      name: "Children's desk & chair assembly",
      price: "Starts at ₹729",
      fixedRate: "₹729",
      numericPrice: 729,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Desk and matching chair assembled together in one visit",
        "Height and tilt settings adjusted to your child's size",
        "Drawers, hutch shelves and edges checked for smooth use"
      ],
      imageUrl: "/images/carpentry/kids-desk-chair-assembly.webp",
      description: "Assembly of children's study desk and chair sets in Hyderabad, with height settings, drawers and bookshelf parts fitted to suit your child.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Kids furniture",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "desk-and-chair",
              name: "Children's desk and chair set",
              price: 729,
              duration: "1 hr 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Kids Study Desk & Chair Assembly Hyderabad | From ₹729",
        metaDescription: "Children's desk and chair assembly in Hyderabad from ₹729. Height-set desk, chair and drawers built in about 1.5 hrs. Book a carpenter at home today.",
        h1: "Children's Desk & Chair Assembly in Hyderabad",
        intro: "A children's desk and chair set costs ₹729 to assemble and usually takes about 1 hour 30 minutes. That covers the desk, any hutch shelf or drawer pedestal, and the matching chair. Our carpenter builds the frame, fits drawers so they run smoothly, and sets the desk and chair height to suit your child, including the tilt on ergonomic study desks that offer it. Edges and corners are checked for loose trims, and the whole set is levelled so it does not rock on tiles. We regularly assemble kids study sets from IKEA Hyderabad, Pepperfry, Urban Ladder, Wakefit and Amazon or Flipkart sellers, often just before the new school term in June. Homes in Manikonda, Kokapet, Miyapur and LB Nagar book this with a bookshelf or bed in the same visit. The price is labour only; replacement parts, if any are missing, come from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job has a 30-day guarantee, and you can book any day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Desk, hutch and drawer assembly",
          "Chair assembly and height setting",
          "Levelling and final stability check",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Wall mounting of shelves unless requested",
          "Missing or damaged parts from the seller",
          "Disassembly of an old desk is separate"
        ],
        faqs: [
          {
            question: "How much does kids desk and chair assembly cost?",
            answer: "Assembling a children's desk and chair set costs ₹729 for labour. This includes the desk, its drawers or hutch, the chair, height setting and levelling. Hardware is extra only if parts are missing. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you set the desk height for my child?",
            answer: "Yes. On adjustable desks and chairs we set the height so your child's elbows rest comfortably on the desk and feet reach the floor or footrest. If the desk has a tilting top, we set the tilt as well. You can ask the carpenter to show you how to change it later."
          },
          {
            question: "How long does the assembly take?",
            answer: "About 1 hour 30 minutes for a typical desk and chair set. Sets with a tall hutch, several drawers or a bookshelf attached may take a little longer. Our carpenter reads the manual before starting, so the job is done in one go without having to reopen panels."
          }
        ],
        keywords: [
          "kids study table assembly hyderabad",
          "children's desk and chair assembly",
          "kids study desk assembly near me",
          "ikea children's desk assembly hyderabad",
          "ergonomic kids desk assembly"
        ]
      }
    },
    {
      id: "bar-trolley-assembly",
      name: "Bar trolley assembly",
      price: "Starts at ₹699",
      fixedRate: "₹699",
      numericPrice: 699,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "38 reviews",
      optionsCount: 1,
      bullets: [
        "Frame, shelves and glass or bottle holders fitted securely",
        "Castor wheels fitted and brakes tested on your floor",
        "Every joint tightened so the trolley rolls without rattling"
      ],
      imageUrl: "/images/carpentry/bar-trolley-assembly.webp",
      description: "Bar trolley and wine cart assembly in Hyderabad — frame bolt tightening, glass holder rack fitting, tempered glass shelf placement, bottle holder rail mounting, and castor wheel locking mechanism check. Popular in premium residences in Banjara Hills, Jubilee Hills, and Hitech City.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "bar-trolley",
              name: "Bar trolley",
              price: 699,
              duration: "1 hr 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bar Trolley Assembly in Hyderabad | From ₹699",
        metaDescription: "Bar trolley assembly in Hyderabad from ₹699. Frame, glass shelves, bottle holders and castors fitted in about 1.5 hrs. Book a carpenter at home now.",
        h1: "Bar Trolley Assembly in Hyderabad",
        intro: "Bar trolley assembly costs ₹699 and takes about 1 hour 30 minutes. Our carpenter builds the frame, fits the shelves, mounts glass holders and bottle rails, and attaches the castor wheels, then rolls the trolley across your floor to check that it tracks straight and the brakes hold. Tempered glass shelves are seated on their rubber pads or clips so they do not rattle, and metal frames are tightened in the right sequence so the trolley stands square. We assemble bar carts from Pepperfry, Urban Ladder, IKEA Hyderabad, Amazon and Flipkart, as well as imported pieces with metric hardware. Homes in Jubilee Hills, Banjara Hills, Hitech City and Kokapet often book it along with a bar cabinet or bar stools. The price covers labour only; broken glass or missing parts must be replaced by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and the work carries a 30-day guarantee. Visits run every day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Frame and shelf assembly",
          "Glass holder and bottle rail fitting",
          "Castor wheel fitting and brake test",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Broken glass or missing parts from the seller",
          "Wall fixing of any bar accessories",
          "Disassembly of an old trolley is separate"
        ],
        faqs: [
          {
            question: "How much does bar trolley assembly cost?",
            answer: "Bar trolley assembly costs ₹699 for labour, covering frame, shelves, glass and bottle holders and castor wheels. Replacement glass or hardware is not included. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Do you handle glass shelves carefully?",
            answer: "Yes. Glass shelves are unpacked last, checked for chips, and seated on their pads, clips or grooves only after the frame is fully tightened. If a glass panel arrives cracked, we stop and photograph it so you can request a replacement from the seller before we fit it."
          },
          {
            question: "How long does a bar trolley take?",
            answer: "Around 1 hour 30 minutes for most bar trolleys. Simple two-tier carts can be quicker, while models with drawers, wine racks or folding leaves take longer. The carpenter will tell you the expected time after looking at the manual and parts."
          }
        ],
        keywords: [
          "bar trolley assembly hyderabad",
          "bar cart assembly near me",
          "serving trolley assembly",
          "pepperfry bar trolley assembly",
          "wine trolley assembly hyderabad"
        ]
      }
    },
    {
      id: "bar-cabinet-assembly",
      name: "Bar cabinet assembly",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Carcass, doors, wine rack and stemware holder fitted",
        "Hinges adjusted so doors close evenly without gaps",
        "Levelled on your floor, with wall anchoring on request"
      ],
      imageUrl: "/images/carpentry/bar-cabinet-assembly.webp",
      description: "Bar cabinet assembly in Hyderabad, including doors, wine racks, glass holders and shelves aligned so everything opens and closes cleanly.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "bar-cabinet",
              name: "Bar cabinet",
              price: 449,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bar Cabinet Assembly in Hyderabad | From ₹449",
        metaDescription: "Bar cabinet assembly in Hyderabad from ₹449. Doors, wine racks, glass holders and shelves fitted and aligned in about 1 hr. Book a carpenter today.",
        h1: "Bar Cabinet Assembly in Hyderabad",
        intro: "Bar cabinet assembly costs ₹449 and takes about an hour for a typical unit. Our carpenter joins the carcass, fits the back panel, places shelves, and mounts the wine rack and stemware holders where your model has them. Doors are hung and the hinges adjusted until they close flush with even gaps, and any internal light channels or glass panels are seated carefully. Once built, the cabinet is levelled on your tiles or wooden floor, and taller units can be anchored to the wall on request so they stay steady when loaded with bottles. We assemble bar cabinets from Pepperfry, Urban Ladder, HomeTown, IKEA Hyderabad and Amazon or Flipkart sellers for apartments and villas in Jubilee Hills, Financial District, Narsingi and Kondapur. Labour is what you pay for; missing hinges or damaged panels must be replaced by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job is covered by a 30-day guarantee, and you can book any day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Carcass, back panel and shelf assembly",
          "Wine rack and glass holder fitting",
          "Door hanging and hinge adjustment",
          "Levelling and packaging debris gathered"
        ],
        exclusions: [
          "Wall anchoring unless you choose it",
          "Missing or damaged parts from the seller",
          "Electrical wiring for cabinet lights"
        ],
        faqs: [
          {
            question: "What is the cost of bar cabinet assembly?",
            answer: "Bar cabinet assembly costs ₹449 for labour. It covers the carcass, shelves, wine rack and glass holders, door fitting and levelling. Hardware is extra only if something is missing. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you fix the bar cabinet to the wall?",
            answer: "Yes, on request. Tall bar cabinets loaded with bottles can lean forward if the floor is uneven, so anchoring is worth considering. The carpenter checks the wall, drills, and fixes the bracket. Mention it while booking so we bring suitable drill bits and plugs."
          },
          {
            question: "Do you wire the lights in a bar cabinet?",
            answer: "We fit the light channels or strips that come with the cabinet and route the cable neatly, but we do not do electrical wiring or new socket work. If your cabinet needs a new power point, an electrician should handle that before or after our visit."
          }
        ],
        keywords: [
          "bar cabinet assembly hyderabad",
          "bar unit assembly near me",
          "wine cabinet assembly hyderabad",
          "home bar furniture assembly",
          "pepperfry bar cabinet assembly"
        ]
      }
    },
    {
      id: "bar-stool-assembly",
      name: "Bar stool assembly",
      price: "Starts at ₹399",
      fixedRate: "₹399",
      numericPrice: 399,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Gas-lift, swivel and fixed-height stools assembled",
        "Footrest ring and seat fixed tight with no wobble",
        "Floor protectors fitted so stools do not mark tiles"
      ],
      imageUrl: "/images/carpentry/bar-stool-assembly.webp",
      description: "Bar stool assembly at home in Hyderabad, covering gas-lift, swivel and fixed-height stools for kitchen counters and home bars.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "bar-stool",
              name: "Bar stool",
              price: 399,
              duration: "1 hr"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bar Stool Assembly in Hyderabad | From ₹399",
        metaDescription: "Bar stool assembly in Hyderabad from ₹399. Gas-lift, swivel and fixed-height counter stools built and checked in about 1 hr. Book a carpenter today.",
        h1: "Bar Stool Assembly in Hyderabad",
        intro: "Bar stool assembly costs ₹399 and takes about an hour. That covers gas-lift and swivel stools as well as fixed-height wooden or metal counter stools. Our carpenter fits the base, gas cylinder or legs, footrest ring and seat, tightens each bolt in a cross pattern so the seat sits level, and tests the height lever and swivel before handing over. Floor protector pads are fitted so the stool does not scratch vitrified tiles or wooden flooring. We assemble bar and counter stools from IKEA Hyderabad, Pepperfry, Urban Ladder, Amazon and Flipkart for open kitchens and breakfast counters in Gachibowli, Kokapet, Kondapur and Begumpet apartments. If you have bought a full counter set, you can book the bar table or bar table set in the same visit. The price is for labour; missing screws, cylinders or damaged seats must come from the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee, and we take bookings Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Base, legs or gas-lift cylinder fitting",
          "Seat, backrest and footrest assembly",
          "Height, swivel and stability check",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Missing or faulty gas cylinders from the seller",
          "Repair of old or broken stools",
          "Upholstery or seat cover work"
        ],
        faqs: [
          {
            question: "How much does bar stool assembly cost?",
            answer: "Bar stool assembly costs ₹399 for labour. It covers the base or legs, gas-lift cylinder if fitted, seat, backrest and footrest, followed by a height and stability check. Missing parts are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you assemble gas-lift swivel bar stools?",
            answer: "Yes. We fit the base, press the gas cylinder into place, attach the seat plate and footrest ring, then test the height lever and swivel. If the stool sinks or the lever does not respond, the cylinder is likely faulty and we help you document it for the seller."
          },
          {
            question: "Will the stools scratch my tiles?",
            answer: "We fit the floor protector pads or caps supplied with the stool before it touches the floor. If your stools did not come with any, we can advise on felt or rubber pads that suit vitrified tiles or wooden flooring. Pads you buy separately are not included in the price."
          }
        ],
        keywords: [
          "bar stool assembly hyderabad",
          "counter stool assembly near me",
          "gas lift bar stool assembly",
          "kitchen stool assembly hyderabad",
          "ikea bar stool assembly hyderabad"
        ]
      }
    },
    {
      id: "bar-table-assembly",
      name: "Bar table assembly",
      price: "Starts at ₹699",
      fixedRate: "₹699",
      numericPrice: 699,
      timeEstimate: "1 hr 30 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Pedestal, four-leg and wall-folding bar tables assembled",
        "Top fixed square to the base and levelled on your floor",
        "Footrest bars and shelves tightened to stop wobble"
      ],
      imageUrl: "/images/carpentry/bar-table-assembly.webp",
      description: "Bar table and counter-height table assembly in Hyderabad, with the base, top and footrest levelled so the table stands steady.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "bar-table",
              name: "Bar table",
              price: 699,
              duration: "1 hr 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bar Table Assembly in Hyderabad | From ₹699",
        metaDescription: "Bar table assembly in Hyderabad from ₹699. Pedestal, four-leg and counter-height tables built and levelled in about 1.5 hrs. Book a carpenter today.",
        h1: "Bar Table Assembly in Hyderabad",
        intro: "Bar table assembly costs ₹699 and takes about 1 hour 30 minutes. Whether you have a pedestal bar table, a four-leg counter-height table, or a compact unit with a lower shelf or wine rack, our carpenter builds the base, fixes the top square to it, and tightens footrest bars and cross rails so the table does not sway when people lean on it. Adjustable feet are set so the top sits level on your floor, which matters on balcony tiles that slope toward the drain. Tall tables are checked for tip-over, and if you want a wall-folding bar counter fixed instead, we can drill and mount it on request. We assemble bar tables from Pepperfry, IKEA Hyderabad, Urban Ladder, Amazon and Flipkart for flats and villas in Hitech City, Nanakramguda, Tellapur and Banjara Hills. You pay for labour only; missing bolts or damaged tops must be replaced by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job carries a 30-day guarantee, and visits are available daily from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Base, legs and top assembly",
          "Footrest bar, shelf or wine rack fitting",
          "Levelling and wobble check",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Wall mounting unless you choose it",
          "Missing or damaged parts from the seller",
          "Bar stools are booked separately"
        ],
        faqs: [
          {
            question: "What does bar table assembly cost?",
            answer: "Bar table assembly costs ₹699 for labour, covering the base, top, footrest bars or shelves, and levelling. Bar stools are booked separately. Missing parts are not included. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you level a bar table on a sloping balcony?",
            answer: "Yes. Balcony floors in Hyderabad flats usually slope toward the drain, so we set the adjustable feet or add thin packers to bring the top level. If the table has fixed legs with no adjusters, we explain the options before making any change."
          },
          {
            question: "How long does it take to assemble a bar table?",
            answer: "About 1 hour 30 minutes for most bar tables. Simple pedestal tables can be faster, while units with wine racks, drawers or a glass top need more time for alignment. The carpenter confirms the time once the parts and manual are checked."
          }
        ],
        keywords: [
          "bar table assembly hyderabad",
          "counter height table assembly near me",
          "pub table assembly hyderabad",
          "home bar table assembly",
          "balcony bar table assembly"
        ]
      }
    },
    {
      id: "bar-table-set-assembly",
      name: "Bar table set assembly",
      price: "Starts at ₹1,099",
      fixedRate: "₹1,099",
      numericPrice: 1099,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Bar table plus 2 or 4 matching stools in one visit",
        "Stool heights matched to the table top",
        "Every piece levelled and checked for wobble"
      ],
      imageUrl: "/images/carpentry/bar-table-set-assembly.webp",
      description: "Complete bar table set assembly in Hyderabad, with the table and two or four matching stools built, levelled and checked in one visit.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Set size",
          selection: "single",
          options: [
            {
              id: "table-2-chairs",
              name: "Bar table with 2 chairs",
              price: 1099,
              duration: "2 hrs 30 mins"
            },
            {
              id: "table-4-chairs",
              name: "Bar table with 4 chairs",
              price: 1299,
              duration: "3 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Bar Table Set Assembly in Hyderabad | From ₹1,099",
        metaDescription: "Bar table set assembly in Hyderabad from ₹1,099. Bar table with 2 or 4 stools built, levelled and height-matched at home. Book a carpenter visit today.",
        h1: "Bar Table Set Assembly in Hyderabad",
        intro: "Bar table set assembly starts at ₹1,099 for a table with two stools and takes about 2 hours 30 minutes. A table with four stools costs ₹1,299 and takes around 3 hours. Booking the set together means one carpenter builds the table and every stool in a single visit, matches the stool height to the counter, and levels each piece so the set looks even. The table base, top, footrest and any shelf are fixed first; then each stool is assembled, with gas-lift cylinders tested for height and swivel where present. Floor pads go on before anything is placed on your tiles. We assemble bar sets from Pepperfry, IKEA Hyderabad, Urban Ladder, Amazon and Flipkart for kitchen counters, home bars and balconies in Gachibowli, Kokapet, Puppalaguda and Secunderabad. The charge is labour only; missing parts are the seller's responsibility. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job carries a 30-day guarantee, and slots are open Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting for the full set",
          "Bar table base, top and footrest assembly",
          "Assembly of 2 or 4 stools",
          "Height matching, levelling and wobble check",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Missing or damaged parts from the seller",
          "Wall mounting of a folding bar counter unless chosen",
          "Disassembly of old furniture is separate"
        ],
        faqs: [
          {
            question: "How much does bar table set assembly cost?",
            answer: "A bar table with two stools costs ₹1,099 to assemble, and a bar table with four stools costs ₹1,299. These prices cover labour for the full set, including levelling. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does a bar table set take?",
            answer: "A table with two stools takes about 2 hours 30 minutes, and a table with four stools takes about 3 hours. Sets with glass tops, wine racks or gas-lift stools may need a little more time for careful alignment and testing."
          },
          {
            question: "Is it cheaper to book the set than separate items?",
            answer: "Usually yes. Booking a bar table with two stools at ₹1,099 or four stools at ₹1,299 covers everything in one visit, so you pay for a single trip and the carpenter can match the stool height to the table top while assembling."
          }
        ],
        keywords: [
          "bar table set assembly hyderabad",
          "bar table and stools assembly near me",
          "counter table set assembly",
          "pub table set assembly hyderabad",
          "home bar set assembly"
        ]
      }
    },
    {
      id: "swing-chair-assembly",
      name: "Swing chair assembly & installation",
      price: "Starts at ₹449",
      fixedRate: "₹449",
      numericPrice: 449,
      timeEstimate: "1 hr",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Stand-type and hanging swing chairs, single or 2 seater",
        "Ceiling hook fixed only after the RCC slab is checked on site",
        "Chain, spring and cushion seat set at a comfortable height"
      ],
      imageUrl: "/images/carpentry/swing-chair-assembly.webp",
      description: "Swing chair assembly and installation in Hyderabad, covering stand-type swings and hanging swings on a ceiling hook after the slab is checked on site.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Number of seats",
          selection: "single",
          options: [
            {
              id: "single-seater",
              name: "Single seater swing",
              price: 449,
              duration: "1 hr"
            },
            {
              id: "2-seater",
              name: "2 seater swing",
              price: 649,
              duration: "1 hr 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Swing Chair Installation in Hyderabad | From ₹449",
        metaDescription: "Swing chair assembly and installation in Hyderabad from ₹449. Stand or ceiling-hook swings fitted on balconies and in living rooms. Book a carpenter now.",
        h1: "Swing Chair Assembly & Installation in Hyderabad",
        intro: "Swing chair assembly starts at ₹449 for a single seater swing and takes about an hour. A 2 seater swing costs ₹649 and takes around 1 hour 30 minutes. We handle stand-type swings, where the carpenter builds the frame, hangs the basket or seat and checks that the stand sits flat, as well as hanging swings that need a ceiling hook. For hanging swings we first check the ceiling on site: the hook is fixed only into a sound RCC slab, not into false ceiling, gypsum or a cracked area, and we tell you honestly if the spot is not suitable. The chain or rope, spring and seat are then set at a comfortable height with clearance from walls and railings. Hyderabad balconies in Kondapur, Kokapet, Manikonda and Kompally, and terraces in independent houses, are the most common spots. We assemble swings from Pepperfry, Amazon, Flipkart and local makers. Labour is charged; hooks or chains not supplied are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job has a 30-day guarantee, and we work daily 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Stand frame or seat basket assembly",
          "Ceiling hook fixing after an on-site slab check",
          "Chain, spring and seat height adjustment",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Hooks, chains or anchors not supplied with the swing",
          "Fixing into false ceiling, gypsum or damaged slabs",
          "Removal of an old swing is separate"
        ],
        faqs: [
          {
            question: "How much does swing chair installation cost?",
            answer: "Swing chair assembly and installation costs ₹449 for a single seater and ₹649 for a 2 seater swing. This covers assembly, hook or stand setup and height adjustment. Hardware not supplied with the swing is extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you hang a swing from my balcony ceiling?",
            answer: "Often yes, but only after we check the ceiling on site. The hook must go into a sound RCC slab, not false ceiling or gypsum. If the slab is cracked, too thin or has hidden pipes, we will tell you and suggest a stand-type swing instead."
          },
          {
            question: "How long does swing chair installation take?",
            answer: "A single seater swing takes about an hour and a 2 seater swing about 1 hour 30 minutes. Ceiling drilling, stand assembly and height adjustment are included in that time. Heavier wooden jhoolas or swings with canopies may take a little longer."
          },
          {
            question: "Do you assemble swing chairs with stands?",
            answer: "Yes. Stand-type swings need no drilling, so they suit rented flats. We build the stand, hang the basket or seat, set the height and check that all four feet sit flat. On sloping balconies we adjust the position so the swing does not drift toward the railing."
          }
        ],
        keywords: [
          "swing chair installation hyderabad",
          "jhula installation near me",
          "hanging swing chair fitting",
          "balcony swing installation hyderabad",
          "swing chair with stand assembly",
          "ceiling hook swing installation"
        ]
      }
    },
    {
      id: "outdoor-table-chairs-assembly",
      name: "Outdoor table & chairs assembly",
      price: "Starts at ₹219",
      fixedRate: "₹219",
      numericPrice: 219,
      timeEstimate: "45 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Single chairs, a table, or a table with 2 chairs",
        "Weather-resistant hardware tightened and caps fitted",
        "Levelled for sloping balcony and terrace floors"
      ],
      imageUrl: "/images/carpentry/outdoor-table-chairs-assembly.webp",
      description: "Outdoor table and chair assembly for balconies, terraces and gardens in Hyderabad, with each piece levelled for uneven outdoor floors.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "chair",
              name: "Outdoor chair",
              price: 219,
              duration: "45 mins"
            },
            {
              id: "table",
              name: "Outdoor table",
              price: 339,
              duration: "45 mins"
            },
            {
              id: "table-2-chairs",
              name: "Table with 2 chairs",
              price: 649,
              duration: "1 hr 30 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Outdoor Table & Chairs Assembly Hyderabad | From ₹219",
        metaDescription: "Outdoor table and chairs assembly in Hyderabad from ₹219. Balcony, terrace and garden furniture built and levelled at home. Book your carpenter now.",
        h1: "Outdoor Table & Chairs Assembly in Hyderabad",
        intro: "Outdoor furniture assembly starts at ₹219 for a single outdoor chair and takes about 45 minutes. An outdoor table costs ₹339 also about 45 minutes, and a table with two chairs costs ₹649 and takes around 1 hour 30 minutes. Our carpenter builds metal, wicker, rope, acacia and plastic-wood balcony sets, tightens the hardware, fits end caps and feet, and levels each piece. Hyderabad balcony and terrace floors usually slope toward the drain, so we adjust feet or position the set so the table top sits flat and chairs do not rock. Glass tops are fitted last and seated on their pads. This suits the compact balcony sets common in gated communities in Gachibowli, Kondapur and Bachupally, and garden furniture in villas around Shamshabad and Kokapet. We assemble sets from IKEA Hyderabad, Pepperfry, Urban Ladder, Amazon and Flipkart. The price is labour only; missing or rusted parts are replaced by the seller. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the job is covered by a 30-day guarantee, and we visit Monday to Sunday, 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Chair and table frame assembly",
          "Glass or slatted top fitting",
          "Levelling for sloping outdoor floors",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Missing, rusted or damaged parts from the seller",
          "Floor drilling or anchoring unless chosen",
          "Cushion covers and weatherproof coating"
        ],
        faqs: [
          {
            question: "How much does outdoor furniture assembly cost?",
            answer: "An outdoor chair costs ₹219 to assemble, an outdoor table costs ₹339 and a table with two chairs costs ₹649. These are labour charges and include levelling. Missing parts are extra. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you assemble balcony furniture sets?",
            answer: "Yes. Compact balcony sets with a small table and two chairs are among the most common jobs. Book the table with two chairs option at ₹649. We build each piece and set it up so it fits comfortably without blocking the balcony door or drain."
          },
          {
            question: "Will the table wobble on my balcony floor?",
            answer: "Balcony and terrace floors slope for drainage, so some unevenness is normal. We use adjustable feet where available and position the furniture to keep the top flat and chairs steady. If the legs are fixed, we explain what can be done before making any change."
          }
        ],
        keywords: [
          "outdoor furniture assembly hyderabad",
          "balcony table and chairs assembly",
          "garden furniture assembly near me",
          "terrace furniture assembly hyderabad",
          "outdoor chair assembly near me"
        ]
      }
    },
    {
      id: "patio-dining-set-assembly",
      name: "Patio dining set assembly",
      price: "Starts at ₹749",
      fixedRate: "₹749",
      numericPrice: 749,
      timeEstimate: "2 hrs",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Outdoor dining table and full set of chairs assembled",
        "Glass or slatted top seated and umbrella hole aligned",
        "Every piece levelled on terrace, lawn or paver floors"
      ],
      imageUrl: "/images/carpentry/patio-dining-set-assembly.webp",
      description: "Patio dining set assembly in Hyderabad, with the outdoor table, chairs and umbrella base built and levelled on terraces, lawns and large balconies.",
      categoryTitle: "Furniture Assembly",
      categorySlug: "furniture-assembly",
      section: "Bar & outdoor",
      optionGroups: [
        {
          name: "Select type",
          selection: "single",
          options: [
            {
              id: "patio-dining-set",
              name: "Patio dining set",
              price: 749,
              duration: "2 hrs"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Patio Dining Set Assembly in Hyderabad | From ₹749",
        metaDescription: "Patio dining set assembly in Hyderabad from ₹749. Outdoor dining table and chairs built and levelled on terraces and lawns. Book a carpenter at home.",
        h1: "Patio Dining Set Assembly in Hyderabad",
        intro: "Patio dining set assembly costs ₹749 and takes about 2 hours. That covers the outdoor dining table and its matching chairs, whether the set is aluminium, wicker, rope, teak or acacia. Our carpenter builds the table frame, seats the glass or slatted top, aligns the umbrella hole if your table has one, and then assembles each chair and tightens its hardware. Every piece is levelled for the surface it sits on: sloping terrace tiles, garden pavers or lawn stepping stones all need different handling, and we position the set so it stays steady. Villas in Kokapet, Shamshabad, Kompally and Gandipet, and penthouse terraces in Gachibowli and Jubilee Hills, are typical locations for these larger outdoor sets. We assemble sets from IKEA Hyderabad, Pepperfry, Urban Ladder, Amazon and Flipkart. The price is labour only; rusted, missing or damaged parts are the seller's responsibility. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, the work carries a 30-day guarantee, and you can book any day from 8 AM to 9:30 PM.",
        inclusions: [
          "Unpacking and hardware sorting",
          "Outdoor table frame and top assembly",
          "Assembly of all matching chairs",
          "Levelling on terrace, paver or lawn surfaces",
          "Packaging debris gathered"
        ],
        exclusions: [
          "Umbrella and umbrella base assembly unless part of the set",
          "Missing, rusted or damaged parts from the seller",
          "Floor drilling or anchoring unless chosen"
        ],
        faqs: [
          {
            question: "How much does patio dining set assembly cost?",
            answer: "Patio dining set assembly costs ₹749 for labour, covering the outdoor table and its matching chairs, plus levelling. Missing or damaged parts are not included. A ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does it take to assemble a patio dining set?",
            answer: "About 2 hours for a typical outdoor dining table with four to six chairs. Sets with a heavy glass top, extendable table or many chairs may take a little longer. The carpenter confirms the time after checking the parts and manual."
          },
          {
            question: "Can you set up the set on a lawn or terrace?",
            answer: "Yes. We level the set for the surface where it will stay, whether that is a sloping terrace, garden pavers or a firm lawn area. On soft grass we suggest placing the set on pavers or a deck so the legs do not sink over time."
          }
        ],
        keywords: [
          "patio dining set assembly hyderabad",
          "outdoor dining set assembly near me",
          "garden dining table assembly",
          "terrace dining set assembly hyderabad",
          "patio furniture assembly near me"
        ]
      }
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does furniture assembly cost in Hyderabad?",
      answer: "Furniture assembly in Hyderabad starts at ₹179 for a foot stool and ₹199 for a dining chair, side table or shoe rack. Beds start at ₹449 wardrobes at ₹599 sofas at ₹449 and dining sets at ₹699. The largest jobs, such as a hydraulic double bed or a full TV unit, cost ₹1,499. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
    },
    {
      question: "What is the bed assembly cost in Hyderabad?",
      answer: "A single bed costs ₹449 without storage and ₹549 with storage. A double bed is ₹599 without storage and ₹899 with storage. Day beds start at ₹549 loft or bunk beds cost ₹929 and hydraulic beds cost ₹1,299 (single) or ₹1,499 (double), including piston fitting and lid calibration."
    },
    {
      question: "What is the wardrobe assembly cost in Hyderabad?",
      answer: "Wardrobe assembly costs ₹599 for a single-door unit, ₹799 for a sliding-door wardrobe, ₹849 for a double-door, ₹949 for a three-door and ₹1,049 for a four-door wardrobe. Most jobs take 2 to 3 hours 30 minutes, including hinge or track adjustment so the doors close evenly."
    },
    {
      question: "Which furniture do you assemble?",
      answer: "We assemble beds, wardrobes, dining tables and chairs, study and standing desks, coffee and side tables, office and gaming chairs, sofas, recliners, sofa cum beds, TV units, bookshelves, cabinets, shoe racks, dressers, mandirs, kids' cots and bunk beds, bar furniture, swings and outdoor sets. Every item has its own options and price."
    },
    {
      question: "Do you bring your own tools for furniture assembly?",
      answer: "Yes. Our carpenters arrive with a full toolkit, including a power drill, torque driver, hex key set, rubber mallet and spirit level, so you do not need to arrange any tools."
    },
    {
      question: "Can you assemble IKEA, Pepperfry, Urban Ladder or Amazon furniture?",
      answer: "Yes. We assemble flat-pack and knock-down furniture from IKEA Hyderabad, Pepperfry, Urban Ladder, Wakefit, HomeTown, Godrej Interio and items bought on Amazon or Flipkart. Keep the manual and hardware pouch handy; if the manual is missing, we work from the brand's online instructions."
    },
    {
      question: "Are the prices for labour only?",
      answer: "Yes. Option prices cover assembly labour. Missing screws, replacement panels, wall plugs for heavy anchoring and other hardware are extra and quoted before use. Wall-mounted items such as mandirs, mirror cabinets and pooja shelves include drilling and mounting."
    },
    {
      question: "What if parts are missing in my furniture box?",
      answer: "Our carpenter checks the hardware against the manual first. If anything is missing or broken, we photograph it so you can claim a replacement from the brand, and you pay only for the work completed."
    },
    {
      question: "Do you dismantle old furniture before assembling new?",
      answer: "Yes, dismantling is available as a separate job. Mention it while booking and the carpenter will quote it on site before starting."
    }
  ]
};
