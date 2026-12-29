import type { ServiceCategory } from "../catalogTypes";

// 5. MODULAR KITCHEN
export const modularKitchenCabinets: ServiceCategory = {
  slug: "modular-kitchen-cabinets",
  title: "Modular Kitchen Repair & Cabinetry Services",
  shortTitle: "Modular Kitchen",
  metaTitle: "Modular Kitchen Repair in Hyderabad | From ₹99",
  metaDescription: "Modular kitchen repair in Hyderabad from ₹99. Drawer channels, hinges, lift-up flaps, shelves, utensil racks & sink bases fixed. 30-day guarantee. Book now.",
  iconName: "Utensils",
  startingPrice: "₹99",
  heroImage: "/images/hero/cat-kitchen.webp",
  description: "Restore smooth functioning to your kitchen. Cabinet hydraulic repair starts at ₹99 hinge repair at ₹149 and drawer channel repair at ₹199. We also fit kitchen shelves and utensil racks, align wire baskets and rebuild water-damaged sink bases across Hyderabad.",
  highIntentKeywords: [
    "modular kitchen carpenter near me",
    "kitchen carpenter near me",
    "kitchen cabinet carpenter near me",
    "tandem box repair hyderabad",
    "kitchen drawer channel repair near me",
    "kitchen hinge repair hyderabad",
    "kitchen wire basket repair near me",
    "modular carpenter near me"
  ],
  features: [
    "Kitchen combo from ₹99: hinges, hydraulics, drawer channels, shelves and utensil racks in one visit",
    "Regular and soft-close drawer channel repair from ₹199 (Blum, Hettich & Ebco tandem boxes)",
    "Lift-up flap and cabinet hydraulic repair from ₹99 per shutter",
    "Glass and wooden kitchen shelf installation from ₹149 utensil rack fitting from ₹199",
    "Under-sink moisture-damaged ply replacement with waterproof BWP/HDMR board"
  ],
  sections: [
    "Kitchen combos",
    "Drawers & channels",
    "Cabinet shutters & hinges",
    "Kitchen shelves & racks",
    "Restoration & custom work"
  ],
  skus: [
    {
      id: "combo-kitchen-fittings",
      name: "Combo for kitchen fittings",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      isPackage: true,
      optionsCount: 7,
      bullets: [
        "Bundle hinge, hydraulic and drawer channel repairs in a single visit",
        "Add a utensil rack or kitchen shelf without paying a second visit fee",
        "One carpenter, one bill, with a 30-day guarantee on the labour"
      ],
      imageUrl: "/images/carpentry/combo-kitchen-fittings.webp",
      description: "Fix several kitchen problems in one visit: loose hinges, drooping lift-up shutters, stuck drawer channels, plus new shelves or a utensil rack.",
      categoryTitle: "Modular Kitchen",
      categorySlug: "modular-kitchen-cabinets",
      section: "Kitchen combos",
      optionGroups: [
        {
          name: "Select drawer & cabinet repair",
          selection: "multi",
          options: [
            { id: "hinge-repair-replace", name: "Hinge repair / replace (up to 2 hinges)", price: 149, duration: "15 mins" },
            { id: "cabinet-hydraulic-repair", name: "Cabinet hydraulic repair", price: 99, duration: "20 mins", unit: "per shutter" },
            { id: "regular-channel-repair", name: "Regular drawer channel repair", price: 199, duration: "25 mins", unit: "per drawer" },
            { id: "soft-close-channel-repair", name: "Soft-close channel repair", price: 299, duration: "40 mins", unit: "per drawer" }
          ]
        },
        {
          name: "Add utensil rack installation",
          selection: "multi",
          isAddOn: true,
          options: [
            { id: "utensil-rack-installation", name: "Utensil rack installation", price: 199, duration: "10 mins", unit: "per rack" }
          ]
        },
        {
          name: "Add kitchen shelf",
          selection: "multi",
          isAddOn: true,
          options: [
            { id: "glass-floating-shelf", name: "Glass floating shelf", price: 149, duration: "15 mins", unit: "per shelf" },
            { id: "wooden-shelf", name: "Wooden shelf", price: 199, duration: "15 mins", unit: "per shelf" }
          ]
        }
      ],
      seo: {
        metaTitle: "Kitchen Fittings Combo in Hyderabad | From ₹99",
        metaDescription: "Kitchen fittings combo in Hyderabad from ₹99: hinges, hydraulics, drawer channels, shelves and utensil racks fixed in one visit. Book a carpenter today.",
        h1: "Kitchen Fittings Combo in Hyderabad",
        intro: "The kitchen fittings combo lets you fix every small kitchen problem in one carpenter visit, starting at ₹99. Pick the jobs you need: hinge repair or replacement for up to two hinges at ₹149 cabinet hydraulic repair at ₹99 per shutter, regular drawer channel repair at ₹199 or soft-close channel repair at ₹299 per drawer. You can add a utensil rack installation for ₹199 a glass floating shelf for ₹149 or a wooden shelf for ₹199. A single hydraulic repair takes about 20 minutes, and most combined bookings finish within an hour. Hyderabad kitchens take a lot of punishment: heavy steel and brass vessels load the drawers, steam from pressure cookers softens particle board around hinge screws, and monsoon humidity makes shutters swell and rub. In gated communities across Gachibowli, Kondapur and Kukatpally, many builder-fitted kitchens start showing these faults within three or four years. Bundling the work means one visit, one bill and a 30-day guarantee on everything we touch.",
        inclusions: [
          "Diagnosis of every hinge, hydraulic and channel you point out",
          "Labour for each option you select at the listed price",
          "Re-drilling and re-plugging of stripped screw holes where needed",
          "Final alignment of shutters and drawers so gaps are even",
          "Clean-up of dust and old fittings after the job"
        ],
        exclusions: [
          "New hinges, channels, gas struts, shelves or racks (charged at MRP if we supply them)",
          "Replacing swollen or rotted carcass panels",
          "Countertop, tile or plumbing work"
        ],
        faqs: [
          {
            question: "What does the kitchen fittings combo cost in Hyderabad?",
            answer: "The combo starts at ₹99. Each job is priced separately: cabinet hydraulic repair ₹99 hinge repair for up to two hinges ₹149 regular drawer channel ₹199 soft-close channel ₹299 utensil rack ₹199 glass shelf ₹149 and wooden shelf ₹199. You only pay for what you select."
          },
          {
            question: "Can I add a shelf or utensil rack to a hinge repair booking?",
            answer: "Yes. Choose the hinge or channel repair first, then add a utensil rack at ₹199 a glass floating shelf at ₹149 or a wooden shelf at ₹199. The same carpenter does everything in one visit, so you avoid a second trip and a second ₹149 inspection fee."
          },
          {
            question: "How long does a kitchen combo visit take?",
            answer: "A single hinge job takes about 15 minutes and a cabinet hydraulic repair about 20 minutes. A regular channel needs around 25 minutes and a soft-close channel about 40 minutes. A typical three-job combo is finished in under an hour, including alignment checks and clean-up."
          },
          {
            question: "Is hardware included in the combo price?",
            answer: "No. Listed prices cover labour. If a hinge, channel or gas strut is broken, the carpenter shows you the part and quotes it at MRP before fitting. You can also buy your own Hettich, Ebco or Blum parts and we will fit them at the same labour rate."
          }
        ],
        keywords: [
          "kitchen fittings combo hyderabad",
          "kitchen carpenter package",
          "kitchen cabinet repair near me",
          "kitchen hinge and drawer repair",
          "modular kitchen repair combo",
          "kitchen carpenter visit charges"
        ]
      }
    },
    {
      id: "tandem-box-repair",
      name: "Kitchen Drawer Channel & Tandem Box Repair",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "25 mins",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "2,640 reviews",
      optionsCount: 2,
      bullets: [
        "Repairs regular ball-bearing channels and soft-close tandem box runners (Blum / Hettich / Ebco)",
        "Restores smooth glide and soft-close damping for heavy cookware drawers",
        "Front bracket tilt recalibration to eliminate drawer drag and uneven gaps"
      ],
      imageUrl: "/images/carpentry/tandem-box-repair.webp",
      description: "Repair or replace regular and soft-close kitchen drawer channels so heavy cookware drawers glide and close smoothly in Miyapur, Kukatpally, Gachibowli and Kondapur kitchens.",
      categoryTitle: "Modular Kitchen",
      categorySlug: "modular-kitchen-cabinets",
      section: "Drawers & channels",
      optionGroups: [
        {
          name: "Select channel type",
          selection: "multi",
          options: [
            { id: "regular-channel-repair", name: "Regular drawer channel repair", price: 199, duration: "25 mins", unit: "per drawer" },
            { id: "soft-close-channel-repair", name: "Soft-close / tandem box channel repair", price: 299, duration: "40 mins", unit: "per drawer" }
          ]
        }
      ],
      seo: {
        metaTitle: "Kitchen Drawer Channel Repair in Hyderabad | From ₹199",
        metaDescription: "Kitchen drawer channel and tandem box repair in Hyderabad from ₹199. Stuck, sagging or slamming drawers fixed at home in 25 mins. Book a carpenter now.",
        h1: "Kitchen Drawer Channel & Tandem Box Repair in Hyderabad",
        intro: "Kitchen drawer channel repair fixes drawers that stick, sag, come off their runners or slam shut. Regular ball-bearing channel repair starts at ₹199 per drawer and takes about 25 minutes. Soft-close and tandem box channel repair costs ₹299 per drawer and takes about 40 minutes, because the damper cartridge and the drawer front brackets need careful resetting. Our carpenter removes the drawer, checks both runners for bent ball cages and worn rollers, re-fixes loose screws into fresh wood, and re-aligns the front so the gaps match the shutters around it. In Hyderabad homes the cutlery and thali drawers carry heavy steel vessels every day, and the steam from pressure cookers loosens screws in particle board. Monsoon humidity in July to September makes the carcass swell slightly, which throws the runners out of line. We see this often in builder-fitted kitchens in Kondapur, Kukatpally and Gachibowli gated communities. If a runner pair is broken beyond repair, we quote a matching Hettich, Ebco or Blum replacement before fitting.",
        inclusions: [
          "Drawer removal, runner inspection and cleaning of the track",
          "Re-fixing loose runners with new screws or wood plugs",
          "Soft-close damper reset and front bracket height and tilt adjustment",
          "Test cycles under load so the drawer closes fully every time"
        ],
        exclusions: [
          "New channel or tandem box runners (quoted at MRP before fitting)",
          "Rebuilding a swollen or broken drawer box or carcass panel",
          "Countertop or plumbing work"
        ],
        faqs: [
          {
            question: "How much does kitchen drawer channel repair cost in Hyderabad?",
            answer: "Regular drawer channel repair costs ₹199 per drawer and soft-close or tandem box channel repair costs ₹299 per drawer. These prices cover labour. If a runner is bent or broken, a matching replacement is quoted at MRP before we fit it, so there are no surprises on the bill."
          },
          {
            question: "Why does my soft-close kitchen drawer slam or not close fully?",
            answer: "Usually the soft-close damper has popped out of its seat or the drawer is overloaded, which bends the runner. Sometimes the front bracket has shifted after the carcass swelled in humid weather. We reset the damper, adjust the bracket and test with your normal load for ₹299 per drawer."
          },
          {
            question: "How long does tandem box repair take?",
            answer: "A regular channel repair takes about 25 minutes per drawer. A soft-close tandem box repair takes about 40 minutes because the damper, rear hooks and front brackets each need adjusting. If several drawers need work, the carpenter does them in one visit and tests each one before leaving."
          },
          {
            question: "Can you fix a drawer that has come off its channel completely?",
            answer: "Yes. Most drawers that drop off have stripped screws or a cracked side panel rather than a broken runner. We plug the old holes, re-fix the runner into solid wood and realign it. Regular channels start at ₹199 per drawer; the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          }
        ],
        keywords: [
          "kitchen drawer channel repair hyderabad",
          "tandem box repair hyderabad",
          "soft close drawer repair near me",
          "kitchen drawer runner replacement",
          "drawer slide repair near me",
          "hettich tandem box repair"
        ]
      }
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
      categorySlug: "modular-kitchen-cabinets",
      section: "Drawers & channels",
      seo: {
        metaTitle: "Kitchen Wire Basket Repair in Hyderabad | From ₹300",
        metaDescription: "Kitchen wire basket repair in Hyderabad from ₹300. Tilted thali, cup-saucer and bottle pull-outs aligned and runners cleaned in 40 mins. Book a visit now.",
        h1: "Modular Kitchen Wire Basket Repair in Hyderabad",
        intro: "Wire basket alignment fixes pull-out thali racks, cup-and-saucer baskets and bottle pull-outs that tilt, scrape or refuse to slide. It starts at ₹300 per basket and usually takes about 40 minutes. The carpenter pulls the basket out, checks the runners and the clip-on fascia brackets, removes grease and grit from the ball-bearing track, re-fixes loose screws and levels the basket so the shutter closes flush with its neighbours. Stainless steel baskets in Hyderabad kitchens fail for predictable reasons: heavy steel plates and kadais load one side, cooking oil mixes with dust and jams the bearings, and the cabinet below the hob gets hot enough to soften the particle board around the runner screws. We see a lot of these in apartments in Secunderabad, Madhapur and Kondapur where the kitchen was fitted by the builder in a hurry. If the fascia clips are cracked, we replace them during the same visit, and if the runner itself is bent, we quote a matching pair before fitting.",
        inclusions: [
          "Basket removal, runner degreasing and lubrication",
          "Re-fixing loose runner screws into solid wood",
          "Levelling the basket and shutter so gaps are even",
          "Clip-on fascia bracket refit or replacement"
        ],
        exclusions: [
          "New wire baskets or runner pairs (quoted before fitting)",
          "Repairing a swollen or rotted cabinet base panel",
          "Deep cleaning of the whole kitchen"
        ],
        faqs: [
          {
            question: "How much does wire basket alignment cost in Hyderabad?",
            answer: "Wire basket alignment starts at ₹300 per basket. That covers removal, runner cleaning and lubrication, screw re-fixing and levelling. If a runner pair or basket is damaged, we show you the problem and quote the part before fitting. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why does my thali basket tilt to one side?",
            answer: "Most tilting baskets have one runner pulled loose from the cabinet side, usually because heavy plates sit on one side and heat from the hob softened the board. We plug the old holes, re-fix the runner into firm wood and level both sides so the basket rides straight again."
          },
          {
            question: "How long does wire basket repair take?",
            answer: "One basket takes about 40 minutes, including cleaning the runners and checking the shutter alignment. If you have several baskets, such as a thali unit, a cup-and-saucer unit and a bottle pull-out, the carpenter does them in the same visit and tests each one with its normal load."
          }
        ],
        keywords: [
          "kitchen wire basket repair hyderabad",
          "kitchen basket alignment near me",
          "thali basket repair",
          "pull out basket repair near me",
          "modular kitchen basket repair"
        ]
      }
    },
    {
      id: "hydraulic-lift-flap",
      name: "Overhead Hydraulic Lift Flap Repair",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "1,860 reviews",
      optionsCount: 1,
      bullets: [
        "Repairs or replaces failed gas struts (100N - 250N) on lift-up glass and acrylic shutters",
        "Calibrates lift-up flap stays so the shutter holds open at any angle",
        "Prevents heavy overhead shutters from crashing down on fingers"
      ],
      imageUrl: "/images/carpentry/hydraulic-lift-flap.webp",
      description: "Repair or replace pneumatic gas struts (100N - 250N) on lift-up glass, acrylic and laminate kitchen shutters across Hyderabad modular kitchens.",
      categoryTitle: "Modular Kitchen",
      categorySlug: "modular-kitchen-cabinets",
      section: "Cabinet shutters & hinges",
      optionGroups: [
        {
          name: "Select repair",
          selection: "multi",
          options: [
            { id: "cabinet-hydraulic-repair", name: "Lift-up flap / cabinet hydraulic repair", price: 99, duration: "20 mins", unit: "per shutter" }
          ]
        }
      ],
      seo: {
        metaTitle: "Kitchen Cabinet Hydraulic Repair in Hyderabad | From ₹99",
        metaDescription: "Kitchen cabinet hydraulic and lift-up flap repair in Hyderabad from ₹99 per shutter. Drooping shutters fixed in 20 mins. Book a carpenter visit today.",
        h1: "Kitchen Cabinet Hydraulic & Lift-Up Flap Repair in Hyderabad",
        intro: "Cabinet hydraulic repair fixes overhead kitchen shutters that drop down, refuse to stay open or slam shut. It costs ₹99 per shutter and takes about 20 minutes. The carpenter checks both gas struts or flap stays, the mounting brackets and the hinges, re-fixes anything that has pulled loose and adjusts the stay so the shutter lifts lightly and holds at the height you want. If a strut has lost its gas, we match the Newton rating to the weight of your shutter, because a 100N strut that suits a laminate flap is too weak for a frosted glass one. Lift-up shutters are common above the hob in Hyderabad apartments, so the struts take constant heat and oily steam, and the seals give out sooner than the brochure says. In high-rise flats in Gachibowli, Kondapur and Nallagandla we often find the original struts failing within three to five years. A drooping glass shutter is a real hazard to fingers and heads, so it is worth fixing early.",
        inclusions: [
          "Inspection of gas struts, flap stays, brackets and hinges",
          "Re-fixing loose brackets with fresh screws or wood plugs",
          "Fitting a replacement strut when you approve the part",
          "Adjusting the stay so the shutter holds open safely"
        ],
        exclusions: [
          "Cost of new gas struts or flap stay mechanisms (quoted at MRP)",
          "Replacing a cracked glass or acrylic shutter panel",
          "Electrical work on cabinet lighting"
        ],
        faqs: [
          {
            question: "What is the cost of kitchen cabinet hydraulic repair in Hyderabad?",
            answer: "Cabinet hydraulic or lift-up flap repair costs ₹99 per shutter for labour. If a gas strut has lost pressure and must be replaced, we quote the correct Newton-rated strut before fitting it. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why does my overhead kitchen shutter not stay open?",
            answer: "The gas inside the strut leaks slowly over time, and heat from the hob speeds this up. Loose mounting brackets cause the same symptom. We check both, re-fix the brackets and, if needed, fit a strut matched to your shutter weight so it lifts easily and stays up."
          },
          {
            question: "How long does lift-up flap repair take?",
            answer: "About 20 minutes per shutter. That covers removing the old strut or stay, checking the brackets, fitting the repaired or new part and adjusting the opening angle. Several shutters can be done in the same visit, each priced at ₹99 for labour."
          }
        ],
        keywords: [
          "kitchen cabinet hydraulic repair",
          "lift up shutter repair hyderabad",
          "kitchen gas strut replacement",
          "hydraulic hinge repair kitchen",
          "overhead cabinet shutter repair near me",
          "kitchen flap stay repair"
        ]
      }
    },
    {
      id: "kitchen-cabinet-alignment",
      name: "Kitchen Shutter Hinge Repair & Realignment",
      price: "Starts at ₹149",
      fixedRate: "₹149",
      numericPrice: 149,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "1,950 reviews",
      optionsCount: 1,
      bullets: [
        "Repairs or replaces up to two hinges and adjusts 3D hinge screws to remove uneven gaps",
        "Tightens loose cabinet knobs, G-profile handles and edge profiles",
        "Applies rubber bumper buffers for silent closure"
      ],
      imageUrl: "/images/carpentry/kitchen-cabinet-alignment.webp",
      description: "Repair or replace kitchen shutter hinges and adjust them to remove uneven gaps, rubbing and sagging in modular kitchens across Hyderabad.",
      categoryTitle: "Modular Kitchen",
      categorySlug: "modular-kitchen-cabinets",
      section: "Cabinet shutters & hinges",
      optionGroups: [
        {
          name: "Select repair",
          selection: "multi",
          options: [
            { id: "hinge-repair-replace", name: "Hinge repair / replace (up to 2 hinges)", price: 149, duration: "15 mins", unit: "per shutter" }
          ]
        }
      ],
      seo: {
        metaTitle: "Kitchen Hinge Repair in Hyderabad | From ₹149",
        metaDescription: "Kitchen cabinet hinge repair in Hyderabad from ₹149 for up to 2 hinges. Sagging, rubbing or loose shutters realigned in 15 mins. Book a carpenter now.",
        h1: "Kitchen Shutter Hinge Repair & Realignment in Hyderabad",
        intro: "Kitchen hinge repair fixes cabinet shutters that sag, rub against each other, will not close or hang off a loose hinge. It costs ₹149 per shutter for up to two hinges and takes about 15 minutes. The carpenter checks each hinge cup and mounting plate, re-fixes stripped screws into fresh wood, replaces a broken hinge if you approve the part, and then uses the three adjustment screws to set the shutter's height, depth and side gap so it lines up with the shutters beside it. We also tighten loose handles and knobs while we are there. Kitchens in Hyderabad face steady heat and moisture from cooking, and the monsoon months add humidity that makes particle board swell around hinge screws. That is why hinges in builder-supplied kitchens in Kukatpally, Miyapur and Gachibowli apartments often loosen within a few years. Catching a sagging shutter early stops the screws from tearing out the board, which is far more expensive to repair later.",
        inclusions: [
          "Repair or replacement of up to two hinges on one shutter",
          "Re-plugging of stripped hinge screw holes",
          "Three-way hinge adjustment for even gaps and full closure",
          "Tightening of loose handles and knobs on the same shutter"
        ],
        exclusions: [
          "Cost of new hinges (Hettich, Ebco or Blum quoted at MRP)",
          "Replacing a swollen or broken shutter panel",
          "Re-laminating or repainting shutters"
        ],
        faqs: [
          {
            question: "How much does kitchen hinge repair cost in Hyderabad?",
            answer: "Kitchen hinge repair costs ₹149 per shutter and covers up to two hinges. The price is for labour; if a hinge is broken we quote a matching replacement at MRP before fitting. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Why is my kitchen cabinet door sagging or rubbing?",
            answer: "The hinge screws have usually loosened in the particle board, often after steam and monsoon humidity soften it. Sometimes one adjustment screw has backed out. We re-fix the hinge into firm material and reset the height, depth and side screws so the shutter closes evenly again."
          },
          {
            question: "Can you change normal hinges to soft-close hinges?",
            answer: "Yes. Most modular kitchen shutters accept clip-on soft-close hinges using the same cup hole. We fit and adjust them at ₹149 per shutter for up to two hinges, with the hinges themselves charged separately. The job takes about 15 minutes per shutter."
          }
        ],
        keywords: [
          "kitchen hinge repair hyderabad",
          "kitchen cabinet door alignment",
          "kitchen shutter repair near me",
          "soft close hinge replacement kitchen",
          "sagging cabinet door repair",
          "kitchen cabinet hinge replacement near me"
        ]
      }
    },
    {
      id: "kitchen-shelf-installation",
      name: "Kitchen Shelf Installation",
      price: "Starts at ₹149",
      fixedRate: "₹149",
      numericPrice: 149,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Glass floating or wooden wall shelves fitted level above the counter",
        "Wall plugs and screws chosen for concrete, brick or tiled walls",
        "Drilling through ceramic tiles without cracking them"
      ],
      imageUrl: "/images/carpentry/kitchen-shelf-installation.webp",
      description: "Wall-mount glass floating or wooden shelves in your kitchen for spice jars, containers and cookbooks, drilled level and anchored to suit the wall.",
      categoryTitle: "Modular Kitchen",
      categorySlug: "modular-kitchen-cabinets",
      section: "Kitchen shelves & racks",
      optionGroups: [
        {
          name: "Select shelf type",
          selection: "multi",
          options: [
            { id: "glass-floating-shelf", name: "Glass floating shelf", price: 149, duration: "15 mins", unit: "per shelf" },
            { id: "wooden-shelf", name: "Wooden shelf", price: 199, duration: "15 mins", unit: "per shelf" }
          ]
        }
      ],
      seo: {
        metaTitle: "Kitchen Shelf Installation in Hyderabad | From ₹149",
        metaDescription: "Kitchen shelf installation in Hyderabad from ₹149. Glass floating and wooden shelves fitted level on tiled or concrete walls in 15 mins. Book a carpenter.",
        h1: "Kitchen Shelf Installation in Hyderabad",
        intro: "Kitchen shelf installation means wall-mounting a ready shelf you have bought so it sits level and holds its load safely. A glass floating shelf costs ₹149 and a wooden shelf ₹199 per shelf, and each takes about 15 minutes. The carpenter marks the height with a level, checks for hidden water and electrical lines, drills through the tile with a tile bit so it does not crack, and uses wall plugs suited to the wall behind it. Most Hyderabad apartments have reinforced concrete or solid brick walls in the kitchen, but newer towers in the Financial District and Tellapur often use AAC blocks that need longer anchors. Kitchen shelves carry heavier loads than people expect: steel dabbas of dal and rice, oil bottles and pressure cooker parts. We fit the brackets accordingly and tell you the safe weight limit. Glass shelves near the hob need a little distance from direct heat, and we will suggest the best spot when we see your kitchen.",
        inclusions: [
          "Marking, levelling and drilling for each shelf",
          "Tile-safe drilling and wall plugs suited to the wall type",
          "Fixing of brackets and shelf, and a load check",
          "Clean-up of drilling dust"
        ],
        exclusions: [
          "Cost of the shelf, glass or brackets",
          "Cutting or edge-polishing glass or wood to size",
          "Wall repairs or tile replacement"
        ],
        faqs: [
          {
            question: "What does kitchen shelf installation cost in Hyderabad?",
            answer: "A glass floating shelf costs ₹149 and a wooden shelf costs ₹199 per shelf for installation. The price covers marking, drilling, plugs and fixing. The shelf itself is not included. If you book only a shelf, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Will drilling crack my kitchen wall tiles?",
            answer: "Not when done properly. We use a tile drill bit on a slow, non-hammer setting until we are through the glaze, then switch to a masonry bit for the wall behind. Holes are placed away from tile edges, which is where most cracks begin."
          },
          {
            question: "How much weight can a kitchen floating shelf hold?",
            answer: "It depends on the bracket and the wall. A typical glass floating shelf on concrete holds light jars and spice bottles, while a wooden shelf on proper brackets can take heavier steel containers. The carpenter checks your wall and brackets and tells you a safe limit before leaving."
          }
        ],
        keywords: [
          "kitchen shelf installation hyderabad",
          "glass shelf fitting near me",
          "wooden shelf installation kitchen",
          "floating shelf installation near me",
          "kitchen wall shelf carpenter"
        ]
      }
    },
    {
      id: "kitchen-utensil-rack-installation",
      name: "Kitchen Utensil Rack Installation",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      optionsCount: 1,
      bullets: [
        "Wall-mounts a ready plate, cup or ladle rack at a comfortable height",
        "Drills through tiles cleanly and uses anchors rated for wet steel vessels",
        "Checks level so water drips into the tray, not down the wall"
      ],
      imageUrl: "/images/carpentry/kitchen-utensil-rack-installation.webp",
      description: "Wall-mount a ready stainless steel utensil, plate or ladle rack in your kitchen with tile-safe drilling and anchors suited to the load.",
      categoryTitle: "Modular Kitchen",
      categorySlug: "modular-kitchen-cabinets",
      section: "Kitchen shelves & racks",
      optionGroups: [
        {
          name: "Select service",
          selection: "multi",
          options: [
            { id: "utensil-rack-installation", name: "Utensil rack installation", price: 199, duration: "10 mins", unit: "per rack" }
          ]
        }
      ],
      seo: {
        metaTitle: "Utensil Rack Installation in Hyderabad | From ₹199",
        metaDescription: "Kitchen utensil rack installation in Hyderabad from ₹199. Plate, cup and ladle racks wall-mounted level on tiled walls in about 10 mins. Book a carpenter.",
        h1: "Kitchen Utensil Rack Installation in Hyderabad",
        intro: "Utensil rack installation is wall-mounting a ready stainless steel rack for plates, cups, ladles or a drip tray in your kitchen. It costs ₹199 per rack and takes about 10 minutes once the rack is assembled. The carpenter fixes the height with you, checks for hidden pipes and wiring, drills through the tile with a tile bit and fixes the rack with anchors strong enough for a full load of wet steel plates. A rack loaded with washed vessels in a Hyderabad home can weigh far more than it looks, so we do not rely on thin plastic plugs. We also make sure the rack slopes slightly toward the drip tray, so water does not run down the wall and stain the grout. This service is popular in rented flats in Kukatpally, Ameerpet and Madhapur, where tenants want a rack without changing the kitchen. If your rack still needs to be put together from parts, mention it while booking so the carpenter plans the extra time.",
        inclusions: [
          "Height marking and level check with you",
          "Tile-safe drilling and heavy-duty wall anchors",
          "Fixing the rack and drip tray, then a load test",
          "Clean-up of drilling dust"
        ],
        exclusions: [
          "Cost of the utensil rack",
          "Assembly of a flat-packed rack from loose parts",
          "Plumbing or tile replacement"
        ],
        faqs: [
          {
            question: "How much does utensil rack installation cost in Hyderabad?",
            answer: "Utensil rack installation costs ₹199 per rack. That includes marking, tile-safe drilling, anchors and fixing. The rack itself is not included. If this is your only job, the ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, so you are not charged twice for the visit."
          },
          {
            question: "Can a utensil rack be fixed on a tiled kitchen wall?",
            answer: "Yes. Almost every rack we fit goes on tiles. We drill through the glaze with a tile bit, then into the concrete or brick behind, and position the holes away from tile edges. The finished rack is level and firm enough for a full load of plates."
          },
          {
            question: "How long does it take to fix a utensil rack?",
            answer: "About 10 minutes for a ready rack, including marking and a load check. If several racks or a rack plus shelves are needed, book the kitchen fittings combo so one carpenter does everything in the same visit. Each rack is priced at ₹199."
          }
        ],
        keywords: [
          "utensil rack installation hyderabad",
          "kitchen rack fitting near me",
          "plate rack wall mounting",
          "steel utensil stand installation",
          "kitchen rack carpenter near me"
        ]
      }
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
      categorySlug: "modular-kitchen-cabinets",
      section: "Restoration & custom work",
      seo: {
        metaTitle: "Sink Cabinet Water Damage Repair Hyderabad | From ₹800",
        metaDescription: "Under-sink cabinet water damage repair in Hyderabad from ₹800. Rotten ply replaced with waterproof BWP board, countertop untouched. Book an inspection.",
        h1: "Under-Sink Cabinet Water Damage Repair in Hyderabad",
        intro: "Under-sink restoration replaces the swollen, rotting base and side panels of the cabinet below your kitchen sink without removing the granite countertop. It starts at ₹800 and usually takes 2 to 3 hours, depending on how far the damage has spread. The carpenter cuts out only the soft and blackened sections, dries and treats the area against fungus, and fits new boiling-waterproof BWP plywood or HDMR board cut to size. An aluminium drip sheet is added on the base so future leaks run off instead of soaking in. In Hyderabad kitchens the sink cabinet is the first part to fail: a slow drip from the waste coupling or RO line goes unnoticed for months, and monsoon humidity keeps the board damp. Many builder kitchens in Manikonda, Kondapur and Kukatpally use ordinary MR-grade particle board here, which swells permanently once wet. We recommend fixing the leak first; our carpenter will point out the source, and a plumber should seal it before the new panels go in.",
        inclusions: [
          "Removal of swollen and rotted base or side panels",
          "Anti-fungal treatment of the cavity",
          "Cutting and fitting new waterproof board to size",
          "Aluminium drip sheet on the cabinet base",
          "Re-hanging the existing shutters and hinges"
        ],
        exclusions: [
          "Plumbing repairs to the sink, waste pipe or RO line",
          "Countertop or tile work",
          "Material beyond the standard base area (quoted after inspection)"
        ],
        faqs: [
          {
            question: "How much does under-sink cabinet repair cost in Hyderabad?",
            answer: "Under-sink water damage restoration starts at ₹800. The final price depends on how many panels are rotted and the board you choose, which we quote after inspecting the cabinet. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Do you have to remove the granite countertop?",
            answer: "No. We cut out the damaged base and side sections from inside the cabinet and fit new panels below the counter. The granite, sink and tiles stay untouched, which saves time and avoids the risk of cracking the stone during removal."
          },
          {
            question: "How long does sink cabinet restoration take?",
            answer: "Usually 2 to 3 hours in a single visit. Larger damage that has reached the side walls or neighbouring cabinets can take longer, and the carpenter will tell you after inspection. You can use the sink again the same day once the drip sheet is fitted."
          },
          {
            question: "Will the new board get damaged again by water?",
            answer: "We use boiling-waterproof BWP plywood or HDMR board with sealed edges and an aluminium drip sheet, so occasional splashes will not cause swelling. A constant leak will still cause trouble over time, so please have a plumber fix the source of water first."
          }
        ],
        keywords: [
          "kitchen sink cabinet repair hyderabad",
          "under sink cabinet water damage",
          "sink base plywood replacement",
          "kitchen cabinet water damage repair",
          "bwp plywood sink cabinet",
          "rotten sink cabinet repair near me"
        ]
      }
    },
    {
      id: "chimney-wooden-duct-enclosure",
      name: "Chimney Wooden Duct Boxing & Vibration Dampening",
      price: "Starts at ₹549",
      fixedRate: "₹549",
      numericPrice: 549,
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
      categorySlug: "modular-kitchen-cabinets",
      section: "Restoration & custom work",
      seo: {
        metaTitle: "Chimney Duct Boxing in Hyderabad | From ₹549",
        metaDescription: "Chimney duct boxing in Hyderabad from ₹549. Exposed exhaust pipes hidden in a laminate-matched wooden box with anti-vibration pads. Book a carpenter.",
        h1: "Chimney Duct Wooden Boxing in Hyderabad",
        intro: "Chimney duct boxing hides the exposed aluminium or PVC exhaust pipe of your kitchen chimney inside a neat wooden enclosure that matches your cabinets. It starts at ₹549 and takes about 1 hour 15 minutes for a standard straight run. The carpenter measures the duct path from the chimney hood to the wall outlet, builds a box from plywood or board, adds rubber anti-vibration pads where the pipe touches the frame, and finishes it with laminate close to your existing shutters. Besides looking cleaner, the pads cut the hum and rattle that many chimney motors make at high speed. In Hyderabad apartments the chimney is often installed after the kitchen is finished, so the duct runs across the wall in plain view, sometimes through a corner above the cabinets. This is common in newer flats in Gachibowli, Tellapur and Kokapet. We leave an access panel so the duct can be cleaned or replaced later without tearing the box apart, and the finished box is easy to wipe down.",
        inclusions: [
          "Measuring the duct route and planning the enclosure",
          "Building and fixing the wooden box to wall or ceiling",
          "Rubber anti-vibration pads at contact points",
          "Laminate finish and a removable access panel"
        ],
        exclusions: [
          "Chimney installation, cleaning or electrical work",
          "Premium laminate or veneer beyond the standard range",
          "Changing the duct route through walls"
        ],
        faqs: [
          {
            question: "How much does chimney duct boxing cost in Hyderabad?",
            answer: "Chimney duct boxing starts at ₹549 for a standard straight run. Longer runs, bends or premium laminates are quoted after the carpenter measures the duct. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          },
          {
            question: "Will boxing the duct reduce chimney noise?",
            answer: "It usually helps. Much of the rattle comes from the duct vibrating against the wall or cabinet. We add rubber pads at every contact point inside the box, which stops that buzz. The motor sound itself depends on the chimney, so we cannot make a loud motor silent."
          },
          {
            question: "Can the duct still be cleaned after boxing?",
            answer: "Yes. Every enclosure we build has a removable access panel held with screws or magnetic catches. You or a chimney technician can open it to clean or replace the duct without breaking the box. The job takes about 1 hour 15 minutes for a typical straight run."
          }
        ],
        keywords: [
          "chimney duct boxing hyderabad",
          "chimney pipe cover wooden",
          "kitchen chimney duct enclosure",
          "hide chimney pipe kitchen",
          "chimney duct carpenter near me"
        ]
      }
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does modular kitchen repair cost in Hyderabad?",
      answer: "Modular kitchen repair in Hyderabad starts at ₹99 for cabinet hydraulic repair. Hinge repair is ₹149 regular drawer channel repair ₹199 and soft-close channel repair ₹299. Wire basket alignment starts at ₹300, chimney duct boxing at ₹549 and under-sink restoration at ₹800. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
    },
    {
      question: "What is the tandem box or kitchen drawer channel repair cost in Hyderabad?",
      answer: "Regular kitchen drawer channel repair costs ₹199 per drawer and soft-close or tandem box channel repair costs ₹299 per drawer. Genuine Blum, Hettich or Ebco runners, if needed, are quoted before work begins."
    },
    {
      question: "How much does it cost to install a kitchen shelf or utensil rack?",
      answer: "A glass floating shelf costs ₹149 and a wooden shelf ₹199 per shelf to install. A utensil rack costs ₹199. Combine them with hinge or channel repairs in the kitchen fittings combo, which starts at ₹149 so one carpenter does everything in a single visit."
    },
    {
      question: "How long does kitchen cabinet repair take?",
      answer: "Hinge repair takes about 15 minutes, a cabinet hydraulic about 20 minutes, a regular drawer channel about 25 minutes and a soft-close channel about 40 minutes. Shelves take about 15 minutes each. Chimney duct boxing takes about 1 hour 15 minutes and under-sink restoration 2 to 3 hours."
    },
    {
      question: "Why do my modular kitchen drawers slam shut or fail to close?",
      answer: "Drawers slam or fail to close when overloaded slides dislodge their soft-close dampers or bend the ball-cage. We reset the soft-close cartridge or replace the runner pair with high-load slides."
    },
    {
      question: "Do you supply Blum and Hettich original kitchen hinges?",
      answer: "Yes. Our carpenters carry genuine factory-sealed Blum, Hettich and Ebco soft-close hinges and tandem box components, charged at MRP. You can also buy your own and we fit them at the same labour rate."
    }
  ]
};
