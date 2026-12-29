import type { ServiceCategory } from "../catalogTypes";

// CURTAIN & WINDOW FITTING
export const windowAndCurtainFitting: ServiceCategory = {
  slug: "window-and-curtain-fitting",
  title: "Curtain Rod, Blinds, Mosquito Net & Window Repair",
  shortTitle: "Curtain & Window",
  metaTitle: "Curtain Rod, Blinds & Mosquito Net Fitting in Hyderabad",
  metaDescription: "Curtain rod, blinds & mosquito net fitting in Hyderabad from ₹49. Window latch, hinge & AC frame work at home. 30-day guarantee. Book a carpenter today.",
  iconName: "AppWindow",
  startingPrice: "₹49",
  heroImage: "/images/hero/cat-window.webp",
  description: "Curtain rods, roller and motorised blinds, mosquito nets, window latches, hinges and window AC frames fitted or repaired at your home across Hyderabad. Curtain rods start at ₹199 mosquito nets at ₹149 and window accessories at ₹99.",
  highIntentKeywords: [
    "curtain rod installation near me",
    "blinds installation hyderabad",
    "mosquito net fitting near me",
    "window repair carpenter near me",
    "window ac frame installation hyderabad",
    "curtain fitting carpenter near me",
    "window latch repair near me"
  ],
  features: [
    "Single and double curtain rods levelled with a laser line on 2 or 3 brackets",
    "Roller, zebra, roman, vertical and motorised blinds fitted inside or outside the window recess",
    "Mosquito nets for windows up to 7×8 ft in velcro, frame or roller style",
    "Window hooks, latches, handles and hinges repaired or replaced from ₹99",
    "Wooden window AC frames built and old AC openings closed neatly"
  ],
  sections: [
    "Curtain & window combos",
    "Curtain rods & blinds",
    "Mosquito nets",
    "Window repair & accessories",
    "Window AC frame"
  ],
  skus: [
    {
      id: "combo-curtain-window",
      name: "Combo for curtains & windows",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      isPackage: true,
      optionsCount: 17,
      bullets: [
        "Book curtain rods, blinds, mosquito nets and window fixes in one visit",
        "Each job priced separately so you pay only for what you pick",
        "One carpenter with drill, laser level and wall plugs for every window"
      ],
      imageUrl: "/images/carpentry/combo-curtain-window.webp",
      description: "Bundle curtain rods, blinds, mosquito nets, window accessories and AC frame work into one carpenter visit. Pick the jobs you need and see the price of each before booking.",
      categoryTitle: "Curtain & Window",
      categorySlug: "window-and-curtain-fitting",
      section: "Curtain & window combos",
      optionGroups: [
        {
          name: "Select curtain rod installation",
          selection: "multi",
          options: [
            { id: "single-rod-2-brackets", name: "Single rod (up to 2 brackets)", price: 199, duration: "20 mins", unit: "per rod" },
            { id: "single-rod-3-brackets", name: "Single rod (3 brackets)", price: 229, duration: "25 mins", unit: "per rod" },
            { id: "double-rod-2-brackets", name: "Double rod (up to 2 brackets)", price: 229, duration: "25 mins", unit: "per rod" },
            { id: "double-rod-3-brackets", name: "Double rod (3 brackets)", price: 249, duration: "30 mins", unit: "per rod" }
          ]
        },
        {
          name: "Add blinds & mosquito net",
          selection: "multi",
          isAddOn: true,
          options: [
            { id: "blinds-measurement", name: "Blinds measurement visit", price: 49, duration: "10 mins" },
            { id: "non-motorised-blinds", name: "Non-motorised blinds fitting", price: 199, duration: "15 mins", unit: "per blind" },
            { id: "motorised-blinds", name: "Motorised blinds fitting", price: 299, duration: "30 mins", unit: "per blind" },
            { id: "mosquito-net-small", name: "Mosquito net – up to 2×3 ft", price: 149, duration: "20 mins", unit: "per net" },
            { id: "mosquito-net-medium", name: "Mosquito net – up to 5×6 ft", price: 249, duration: "30 mins", unit: "per net" },
            { id: "mosquito-net-large", name: "Mosquito net – up to 7×8 ft", price: 399, duration: "1 hr", unit: "per net" }
          ]
        },
        {
          name: "Add window repair & accessories",
          selection: "multi",
          isAddOn: true,
          options: [
            { id: "window-latch", name: "Window latch", price: 99, duration: "15 mins", unit: "per item" },
            { id: "window-hook", name: "Window hook", price: 99, duration: "10 mins", unit: "per item" },
            { id: "window-handle", name: "Window handle", price: 99, duration: "10 mins", unit: "per item" },
            { id: "window-hinge-repair", name: "Window hinge repair / replace", price: 149, duration: "20 mins", unit: "per window" },
            { id: "window-misalignment", name: "Window misalignment fix", price: 199, duration: "20 mins", unit: "per window" }
          ]
        },
        {
          name: "Add window AC frame work",
          selection: "multi",
          isAddOn: true,
          options: [
            { id: "window-closing-after-ac", name: "Window closing after AC removal", price: 99, duration: "20 mins" },
            { id: "window-ac-frame", name: "Window AC frame installation", price: 349, duration: "1 hr" }
          ]
        }
      ],
      seo: {
        metaTitle: "Curtain & Window Combo in Hyderabad | From ₹199",
        metaDescription: "Curtain rods, blinds, mosquito nets & window repairs in one visit in Hyderabad, from ₹199 per rod. Pick only what you need. Book your carpenter today.",
        h1: "Curtain & Window Fitting Combo in Hyderabad",
        intro: "The curtain and window combo lets you book every window job in your home for a single carpenter visit, starting at ₹199 for a single curtain rod. Add-ons include a blinds measurement at ₹49 mosquito nets from ₹149 window latches, hooks and handles at ₹99 and a window AC frame at ₹349. Small jobs take 10 to 30 minutes each, so a typical 2BHK with rods, nets and a few latches is done in one to two hours. This combo suits families moving into a new flat in Kokapet, Tellapur or Gachibowli, where every window needs rods and nets before the first monsoon. It also helps older homes in Ameerpet or Secunderabad that have loose latches and stiff wooden shutters. Our carpenters carry a hammer drill, laser level and the right wall plugs for concrete, brick and AAC block walls. You choose the jobs, see each price upfront and pay only for the work done. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more, and every job carries our 30-day guarantee.",
        inclusions: [
          "Labour for each job you select, priced individually",
          "Wall drilling, plugs and screws for brackets and frames",
          "Laser levelling of rods, blinds and nets",
          "Basic clean-up of drilling dust before we leave"
        ],
        exclusions: [
          "Curtain rods, blinds, nets, latches or AC frame material unless you buy them through us",
          "Grill welding, glass replacement or civil work on window openings",
          "Installing or servicing the air conditioner itself"
        ],
        faqs: [
          {
            question: "How much does the curtain and window combo cost in Hyderabad?",
            answer: "There is no fixed package fee. Each job is priced on its own: blinds measurement ₹49 a single curtain rod from ₹199 a mosquito net from ₹149 latches and handles ₹99 each and a window AC frame ₹349. You add the jobs you need and pay their total."
          },
          {
            question: "Can I book curtain rods for all rooms in one visit?",
            answer: "Yes. Add as many rods as you need in the combo and one carpenter fits them all in a single visit. A single rod on two brackets is ₹199 and takes about 20 minutes, so three or four rooms are usually finished within two hours."
          },
          {
            question: "Do I need to buy rods, blinds and nets before the visit?",
            answer: "It helps if you already have them, since prices shown are for labour. If you have not bought them yet, book the ₹49 blinds measurement or ask the carpenter during the visit, and we can suggest suitable sizes and sources before fitting."
          },
          {
            question: "Is there a guarantee on window and curtain fitting work?",
            answer: "Yes. Every job in the combo carries a 30-day guarantee. If a bracket loosens, a net sags or a latch stops locking because of our fitting, we return and fix it free. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
          }
        ],
        keywords: [
          "curtain and window fitting hyderabad",
          "curtain rod and mosquito net installation",
          "window carpenter near me",
          "home shifting carpenter hyderabad",
          "window fittings combo"
        ]
      }
    },
    {
      id: "curtain-rod-blinds",
      name: "Curtain Rod & Blinds Installation",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "3,400 reviews",
      optionsCount: 6,
      bullets: [
        "Fits single or double curtain rods on 2 or 3 brackets, plus roller, zebra and motorised blinds",
        "Laser levelling keeps rods and blinds straight above the window lintel",
        "Wall plugs matched to concrete, brick or AAC block so brackets hold under daily pulling"
      ],
      imageUrl: "/images/carpentry/curtain-rod-blinds.webp",
      description: "Fit single or double curtain rods and blinds straight and sturdy with laser-level alignment across Hyderabad high-rise apartments.",
      categoryTitle: "Curtain & Window",
      categorySlug: "window-and-curtain-fitting",
      section: "Curtain rods & blinds",
      optionGroups: [
        {
          name: "Select rod type",
          selection: "single",
          options: [
            { id: "single-rod-2-brackets", name: "Single rod (up to 2 brackets)", price: 199, duration: "20 mins", unit: "per rod" },
            { id: "single-rod-3-brackets", name: "Single rod (3 brackets)", price: 229, duration: "25 mins", unit: "per rod" },
            { id: "double-rod-2-brackets", name: "Double rod (up to 2 brackets)", price: 229, duration: "25 mins", unit: "per rod" },
            { id: "double-rod-3-brackets", name: "Double rod (3 brackets)", price: 249, duration: "30 mins", unit: "per rod" }
          ]
        },
        {
          name: "Add blinds fitting",
          selection: "multi",
          options: [
            { id: "non-motorised-blinds", name: "Non-motorised blinds fitting", price: 199, duration: "15 mins", unit: "per blind" },
            { id: "motorised-blinds", name: "Motorised blinds fitting", price: 299, duration: "30 mins", unit: "per blind" }
          ]
        }
      ],
      seo: {
        metaTitle: "Curtain Rod Installation in Hyderabad | From ₹199",
        metaDescription: "Curtain rod installation in Hyderabad from ₹199. Single or double rods, laser-levelled, plus blinds fitting. 30-day guarantee. Book a carpenter today.",
        h1: "Curtain Rod & Blinds Installation in Hyderabad",
        intro: "Curtain rod installation in Hyderabad starts at ₹199 for a single rod on up to two brackets and takes about 20 minutes. A single rod on three brackets or a double rod on two brackets costs ₹229 and a double rod on three brackets ₹229. Blinds can be added in the same visit at ₹199 for manual roller, zebra or roman blinds and ₹299 for motorised blinds. Wide living-room windows and balcony sliding doors in gated communities around Kondapur, Gachibowli and Narsingi usually need a third bracket in the middle so the rod does not bow under heavy blackout curtains. West-facing flats often add a double rod for a sheer and a blackout layer to cut the afternoon heat. Our carpenters mark the bracket line with a laser level, drill clean holes into concrete or AAC block, and use plugs suited to each wall so brackets stay firm through years of daily pulling. Every rod and blind is checked for smooth sliding before we leave, and the work carries a 30-day guarantee.",
        inclusions: [
          "Marking and laser levelling of the bracket line",
          "Drilling, wall plugs and screws for each bracket",
          "Fitting the rod, finials and rings or the blind headrail",
          "Sliding test and dust clean-up"
        ],
        exclusions: [
          "Curtain rods, brackets, curtains and blinds themselves",
          "Stitching, hemming or altering curtains",
          "Ceiling-track false-ceiling work or electrical wiring for motorised blinds"
        ],
        faqs: [
          {
            question: "What is the curtain rod installation charge in Hyderabad?",
            answer: "A single curtain rod on up to two brackets costs ₹199. A single rod on three brackets or a double rod on two brackets is ₹229 and a double rod on three brackets is ₹229. Prices are per rod and cover drilling, plugs, screws and levelling."
          },
          {
            question: "When does a curtain rod need three brackets?",
            answer: "Rods longer than about five feet, or rods carrying heavy blackout or velvet curtains, need a middle bracket to stop sagging. Most living-room windows and balcony sliding doors in Hyderabad flats fall in this range, so we usually recommend the three-bracket option there."
          },
          {
            question: "Can you fit blinds in the same visit as curtain rods?",
            answer: "Yes. Add blinds while booking and the carpenter fits them along with the rods. Manual roller, zebra or roman blinds cost ₹199 each and motorised blinds ₹299 each. Motorised blinds need a power point near the window, which an electrician should provide."
          },
          {
            question: "Will the brackets hold in AAC block walls?",
            answer: "Yes, if the right plug is used. AAC blocks are soft and normal plugs spin loose, so we use special lightweight-block anchors or deeper fixings there. We check the wall type before drilling and choose the fixing to suit it."
          }
        ],
        keywords: [
          "curtain rod installation near me",
          "curtain rod fitting hyderabad",
          "double curtain rod installation",
          "curtain bracket fixing",
          "blinds and curtain fitting hyderabad",
          "carpenter for curtain rod near me"
        ]
      }
    },
    {
      id: "blinds-installation",
      name: "Blinds Installation & Measurement",
      price: "Starts at ₹49",
      fixedRate: "₹49",
      numericPrice: 49,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Accurate inside-recess and outside-mount measurements before you order blinds",
        "Fits roller, zebra, roman, vertical and Venetian blinds on concrete or wooden frames",
        "Motorised blinds mounted, aligned and tested with the remote"
      ],
      imageUrl: "/images/carpentry/blinds-installation.webp",
      description: "Measurement and fitting of roller, zebra, roman, vertical and motorised blinds for windows and balcony doors across Hyderabad.",
      categoryTitle: "Curtain & Window",
      categorySlug: "window-and-curtain-fitting",
      section: "Curtain rods & blinds",
      optionGroups: [
        {
          name: "Select service",
          selection: "multi",
          options: [
            { id: "blinds-measurement", name: "Blinds measurement visit", price: 49, duration: "10 mins" },
            { id: "non-motorised-blinds", name: "Non-motorised blinds fitting (roller, zebra, roman, vertical)", price: 199, duration: "15 mins", unit: "per blind" },
            { id: "motorised-blinds", name: "Motorised blinds fitting", price: 299, duration: "30 mins", unit: "per blind" }
          ]
        }
      ],
      seo: {
        metaTitle: "Blinds Installation in Hyderabad | From ₹49",
        metaDescription: "Blinds installation in Hyderabad from ₹49 for measurement. Roller, zebra, roman & motorised blinds fitted level at home. Book a carpenter visit today.",
        h1: "Blinds Installation & Measurement in Hyderabad",
        intro: "Blinds installation in Hyderabad starts at ₹49 for a measurement visit that takes about 10 minutes. Fitting a manual roller, zebra, roman or vertical blind costs ₹199 per blind and takes around 15 minutes, while a motorised blind costs ₹299 and takes about 30 minutes including remote pairing. Measuring first matters because most online blinds are made to order, and a 1 cm error on an inside-recess blind means it scrapes the frame or leaves a light gap. Many flats in Kokapet, Financial District and Kondapur have deep window recesses with aluminium sliding frames, so we check whether the blind should sit inside the recess or on the wall above. West-facing rooms often need blackout rollers to block the harsh afternoon sun, and zebra blinds are popular in living rooms for adjustable light. Our carpenter drills the bracket holes, levels the headrail with a laser, clips the blind in and checks it rolls or tilts smoothly. Work is covered by a 30-day guarantee.",
        inclusions: [
          "Width and drop measurement for inside or outside mounting",
          "Drilling, plugs and screws for blind brackets",
          "Headrail levelling and smooth-operation test",
          "Remote pairing and limit setting for motorised blinds"
        ],
        exclusions: [
          "The blinds, brackets or motors themselves",
          "Electrical wiring or a new power point for motorised blinds",
          "Cutting or shortening blind fabric"
        ],
        faqs: [
          {
            question: "How much does blinds installation cost in Hyderabad?",
            answer: "A measurement visit costs ₹49. Fitting a manual roller, zebra, roman or vertical blind is ₹199 per blind and a motorised blind is ₹299 per blind. Prices are for labour, drilling and wall plugs; the blinds themselves are bought separately by you."
          },
          {
            question: "Should blinds be fitted inside or outside the window recess?",
            answer: "Inside-recess fitting looks neater when the recess is deep enough for the bracket and the frame is square. Outside mounting blocks more light and hides uneven frames. During the ₹49 measurement visit we check depth and squareness and suggest the better option."
          },
          {
            question: "Do you fit blinds bought online from Amazon or IKEA?",
            answer: "Yes. We fit blinds from any brand or local shop as long as the brackets and parts are in the box. Tell us the blind type while booking, and keep the instruction sheet handy so the carpenter can follow any brand-specific bracket spacing."
          }
        ],
        keywords: [
          "blinds installation near me",
          "blinds fitting hyderabad",
          "roller blinds installation",
          "zebra blinds fitting",
          "motorised blinds installation hyderabad",
          "window blinds measurement"
        ]
      }
    },
    {
      id: "mosquito-net-installation",
      name: "Mosquito Net Installation for Windows",
      price: "Starts at ₹149",
      fixedRate: "₹149",
      numericPrice: 149,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Fits velcro, fixed-frame and roller mosquito nets on windows up to 7×8 ft",
        "Gap-free edges so mosquitoes cannot slip in at corners",
        "Works on aluminium, UPVC, wooden and grill windows"
      ],
      imageUrl: "/images/carpentry/mosquito-net-installation.webp",
      description: "Mosquito net installation for windows and balcony openings of every size, fitted tight with no gaps across Hyderabad homes.",
      categoryTitle: "Curtain & Window",
      categorySlug: "window-and-curtain-fitting",
      section: "Mosquito nets",
      optionGroups: [
        {
          name: "Select size",
          selection: "single",
          options: [
            { id: "mosquito-net-small", name: "Mosquito net – up to 2×3 ft", price: 149, duration: "20 mins", unit: "per net" },
            { id: "mosquito-net-medium", name: "Mosquito net – up to 5×6 ft", price: 249, duration: "30 mins", unit: "per net" },
            { id: "mosquito-net-large", name: "Mosquito net – up to 7×8 ft", price: 399, duration: "1 hr", unit: "per net" }
          ]
        }
      ],
      seo: {
        metaTitle: "Mosquito Net Installation in Hyderabad | From ₹149",
        metaDescription: "Mosquito net installation in Hyderabad from ₹149. Velcro, frame & roller nets fitted gap-free on any window. 30-day guarantee. Book a carpenter now.",
        h1: "Mosquito Net Installation for Windows in Hyderabad",
        intro: "Mosquito net installation in Hyderabad starts at ₹149 for a window up to 2×3 ft and takes about 20 minutes. A net up to 5×6 ft costs ₹229 and takes around 30 minutes, and a large opening up to 7×8 ft, such as a balcony door, costs ₹399 and takes about an hour. Hyderabad sees its worst dengue and malaria months from July to October, when the monsoon leaves standing water in construction sites and lake areas around Kukatpally, Miyapur and Manikonda. A well-fitted net is the simplest way to keep windows open for cross-ventilation without mosquitoes. We fit velcro nets for rented flats where you cannot drill much, fixed aluminium-frame nets for permanent use, and roller or pleated nets for windows you open often. The carpenter measures, trims and fixes the net so every edge sits flush, then checks the corners where gaps usually appear. Labour is priced per net; net and frame material are extra unless you already have them. All work carries a 30-day guarantee.",
        inclusions: [
          "Measuring and trimming the net to the window opening",
          "Fixing velcro, frame profiles or roller cassette",
          "Sealing corners and edges so there are no gaps",
          "Opening and closing test for frame and roller nets"
        ],
        exclusions: [
          "Net fabric, aluminium frames or roller cassettes unless supplied",
          "Grill welding or window frame repair",
          "Door mesh shutters (booked under door accessories)"
        ],
        faqs: [
          {
            question: "What is the mosquito net fitting charge in Hyderabad?",
            answer: "Fitting costs ₹149 for a window up to 2×3 ft, ₹229 for an opening up to 5×6 ft and ₹399 for an opening up to 7×8 ft. Prices are per net for labour; the net and any frame are extra unless you already have them."
          },
          {
            question: "Which mosquito net type is best for a rented flat?",
            answer: "Velcro nets are best for rented flats because they stick to the window frame with minimal or no drilling and come off cleanly when you move. For a home you own, a fixed aluminium-frame or roller net lasts longer and looks neater."
          },
          {
            question: "When should I install mosquito nets in Hyderabad?",
            answer: "Install them before the monsoon, ideally in May or June. Dengue and malaria cases in Hyderabad peak between July and October, and booking early avoids the rush when every family wants nets fitted at the same time. Small window nets start at ₹149 each."
          },
          {
            question: "Can you fit a mosquito net on a balcony door?",
            answer: "Yes. Most balcony doors fall in the up to 7×8 ft size, which costs ₹399 and takes about an hour. We usually suggest a pleated or sliding net there so you can walk in and out easily without tearing the mesh."
          }
        ],
        keywords: [
          "mosquito net installation near me",
          "mosquito net for windows hyderabad",
          "window mesh fitting",
          "velcro mosquito net fitting",
          "roller mosquito net installation",
          "mosquito net carpenter hyderabad"
        ]
      }
    },
    {
      id: "window-accessories-installation",
      name: "Window Hook, Latch & Handle Installation",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      optionsCount: 3,
      bullets: [
        "Replaces broken window stay hooks so shutters stop banging in the wind",
        "Fits new latches and handles that lock flush against the frame",
        "Works on wooden, aluminium and UPVC casement windows"
      ],
      imageUrl: "/images/carpentry/window-accessories-installation.webp",
      description: "Repair or replace window hooks, latches and handles so windows lock securely and stay open without banging.",
      categoryTitle: "Curtain & Window",
      categorySlug: "window-and-curtain-fitting",
      section: "Window repair & accessories",
      optionGroups: [
        {
          name: "Select accessory",
          selection: "multi",
          options: [
            { id: "window-hook", name: "Window hook", price: 99, duration: "10 mins", unit: "per item" },
            { id: "window-latch", name: "Window latch", price: 99, duration: "15 mins", unit: "per item" },
            { id: "window-handle", name: "Window handle", price: 99, duration: "10 mins", unit: "per item" }
          ]
        }
      ],
      seo: {
        metaTitle: "Window Latch & Handle Repair in Hyderabad | From ₹99",
        metaDescription: "Window hook, latch & handle installation in Hyderabad from ₹99 each. Loose or broken window fittings fixed at home. Book a carpenter visit today.",
        h1: "Window Hook, Latch & Handle Installation in Hyderabad",
        intro: "Window hook, latch and handle installation in Hyderabad costs ₹99 per item. A hook or handle takes about 10 minutes and a latch about 15 minutes, because the striker usually needs realigning. Loose window fittings are common in older wooden-window homes in Secunderabad, Himayatnagar and Ameerpet, where screw holes wear out after years of use. In newer high-rises, strong pre-monsoon winds in May and June slam unhooked casement shutters and crack the glass, so a working stay hook is a real safety item. Our carpenter removes the broken part, fills stripped screw holes with wooden dowels where needed, and fixes the new hook, latch or handle so it locks flush with the frame. We work on wooden, aluminium and UPVC windows and carry common sizes of screws. You can supply the fittings or ask the carpenter to bring matching ones, which are charged at actual cost. Each fitting is tested several times before we leave, and the work carries a 30-day guarantee.",
        inclusions: [
          "Removal of the old or broken fitting",
          "Filling stripped screw holes in wooden frames",
          "Fixing the new hook, latch or handle and aligning the striker",
          "Lock and stay test"
        ],
        exclusions: [
          "Cost of hooks, latches and handles",
          "Glass replacement or aluminium section repair"
        ],
        faqs: [
          {
            question: "How much does window latch or handle replacement cost?",
            answer: "Each window hook, latch or handle costs ₹99 for labour. A hook or handle takes about 10 minutes and a latch about 15 minutes. If you need several fittings across the home, they are all done in the same visit and charged ₹99 each."
          },
          {
            question: "Can you fix a latch that does not lock?",
            answer: "Yes. Usually the window has sagged slightly, so the latch misses its catch. We realign the striker or reposition the latch for ₹99. If the whole shutter has dropped, the hinge or misalignment repair service is the better fix for the root cause."
          },
          {
            question: "Do you bring the window fittings?",
            answer: "We can. Tell us the window type when booking and the carpenter brings matching hooks, latches or handles, charged at actual cost. You can also buy your own from a local hardware shop and we will fit them for the same ₹99 labour."
          }
        ],
        keywords: [
          "window latch repair near me",
          "window handle replacement hyderabad",
          "window hook fitting",
          "window stopper installation",
          "casement window latch repair"
        ]
      }
    },
    {
      id: "window-hinge-misalignment-repair",
      name: "Window Hinge & Misalignment Repair",
      price: "Starts at ₹149",
      fixedRate: "₹149",
      numericPrice: 149,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Repairs or replaces rusted and loose window hinges",
        "Re-hangs sagging shutters so they close and lock without force",
        "Eases wooden windows that jam after monsoon swelling"
      ],
      imageUrl: "/images/carpentry/window-hinge-misalignment-repair.webp",
      description: "Fix sagging, jammed or hard-to-close windows by repairing hinges and realigning shutters, including wooden windows swollen by monsoon damp.",
      categoryTitle: "Curtain & Window",
      categorySlug: "window-and-curtain-fitting",
      section: "Window repair & accessories",
      optionGroups: [
        {
          name: "Select repair",
          selection: "multi",
          options: [
            { id: "window-hinge-repair", name: "Window hinge repair / replace", price: 149, duration: "20 mins", unit: "per window" },
            { id: "window-misalignment", name: "Window misalignment fix", price: 199, duration: "20 mins", unit: "per window" }
          ]
        }
      ],
      seo: {
        metaTitle: "Window Hinge Repair in Hyderabad | From ₹149",
        metaDescription: "Window hinge repair in Hyderabad from ₹149. Sagging, jammed or swollen windows realigned so they close and lock smoothly. Book a carpenter today.",
        h1: "Window Hinge & Misalignment Repair in Hyderabad",
        intro: "Window hinge repair or replacement in Hyderabad costs ₹149 per window and takes about 20 minutes. If the shutter has dropped or twisted and rubs the frame, the misalignment fix costs ₹199 and also takes about 20 minutes. Wooden casement windows in older homes in Malakpet, Begumpet and Old City swell in the July to September monsoon, then stick or refuse to latch. In newer flats, cheap hinges rust within a few years in humid bathrooms and kitchens. Our carpenter first checks whether the problem is a worn hinge, loose screws in a soft frame or a swollen edge. Worn hinges are replaced with new ones of the same size, stripped screw holes are plugged with wood, and swollen edges are lightly planed so the shutter clears the frame. Once the window opens and closes freely, we check that the latch engages without pushing. Hinges are charged at cost if we supply them. Every repair carries a 30-day guarantee.",
        inclusions: [
          "Inspection of hinges, screws and shutter edges",
          "Hinge tightening or replacement",
          "Light planing of swollen wooden edges",
          "Close-and-lock test after repair"
        ],
        exclusions: [
          "Cost of new hinges",
          "Rebuilding rotted window frames or replacing glass",
          "Repainting or polishing planed edges"
        ],
        faqs: [
          {
            question: "How much does window hinge repair cost in Hyderabad?",
            answer: "Repairing or replacing a window hinge costs ₹149 per window and takes about 20 minutes. If the shutter has dropped and rubs the frame, the misalignment fix costs ₹199. New hinges, if needed, are charged at actual cost on top of labour."
          },
          {
            question: "Why does my wooden window jam during the monsoon?",
            answer: "Wood absorbs moisture in humid months and expands a few millimetres, so the shutter rubs the frame and will not close. We plane the tight edge lightly and realign the hinges. Sealing the planed edge afterwards helps reduce swelling next season."
          },
          {
            question: "Can you repair aluminium or UPVC window hinges?",
            answer: "Yes, for casement windows with standard hinges or friction stays, at ₹149 per window. Sliding aluminium windows with worn rollers or tracks need a different fix, so mention the window type when booking and the carpenter will confirm what is possible."
          }
        ],
        keywords: [
          "window hinge repair near me",
          "window not closing repair hyderabad",
          "wooden window jammed repair",
          "window alignment carpenter",
          "casement window repair hyderabad"
        ]
      }
    },
    {
      id: "window-ac-frame-installation",
      name: "Window AC Frame Installation & Window Closing",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      optionsCount: 2,
      bullets: [
        "Builds a sturdy wooden frame sized to your window AC unit",
        "Seals gaps around the frame so hot air and rain stay out",
        "Closes the opening neatly with a panel after the AC is removed"
      ],
      imageUrl: "/images/carpentry/window-ac-frame-installation.webp",
      description: "Wooden frame fitting for window ACs and neat closing of the window opening after an AC is removed or replaced with a split unit.",
      categoryTitle: "Curtain & Window",
      categorySlug: "window-and-curtain-fitting",
      section: "Window AC frame",
      optionGroups: [
        {
          name: "Select service",
          selection: "multi",
          options: [
            { id: "window-closing-after-ac", name: "Window closing after AC removal", price: 99, duration: "20 mins" },
            { id: "window-ac-frame", name: "Window AC frame installation", price: 349, duration: "1 hr" }
          ]
        }
      ],
      seo: {
        metaTitle: "Window AC Frame Installation in Hyderabad | From ₹99",
        metaDescription: "Window AC frame installation in Hyderabad at ₹349; window closing after AC removal from ₹99. Gap-free, rain-proof fitting. Book a carpenter today.",
        h1: "Window AC Frame Installation & Window Closing in Hyderabad",
        intro: "Window AC frame work in Hyderabad starts at ₹99 for closing a window opening after the AC is removed, which takes about 20 minutes. Building and fixing a wooden frame for a new window AC costs ₹349 and takes around an hour. Window ACs are still common in independent houses and older apartments in Dilsukhnagar, Kukatpally and Mehdipatnam, especially for April and May when afternoon temperatures cross 42°C. A frame that is slightly loose lets hot air, dust and monsoon rain in around the unit and makes the compressor rattle. Our carpenter measures the AC body, cuts a frame from seasoned wood or plywood, fixes it firmly into the window opening and seals the side gaps so the unit sits level with a slight outward slope for drainage. When you switch to a split AC, we close the old opening with a fitted panel so the window looks neat again. The AC itself is installed by your AC technician. Work carries a 30-day guarantee.",
        inclusions: [
          "Measuring the AC unit and window opening",
          "Cutting and fixing the wooden frame or closing panel",
          "Sealing side gaps against air and rain",
          "Level and slope check for water drainage"
        ],
        exclusions: [
          "Installing, uninstalling or servicing the AC unit",
          "Wood, plywood or panel material unless included in the quote",
          "Grill cutting, welding or civil work on the opening"
        ],
        faqs: [
          {
            question: "How much does a window AC frame cost to install?",
            answer: "Fitting a window AC frame costs ₹349 for labour and takes about an hour. The wood or plywood used for the frame is quoted separately based on the AC size. The AC unit itself is lifted and connected by your AC technician."
          },
          {
            question: "Can you close the window after I remove my window AC?",
            answer: "Yes. Closing the opening after AC removal costs ₹99 and takes about 20 minutes. We fit a panel cut to size so the gap is sealed against dust and rain. If you prefer glass instead, a glass fitter will be needed for that part."
          },
          {
            question: "Why is my window AC leaking water inside the room?",
            answer: "Usually the frame holds the AC tilted inwards, so condensed water runs back into the room. We refit the frame with a slight outward slope and seal the gaps. Book the ₹349 frame service, or start with a ₹149 inspection if unsure."
          }
        ],
        keywords: [
          "window ac frame installation near me",
          "window ac wooden frame hyderabad",
          "ac window closing panel",
          "window ac stand fitting",
          "carpenter for window ac frame"
        ]
      }
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does curtain rod installation cost in Hyderabad?",
      answer: "Curtain rod installation in Hyderabad starts at ₹199 for a single rod on up to two brackets. A single rod on three brackets or a double rod on two brackets is ₹229 and a double rod on three brackets is ₹229. Drilling, plugs and laser levelling are included."
    },
    {
      question: "What is the cost of mosquito net installation for windows?",
      answer: "Mosquito net fitting starts at ₹149 for windows up to 2×3 ft, ₹229 up to 5×6 ft and ₹399 up to 7×8 ft, such as a balcony door. Prices are labour per net; net and frame material are extra unless you already have them."
    },
    {
      question: "How much do blinds installation and measurement cost?",
      answer: "A blinds measurement visit costs ₹49. Manual roller, zebra, roman or vertical blinds are fitted at ₹199 each, and motorised blinds at ₹299 each. We fit blinds bought from any brand or shop."
    },
    {
      question: "Do you repair window latches, handles and hinges?",
      answer: "Yes. Window hooks, latches and handles are fitted at ₹99 each, hinge repair or replacement costs ₹149 per window, and a misaligned or jammed window is fixed for ₹199. Most repairs take 10 to 20 minutes."
    },
    {
      question: "Do you make wooden frames for window ACs?",
      answer: "Yes. A window AC frame costs ₹349 and takes about an hour, and closing the window after AC removal costs ₹99. The AC unit itself is installed by your AC technician."
    },
    {
      question: "How long does curtain and window work take?",
      answer: "Most single jobs take 10 to 30 minutes: a hook or handle about 10 minutes, a curtain rod about 20 minutes and a medium mosquito net about 30 minutes. A large net or a window AC frame takes about an hour. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
    }
  ]
};
