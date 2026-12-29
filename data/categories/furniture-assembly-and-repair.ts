import type { ServiceCategory } from "../catalogTypes";

// 6. FURNITURE REPAIR & BED FIXING
export const furnitureAssemblyAndRepair: ServiceCategory = {
  slug: "furniture-assembly-and-repair",
  title: "Furniture Repair – Bed, Sofa, Chair & Table Repair",
  shortTitle: "Furniture & Bed",
  metaTitle: "Furniture Repair in Hyderabad | Bed, Sofa & Chair From ₹49",
  metaDescription: "Furniture repair in Hyderabad from ₹49. Wobbly chairs, squeaky tables, broken sofa legs, bed headboards and hydraulic beds fixed at home. Book a carpenter.",
  iconName: "Armchair",
  startingPrice: "₹49",
  heroImage: "/images/hero/cat-furniture-repair.webp",
  description: "From wobbly dining chairs and uneven tables to broken sofa legs, loose bed headboards, sagging bed supports and hydraulic storage beds that won't lift, our carpenters repair your existing furniture at home across Hyderabad. Table balance fixes start at ₹49 and bed repair at ₹199.",
  highIntentKeywords: [
    "furniture repair near me",
    "furniture carpenter near me",
    "bed repair carpenter near me",
    "sofa repair carpenter near me",
    "chair repair near me hyderabad",
    "wooden table repair near me",
    "hydraulic bed repair near me",
    "furniture repair carpenters near me"
  ],
  features: [
    "Furniture repair combo from ₹199: bed repair plus sofa, chair and table fixes in one visit",
    "Wooden chair and table wobble, squeak and balance repair from ₹49",
    "Sofa leg repair from ₹79 and sofa squeak or wobble repair at ₹99",
    "Bed headboard repair from ₹199 and bed support repair at ₹299",
    "Hydraulic bed gas spring replacement from ₹500, plastic buffers from ₹49 and castor wheels at ₹129"
  ],
  sections: [
    "Furniture repair combos",
    "Bed repair",
    "Chair & table repair",
    "Sofa repair",
    "Buffers & wheels",
    "Assembly"
  ],
  skus: [
    {
      id: "combo-furniture-repair",
      name: "Combo for furniture repair",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      isPackage: true,
      optionsCount: 6,
      bullets: [
        "Fix a bed headboard or bed support and add sofa, chair or table repairs",
        "Plastic buffers and castor wheels fitted during the same visit",
        "One carpenter, one bill, with a 30-day guarantee on the labour"
      ],
      imageUrl: "/images/carpentry/combo-furniture-repair.webp",
      description: "Repair your wooden bed and add small sofa, chair and table fixes to the same visit, so loose legs, wobbles and squeaks are sorted together.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair",
      section: "Furniture repair combos",
      optionGroups: [
        {
          name: "Select wooden bed repair",
          selection: "multi",
          options: [
            { id: "headboard-repair", name: "Headboard repair", price: 199, duration: "20 mins" },
            { id: "bed-support-repair", name: "Bed support repair", price: 299, duration: "30 mins" }
          ]
        },
        {
          name: "Add sofa, chair or table repair",
          selection: "multi",
          isAddOn: true,
          options: [
            { id: "sofa-leg-repair", name: "Sofa leg repair", price: 79, duration: "15 mins", unit: "per leg" },
            { id: "plastic-buffer", name: "Plastic buffer (chair/table)", price: 49, duration: "15 mins", unit: "per item" },
            { id: "squeaky-wobbly-fix", name: "Squeaky / wobbly chair or table fix", price: 99, duration: "15 mins", unit: "per item" },
            { id: "table-chair-wheels", name: "Table / chair wheel fitting", price: 129, duration: "15 mins", unit: "per item" }
          ]
        }
      ],
      seo: {
        metaTitle: "Furniture Repair Combo in Hyderabad | From ₹199",
        metaDescription: "Furniture repair combo in Hyderabad from ₹199: bed headboard or support repair plus sofa, chair and table fixes in one visit. Book a carpenter today.",
        h1: "Furniture Repair Combo in Hyderabad",
        intro: "The furniture repair combo lets you fix your wooden bed and several small sofa, chair and table problems in one carpenter visit. It starts at ₹199 for headboard repair, which takes about 20 minutes, and bed support repair costs ₹299. On top of that you can add a sofa leg repair for ₹79 a plastic buffer for ₹49 a squeaky or wobbly chair or table fix for ₹99 or a castor wheel fitting for ₹129 per item. Most combined bookings finish within an hour. In Hyderabad homes, furniture gets loose for familiar reasons: beds and sofas are shifted during house moves between rented flats, humidity in the monsoon swells the joints and the dry summer shrinks them again, and dining chairs get dragged across vitrified tiles every day. Families in gated communities around Kondapur, Kukatpally and Gachibowli often save these small jobs until they have several. Booking them together means one visit, one bill and a 30-day guarantee on every repair we do.",
        inclusions: [
          "Inspection of the bed, sofa, chairs and tables you point out",
          "Labour for each option you select at the listed price",
          "Tightening, re-gluing and re-screwing loose joints",
          "Fitting of buffers or wheels you supply or approve",
          "Final stability check on every repaired item"
        ],
        exclusions: [
          "Plywood, battens, wheels, buffers or other material (quoted before use)",
          "Upholstery, foam or fabric work",
          "Polishing or repainting after repair"
        ],
        faqs: [
          {
            question: "What does the furniture repair combo cost in Hyderabad?",
            answer: "The combo starts at ₹199 for headboard repair, and bed support repair is ₹299. Add-ons are ₹79 for a sofa leg, ₹49 for a plastic buffer, ₹99 for a squeaky or wobbly chair or table and ₹129 for a wheel. You pay only for the options you select."
          },
          {
            question: "Can I book only sofa or chair repairs without a bed repair?",
            answer: "Yes. Book the separate sofa repair or chair and table repair service instead, where each fix is priced on its own. The combo is meant for homes that need the bed and a few small pieces done in the same visit, avoiding a second ₹149 inspection fee."
          },
          {
            question: "How long does a furniture repair combo visit take?",
            answer: "Headboard repair takes about 20 minutes and bed support repair about 30 minutes. Each sofa, chair or table add-on takes around 15 minutes. A typical combo with a bed and three small fixes is finished in about an hour, including a final stability check."
          },
          {
            question: "Is material included in the combo price?",
            answer: "No. The listed prices cover labour. If a repair needs new plywood, battens, wheels or buffers, the carpenter shows you what is needed and quotes it before using it. You can also buy your own wheels or buffers and we fit them at the same rate."
          }
        ],
        keywords: [
          "furniture repair combo hyderabad",
          "bed and sofa repair at home",
          "furniture repair near me",
          "carpenter for furniture repair",
          "wooden furniture repair package",
          "home furniture fixing hyderabad"
        ]
      }
    },
    {
      id: "bed-plywood-reinforcement",
      name: "Wooden Bed Repair – Headboard, Support & Base",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "2,480 reviews",
      optionsCount: 2,
      bullets: [
        "Re-fixes loose or wobbling headboards to the bed frame",
        "Repairs sagging bed supports, centre beams and middle legs",
        "Replaces cracked base ply with thicker plywood or battens when needed (material extra)"
      ],
      imageUrl: "/images/carpentry/bed-plywood-reinforcement.webp",
      description: "Repair loose headboards, sagging bed supports and cracked bed bases so your wooden bed stops creaking and holds the mattress level, across Secunderabad, Banjara Hills and the rest of Hyderabad.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair",
      section: "Bed repair",
      optionGroups: [
        {
          name: "Select bed repair",
          selection: "multi",
          options: [
            { id: "headboard-repair", name: "Headboard repair", price: 199, duration: "20 mins" },
            { id: "bed-support-repair", name: "Bed support / base repair", price: 299, duration: "30 mins" }
          ]
        }
      ],
      seo: {
        metaTitle: "Wooden Bed Repair in Hyderabad | From ₹199",
        metaDescription: "Wooden bed repair in Hyderabad from ₹199. Loose headboards, sagging supports, creaking frames and cracked bases fixed at home. Book a carpenter today.",
        h1: "Wooden Bed Repair in Hyderabad",
        intro: "Wooden bed repair fixes headboards that wobble or knock against the wall, and bed supports or bases that sag, crack or creak when you turn over. Headboard repair costs ₹199 and takes about 20 minutes; bed support or base repair costs ₹299 and takes about 30 minutes. The carpenter tightens or replaces the corner bolts, re-glues loose joints, adds a centre support leg where the middle has dropped, and re-fixes or reinforces the base boards so the mattress lies flat. If the base ply has cracked, we can replace it with thicker plywood or battens, with the material quoted before work starts. Beds in Hyderabad homes take a beating: they are dismantled and reassembled each time a family changes rented flats, the joints loosen as wood swells in the monsoon and shrinks in the summer, and heavy orthopaedic mattresses press on thin factory bases. We repair a lot of beds in Secunderabad, Kukatpally and Kondapur that only needed a proper centre support to stop sagging.",
        inclusions: [
          "Inspection of headboard, side rails, supports and base",
          "Tightening or replacing loose bolts and screws",
          "Re-gluing and clamping loose wooden joints",
          "Adding or re-fixing centre support legs",
          "Anti-squeak packing where wood rubs on wood"
        ],
        exclusions: [
          "New plywood, battens or support legs (quoted before use)",
          "Hydraulic gas spring replacement (separate service)",
          "Mattress, upholstery or polishing work"
        ],
        faqs: [
          {
            question: "How much does wooden bed repair cost in Hyderabad?",
            answer: "Headboard repair costs ₹199 and bed support or base repair costs ₹299. These prices cover labour. If the base needs new plywood or extra battens, the carpenter quotes the material before starting. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why does my wooden bed creak every time I move?",
            answer: "Creaking usually comes from loose corner bolts, a sagging centre beam or base boards rubbing against the side rails. We tighten the bolts, add or re-fix the middle support and pack the contact points so wood no longer rubs on wood. Bed support repair costs ₹299."
          },
          {
            question: "Can you fix a bed base that is sagging in the middle?",
            answer: "Yes. A sagging middle almost always means the centre beam or its legs have dropped or the base ply has cracked. We restore the support and replace or reinforce the base boards if needed. The repair takes about 30 minutes, with any plywood charged separately."
          },
          {
            question: "My headboard is loose and hits the wall. Can it be repaired?",
            answer: "Yes. Loose headboards usually have stripped screw holes or worn bolts where they join the side rails. We plug and re-drill the holes or fit new bolts so the headboard is firm again. Headboard repair costs ₹199 and takes about 20 minutes."
          }
        ],
        keywords: [
          "wooden bed repair hyderabad",
          "bed repair carpenter near me",
          "cot repair near me",
          "bed headboard repair",
          "sagging bed repair",
          "creaking bed fix near me"
        ]
      }
    },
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
      categorySlug: "furniture-assembly-and-repair",
      section: "Bed repair",
      seo: {
        metaTitle: "Hydraulic Bed Repair in Hyderabad | From ₹500",
        metaDescription: "Hydraulic bed repair in Hyderabad from ₹500. Gas springs replaced and matched to your mattress so the storage lid lifts easily and stays open. Book now.",
        h1: "Hydraulic Bed Repair & Gas Spring Replacement in Hyderabad",
        intro: "Hydraulic bed repair replaces the pair of gas springs that lift the mattress platform of a storage bed, so the lid rises easily and stays open while you reach inside. It starts at ₹500 and takes about 45 minutes. The carpenter removes the mattress, checks both struts and their mounting brackets, measures the mounting points and fits a new pair with the right force rating, usually between 250N and 400N depending on the bed size and mattress weight. A strut that is too weak lets the lid fall; one that is too strong makes it spring up and hard to close. Hydraulic storage beds are standard in Hyderabad flats where cupboard space is tight, and the struts lose gas over a few years, faster in the dry heat of April and May. We replace many in apartments across Kondapur, Gachibowli, Miyapur and Kukatpally. We also tighten loose bracket screws, which is often the hidden reason a newer bed starts to sag.",
        inclusions: [
          "Mattress removal and inspection of both struts and brackets",
          "Selecting struts with the correct force rating for your mattress",
          "Fitting the new pair and re-tightening bracket screws",
          "Lift and stay-open test before the mattress goes back"
        ],
        exclusions: [
          "Cost of the gas spring pair (quoted at MRP before fitting)",
          "Repairing a cracked bed platform or storage box",
          "Mattress or upholstery work"
        ],
        faqs: [
          {
            question: "What is the hydraulic bed repair cost in Hyderabad?",
            answer: "Hydraulic bed repair starts at ₹500 for gas spring replacement and takes about 45 minutes. The final cost depends on the strut rating your bed and mattress need, which we confirm before starting. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "My hydraulic bed won't stay open. What is wrong?",
            answer: "The gas inside the struts has leaked, so they no longer hold the weight of the mattress and platform. Loose mounting brackets can cause the same problem. We replace both struts with a matched pair and tighten the brackets so the lid lifts lightly and stays open."
          },
          {
            question: "Should both gas springs be replaced together?",
            answer: "Yes. Struts age at the same rate, and fitting one new strut beside an old one makes the lid twist and puts strain on the brackets. We always replace them as a pair with the same force rating, which keeps the lift smooth and even on both sides."
          }
        ],
        keywords: [
          "hydraulic bed repair hyderabad",
          "hydraulic bed gas spring replacement",
          "storage bed hydraulic not working",
          "hydraulic bed piston replacement",
          "bed hydraulic repair near me"
        ]
      }
    },
    {
      id: "dining-table-chair-joint",
      name: "Wooden Chair & Table Repair (Wobbly, Squeaky, Uneven)",
      price: "Starts at ₹49",
      fixedRate: "₹49",
      numericPrice: 49,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "1,550 reviews",
      optionsCount: 4,
      bullets: [
        "Tightens and re-glues wobbly mortise and tenon joints on chairs and tables",
        "Stops squeaks by cleaning out old glue and re-clamping loose rails",
        "Levels uneven legs so tables and chairs stand flat on the floor"
      ],
      imageUrl: "/images/carpentry/dining-table-chair-joint.webp",
      description: "Fix wobbly, squeaky or uneven wooden chairs and tables by tightening, re-gluing and levelling loose joints and legs on dining sets across Hyderabad.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair",
      section: "Chair & table repair",
      optionGroups: [
        {
          name: "Select chair repair",
          selection: "multi",
          options: [
            { id: "chair-squeaky-wobbly", name: "Chair squeaky / wobbly repair", price: 99, duration: "15 mins", unit: "per chair" },
            { id: "chair-balance", name: "Chair balance issue", price: 99, duration: "25 mins", unit: "per chair" }
          ]
        },
        {
          name: "Select table repair",
          selection: "multi",
          options: [
            { id: "table-squeaky-wobbly", name: "Table squeaky / wobbly repair", price: 99, duration: "20 mins", unit: "per table" },
            { id: "table-balance", name: "Table balance issue", price: 49, duration: "20 mins", unit: "per table" }
          ]
        }
      ],
      seo: {
        metaTitle: "Wooden Chair & Table Repair in Hyderabad | From ₹49",
        metaDescription: "Wooden chair and table repair in Hyderabad from ₹49. Wobbly, squeaky or uneven dining chairs and tables fixed at home in minutes. Book a carpenter now.",
        h1: "Wooden Chair & Table Repair in Hyderabad",
        intro: "Wooden chair and table repair fixes dining chairs and tables that wobble, squeak or rock on the floor. A table balance fix starts at ₹49 and takes about 20 minutes. Chair squeak or wobble repair costs ₹99 per chair and takes about 15 minutes, and a chair balance issue costs ₹99 and takes about 25 minutes. A squeaky or wobbly table is also ₹99. The carpenter finds which joint is loose, cleans out old dried glue, re-glues and clamps the mortise and tenon or dowel joint, tightens corner blocks and bolts, and trims or packs the legs so the piece stands flat. Dining chairs in Hyderabad homes are dragged across vitrified tiles several times a day, which slowly works the joints loose, and the swing from humid monsoon air to dry summer heat makes wood shrink and swell around the glue. Sets bought for a first flat in Kukatpally or Madhapur often reach this stage after a few years. Fixing joints early prevents a leg from snapping later.",
        inclusions: [
          "Checking every joint and leg on the chairs or tables you book",
          "Cleaning out old glue and re-gluing loose joints",
          "Clamping, re-screwing or re-bolting corner blocks",
          "Levelling legs so the piece stands flat"
        ],
        exclusions: [
          "Replacing a snapped leg or rail (quoted after inspection)",
          "Seat upholstery, cane or cushion work",
          "Polishing or repainting after repair"
        ],
        faqs: [
          {
            question: "How much does wooden chair repair cost in Hyderabad?",
            answer: "A squeaky or wobbly chair costs ₹99 per chair and a chair balance issue costs ₹99 per chair. For tables, a squeaky or wobbly table is ₹99 and a balance issue ₹49. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, so booking several pieces together is better value."
          },
          {
            question: "Why does my dining chair wobble even after tightening the screws?",
            answer: "Most dining chairs are held together by glued joints, not screws. Once the glue dries out, the joint moves however hard the screws are tightened. We open the loose joint, clean out the old glue, re-glue and clamp it, so the chair becomes solid again."
          },
          {
            question: "How do you fix a table that rocks on the floor?",
            answer: "We check whether a leg is shorter or the floor is uneven, then trim, pack or fit an adjustable glide so all four legs touch evenly. A table balance fix costs ₹49 and takes about 20 minutes. Loose joints causing the rocking are fixed separately at ₹99."
          },
          {
            question: "Can you repair a full dining set in one visit?",
            answer: "Yes. A carpenter can repair a table and four to six chairs in a single visit, priced per item. Chairs take about 15 to 25 minutes each and a table about 20 minutes, so a full dining set usually takes around two hours including clamping time."
          }
        ],
        keywords: [
          "wooden chair repair hyderabad",
          "dining chair repair near me",
          "wobbly chair fix",
          "wooden table repair near me",
          "dining table repair hyderabad",
          "squeaky chair repair"
        ]
      }
    },
    {
      id: "sofa-frame-repair",
      name: "Wooden Sofa Repair – Legs, Frame & Wobble",
      price: "Starts at ₹79",
      fixedRate: "₹79",
      numericPrice: 79,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      rating: 4.81,
      reviewsCount: "1,720 reviews",
      optionsCount: 2,
      bullets: [
        "Re-fixes or replaces broken and loose wooden sofa legs",
        "Stops squeaks and wobble by tightening and re-gluing the frame joints",
        "Cracked frame members or sagging webbing assessed and quoted after inspection"
      ],
      imageUrl: "/images/carpentry/sofa-frame-repair.webp",
      description: "Fix loose or broken sofa legs and squeaky, wobbly wooden sofa frames at home; larger frame or webbing repairs are quoted after inspection, across Hyderabad.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair",
      section: "Sofa repair",
      optionGroups: [
        {
          name: "Select sofa repair",
          selection: "multi",
          options: [
            { id: "sofa-leg-repair", name: "Sofa leg repair", price: 79, duration: "15 mins", unit: "per leg" },
            { id: "sofa-squeaky-wobbly", name: "Sofa squeaky / wobbly repair", price: 99, duration: "25 mins" }
          ]
        }
      ],
      seo: {
        metaTitle: "Wooden Sofa Repair in Hyderabad | From ₹79",
        metaDescription: "Wooden sofa repair in Hyderabad from ₹79. Loose or broken sofa legs and squeaky, wobbly frames fixed at home in 15 to 25 mins. Book a carpenter today.",
        h1: "Wooden Sofa Repair in Hyderabad",
        intro: "Wooden sofa repair fixes sofa legs that are loose or broken and frames that squeak, creak or rock when someone sits down. Sofa leg repair costs ₹79 per leg and takes about 15 minutes. Squeaky or wobbly sofa repair costs ₹99 and takes about 25 minutes. The carpenter tips the sofa, opens the bottom dust cover if needed, tightens the leg plates and bolts, re-glues loose frame joints and adds corner blocks where the frame flexes. If a frame member has cracked or the elastic webbing has sagged, we explain what is needed and quote the material and extra time before doing it. Sofas in Hyderabad homes are moved often, from one rented flat to another or from the living room to a balcony for a function, and dragging a heavy sofa by its legs is the most common cause of breakage. Humid monsoon months also loosen glued joints. We repair many sofas in Kondapur, Manikonda and Secunderabad where a single loose leg had made the whole frame rock.",
        inclusions: [
          "Inspection of legs, frame joints and the underside",
          "Re-fixing or tightening legs with new screws or bolts",
          "Re-gluing and blocking loose frame joints",
          "Final sit test to check for squeaks and rocking"
        ],
        exclusions: [
          "New legs, frame wood or webbing (quoted before use)",
          "Upholstery, foam, fabric or leather work",
          "Polishing or recolouring legs"
        ],
        faqs: [
          {
            question: "How much does sofa repair cost in Hyderabad?",
            answer: "Sofa leg repair costs ₹79 per leg and squeaky or wobbly sofa repair costs ₹99. Larger frame or webbing work is quoted after inspection, with the price agreed before we start. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you fix a broken sofa leg?",
            answer: "Yes. If the leg has pulled out, we re-fix it with new screws, a mounting plate or a bolt into solid frame wood. If the leg itself has snapped, we fit a matching replacement that you buy or we source. Leg repair costs ₹79 per leg and takes about 15 minutes."
          },
          {
            question: "Why does my sofa creak when someone sits on it?",
            answer: "Creaking usually comes from loose frame joints rubbing against each other or a leg that is not fully tight. We open the underside, re-glue and block the loose joints and tighten the legs. Squeaky or wobbly sofa repair costs ₹99 and takes about 25 minutes."
          }
        ],
        keywords: [
          "wooden sofa repair hyderabad",
          "sofa leg repair near me",
          "sofa frame repair",
          "squeaky sofa fix",
          "sofa carpenter near me",
          "broken sofa leg repair"
        ]
      }
    },
    {
      id: "plastic-buffer-installation",
      name: "Plastic Buffer Installation (Chair & Table Legs)",
      price: "Starts at ₹49",
      fixedRate: "₹49",
      numericPrice: 49,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Fits plastic or rubber buffers under chair and table legs",
        "Protects vitrified and marble floors from scratches",
        "Reduces scraping noise when chairs are pulled out"
      ],
      imageUrl: "/images/carpentry/plastic-buffer-installation.webp",
      description: "Fit plastic buffers under the legs of chairs and tables to protect tiled floors from scratches and cut the scraping noise.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair",
      section: "Buffers & wheels",
      optionGroups: [
        {
          name: "Select buffer type",
          selection: "multi",
          options: [
            { id: "chair-plastic-buffer", name: "Chair plastic buffer", price: 49, duration: "15 mins", unit: "per chair" },
            { id: "table-plastic-buffer", name: "Table plastic buffer", price: 49, duration: "15 mins", unit: "per table" }
          ]
        }
      ],
      seo: {
        metaTitle: "Chair & Table Buffer Fitting in Hyderabad | From ₹49",
        metaDescription: "Plastic buffer fitting for chair and table legs in Hyderabad from ₹49. Protect vitrified floors and stop scraping noise in 15 mins. Book a carpenter now.",
        h1: "Plastic Buffer Installation for Chair & Table Legs in Hyderabad",
        intro: "Plastic buffer installation fits protective caps or pads under the legs of your chairs and tables, so they slide quietly and stop scratching the floor. It costs ₹49 per chair or ₹49 per table and takes about 15 minutes for each piece. The carpenter cleans the leg ends, removes worn or missing buffers, trims rough edges and fixes new buffers with nails, screws or a press fit depending on the leg. We also check that all legs touch the floor evenly afterwards, because a missing buffer is often the reason a chair rocks. Most Hyderabad apartments have glossy vitrified tiles or marble that scratch easily when bare wooden or metal legs are dragged across them, and the scraping sound carries to the flat below in concrete high-rises. Families in gated communities in Gachibowli and Kondapur often ask for buffers right after buying a new dining set, or before handing back a rented flat. You can supply your own buffers, or we can bring standard sizes.",
        inclusions: [
          "Cleaning and preparing each leg end",
          "Removing old or broken buffers",
          "Fixing new buffers firmly to every leg",
          "Checking that the chair or table stands level"
        ],
        exclusions: [
          "Cost of buffers if we supply them",
          "Repairing loose joints or broken legs (separate service)",
          "Floor polishing or scratch removal"
        ],
        faqs: [
          {
            question: "How much does chair or table buffer fitting cost in Hyderabad?",
            answer: "Plastic buffer fitting costs ₹49 per chair and ₹49 per table for labour. Buffers you supply are fitted at that price; if we bring them, they are charged separately. If this is your only job, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Will buffers stop my chairs from scratching the tiles?",
            answer: "Yes. Most scratches on vitrified or marble floors come from bare wood or metal legs, or from old buffers that have worn through to the nail. Fresh buffers with a smooth base let the chair slide without marking the floor and also reduce the scraping noise."
          },
          {
            question: "How long does it take to fit buffers on a dining set?",
            answer: "About 15 minutes per chair or table, including removing old buffers and levelling. A table with six chairs usually takes under two hours. If any chair also wobbles, the carpenter can fix the joint in the same visit as a separate repair."
          }
        ],
        keywords: [
          "chair leg buffer fitting",
          "table leg protector installation",
          "furniture floor protector hyderabad",
          "chair leg caps near me",
          "plastic buffer for chair legs"
        ]
      }
    },
    {
      id: "table-chair-wheel-fitting",
      name: "Table / Chair Wheel Fitting",
      price: "Starts at ₹119",
      fixedRate: "₹119",
      numericPrice: 119,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Fits castor wheels to tables, chairs, trolleys and storage units",
        "Replaces broken or jammed wheels with matching sizes",
        "Checks that the piece rolls straight and locking wheels hold"
      ],
      imageUrl: "/images/carpentry/table-chair-wheel-fitting.webp",
      description: "Fit or replace castor wheels on tables, chairs and storage units so they roll smoothly and stay level on tiled floors.",
      categoryTitle: "Furniture & Bed",
      categorySlug: "furniture-assembly-and-repair",
      section: "Buffers & wheels",
      optionGroups: [
        {
          name: "Select service",
          selection: "multi",
          options: [
            { id: "wheels-fitting", name: "Wheel / castor fitting", price: 119, duration: "15 mins", unit: "per item" }
          ]
        }
      ],
      seo: {
        metaTitle: "Table & Chair Wheel Fitting in Hyderabad | From ₹119",
        metaDescription: "Table and chair castor wheel fitting in Hyderabad from ₹119. Broken or jammed wheels replaced so furniture rolls smoothly in 15 mins. Book a carpenter.",
        h1: "Table & Chair Wheel Fitting in Hyderabad",
        intro: "Table and chair wheel fitting adds castor wheels to a piece of furniture or replaces wheels that have cracked, jammed or fallen off. It costs ₹119 per item and takes about 15 minutes. The carpenter removes the old wheels, checks the mounting plate or socket, re-drills and plugs stripped holes, and fits the new castors so the table, chair or trolley rolls straight and sits level. Where you want the piece to stay put, we fit locking castors on the front. This service suits study tables, computer chairs with wooden bases, kitchen trolleys, TV units and under-bed storage boxes. In Hyderabad homes many families move furniture around for cleaning, festivals and guests, and cheap plastic castors split under the weight on hard vitrified tiles. Rented flats in Madhapur, Hitec City and Kukatpally often come with furniture whose wheels have long since broken. Bring wheels you like, or the carpenter can suggest rubber-tread castors that are quieter and gentler on floors.",
        inclusions: [
          "Removal of old or broken wheels",
          "Repairing stripped mounting holes",
          "Fitting new castors with the right screws or plates",
          "Roll and level check after fitting"
        ],
        exclusions: [
          "Cost of the castor wheels",
          "Gas lift or mechanism repair on office chairs",
          "Repairing broken legs or frames (separate service)"
        ],
        faqs: [
          {
            question: "How much does wheel fitting for a table or chair cost?",
            answer: "Castor wheel fitting costs ₹119 per item, which covers removing the old wheels, fixing stripped holes and fitting the new set. The wheels themselves are extra. If this is your only job, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Can you add wheels to furniture that never had them?",
            answer: "Usually, yes. If the base has enough solid wood or a flat bottom panel, we fit plate-mounted castors with screws. The carpenter checks the base first and tells you if the piece needs a support strip. Fitting takes about 15 minutes per item."
          },
          {
            question: "Which wheels are best for tiled floors?",
            answer: "Rubber or polyurethane tread castors roll quietly and do not scratch vitrified or marble tiles, unlike hard plastic wheels. For heavy units, pick wheels rated for more than the furniture weight, and choose locking wheels where the piece must stay still."
          }
        ],
        keywords: [
          "table wheel fitting near me",
          "chair castor wheel replacement",
          "furniture wheel installation hyderabad",
          "trolley wheel replacement",
          "castor wheel fitting carpenter"
        ]
      }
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
      categorySlug: "furniture-assembly-and-repair",
      section: "Assembly",
      seo: {
        metaTitle: "IKEA Furniture Assembly in Hyderabad | From ₹400",
        metaDescription: "IKEA and Pepperfry flat-pack furniture assembly in Hyderabad from ₹400. Wardrobes, study tables and bookshelves built and wall-anchored. Book today.",
        h1: "IKEA & Flat-Pack Furniture Assembly in Hyderabad",
        intro: "Flat-pack furniture assembly means building furniture that arrives in boxes, such as IKEA, Pepperfry, Urban Ladder or Amazon pieces, at your home. It starts at ₹400 and usually takes 1 to 2 hours depending on the size of the item. The carpenter checks the parts against the manual, builds the piece in the right order, uses torque-limited drivers so screws do not strip the particle board, adjusts doors and drawers so they close evenly, and anchors tall units to the wall so they cannot tip over. Many Hyderabad families buy from the IKEA store near Hitec City and find the assembly slower than expected, especially for wardrobes and large storage units. Tall units in high-rise flats in Madhapur, Gachibowli and Kondapur must be anchored to concrete or AAC walls, which needs the right drill and plugs. We take the packaging to one side and leave the room tidy. Larger items like double wardrobes and beds are quoted after we see the product list.",
        inclusions: [
          "Unboxing and checking parts against the manual",
          "Full assembly using the manufacturer's hardware",
          "Door, drawer and hinge adjustment",
          "Anti-tip wall anchoring for tall units"
        ],
        exclusions: [
          "Missing or damaged parts from the seller",
          "Packaging disposal outside your home",
          "Modifying or cutting furniture to fit a space"
        ],
        faqs: [
          {
            question: "How much does IKEA furniture assembly cost in Hyderabad?",
            answer: "Flat-pack furniture assembly starts at ₹400 for a standard item such as a study table or bookshelf. Large wardrobes, beds and multi-box units take longer and are quoted after we see the product. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "How long does flat-pack assembly take?",
            answer: "A study table or bookshelf usually takes about 1 hour, and a mid-size storage unit up to 2 hours. Large wardrobes and beds can take longer. Having the boxes opened in the room where the furniture will stand helps the carpenter finish faster."
          },
          {
            question: "Do you anchor tall furniture to the wall?",
            answer: "Yes. Tall bookshelves, wardrobes and storage units are anchored to the wall with the brackets supplied, using plugs that suit concrete, brick or AAC walls. This prevents the unit from tipping when a drawer is pulled out or a child climbs on it."
          }
        ],
        keywords: [
          "ikea furniture assembly hyderabad",
          "flat pack furniture assembly near me",
          "pepperfry furniture assembly",
          "furniture assembly carpenter near me",
          "study table assembly hyderabad"
        ]
      }
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does furniture repair cost in Hyderabad?",
      answer: "Furniture repair in Hyderabad starts at ₹49 for a table balance fix or a plastic buffer. A wobbly chair costs ₹99 a sofa leg ₹79 castor wheel fitting ₹119 headboard repair ₹199 bed support repair ₹299 and hydraulic bed gas spring replacement from ₹500. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
    },
    {
      question: "What is the hydraulic bed repair cost in Hyderabad?",
      answer: "Hydraulic bed repair in Hyderabad starts at ₹500 for gas spring lift replacement and takes about 45 minutes. The final cost depends on the strut rating your bed and mattress need, which we confirm before starting."
    },
    {
      question: "How much does sofa, bed or chair repair cost in Hyderabad?",
      answer: "Sofa leg repair costs ₹79 per leg and a squeaky or wobbly sofa ₹99. Chair squeak, wobble or balance repair costs ₹99 per chair. Bed headboard repair costs ₹199 and bed support repair ₹299. Material such as plywood or webbing is quoted before work begins."
    },
    {
      question: "How long does furniture repair take?",
      answer: "Most furniture repairs are finished in one visit. Buffers, sofa legs and chair squeaks take about 15 minutes each, table repairs about 20 minutes, headboards about 20 minutes, bed supports about 30 minutes and hydraulic gas spring replacement about 45 minutes."
    },
    {
      question: "Why does my wooden bed squeak loudly every time I move?",
      answer: "Beds squeak when centre support beams deflect or wooden slats rub against the side rails. We tighten the corner bolts, reinforce the centre legs and add anti-squeak packing between wooden parts."
    },
    {
      question: "Can you repair a sagging bed base or broken sofa frame instead of replacing it?",
      answer: "Yes. Most sagging beds and loose sofa frames can be repaired. We restore bed supports, reinforce thin bases with plywood or battens, and re-glue or block cracked sofa joints, which usually costs far less than buying new furniture."
    }
  ]
};
