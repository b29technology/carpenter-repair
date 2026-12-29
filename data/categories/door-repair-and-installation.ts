import type { ServiceCategory } from "../catalogTypes";

// 1. WOODEN DOOR
export const doorRepairAndInstallation: ServiceCategory = {
  slug: "door-repair-and-installation",
  title: "Wooden Door Repair, Fitting & Lock Installation",
  shortTitle: "Wooden Door",
  metaTitle: "Door Repair in Hyderabad | Door Carpenter Near Me",
  metaDescription: "Door repair in Hyderabad from ₹99: lock & latch fixing, hinge replacement, swollen door planing and new door fitting. 30-day guarantee. Book a carpenter.",
  iconName: "DoorOpen",
  startingPrice: "₹99",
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
  sections: [
    "Combos",
    "Repairs",
    "Locks & latches",
    "Hinges & closers",
    "Installation",
    "Accessories"
  ],
  skus: [
    {
      id: "combo-wooden-door",
      name: "Combo for wooden door",
      price: "Starts at ₹999",
      fixedRate: "₹999",
      numericPrice: 999,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.88,
      reviewsCount: "3,840 reviews",
      isPackage: true,
      optionsCount: 24,
      bullets: [
        "Fit a new wooden or sliding wooden door, then add lock, hinge and accessory jobs in the same visit",
        "Add-ons for latches, handle locks, hinges, stoppers, peepholes, closers and mesh",
        "Suits teak, flush and laminated doors in Hyderabad flats and villas"
      ],
      imageUrl: "/images/carpentry/wooden-door-combo.webp",
      description: "One visit to hang a new wooden or sliding wooden door and finish every lock, hinge and accessory job on it, priced per add-on so you pay only for what you pick.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Combos",
      optionGroups: [
        {
          name: "Select new door installation",
          selection: "single",
          options: [
            {
              id: "wooden-door-installation",
              name: "Wooden door installation",
              price: 999,
              duration: "2 hrs 30 mins",
              unit: "per door"
            },
            {
              id: "sliding-wooden-door-installation",
              name: "Sliding wooden door installation",
              price: 999,
              duration: "3 hrs",
              unit: "per door"
            }
          ]
        },
        {
          name: "Add door lock repair / replace / install",
          isAddOn: true,
          options: [
            {
              id: "chain-latch-repair",
              name: "Chain latch repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "tower-bolt-repair",
              name: "Tower bolt repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "lockable-latch-repair",
              name: "Lockable latch repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "handle-lock-repair",
              name: "Handle lock repair",
              price: 199,
              duration: "15 mins"
            },
            {
              id: "round-knob-lock-repair",
              name: "Round knob lock repair",
              price: 249,
              duration: "20 mins"
            },
            {
              id: "chain-latch-replace",
              name: "Chain latch replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "tower-bolt-replace",
              name: "Tower bolt replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "lockable-latch-replace",
              name: "Lockable latch replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "handle-lock-replacement",
              name: "Handle lock replacement",
              price: 299,
              duration: "30 mins",
              note: "Swap an old handle lock into the existing cut-out"
            },
            {
              id: "round-knob-lock-replace",
              name: "Round knob lock replace / install",
              price: 499,
              duration: "30 mins"
            },
            {
              id: "handle-lock-installation",
              name: "Handle lock installation (new cut-out)",
              price: 699,
              duration: "1 hr",
              note: "Fresh mortise cut-out on a door with no lock"
            }
          ],
          selection: "multi"
        },
        {
          name: "Add door & hinge repair",
          isAddOn: true,
          options: [
            {
              id: "misalignment-fix",
              name: "Door misalignment fix",
              price: 199,
              duration: "20 mins"
            },
            {
              id: "door-swelling-fix",
              name: "Door not closing (swelling)",
              price: 299,
              duration: "40 mins"
            },
            {
              id: "hinge-repair",
              name: "Hinge repair",
              price: 199,
              duration: "20 mins",
              unit: "per hinge"
            },
            {
              id: "hinge-replacement",
              name: "Hinge replacement",
              price: 269,
              duration: "40 mins",
              unit: "per hinge"
            },
            {
              id: "sliding-door-repair",
              name: "Sliding wooden door repair",
              price: 299,
              duration: "35 mins"
            }
          ],
          selection: "multi"
        },
        {
          name: "Add door accessories & mesh",
          isAddOn: true,
          options: [
            {
              id: "bottom-stopper-repair",
              name: "Bottom stopper repair",
              price: 119,
              duration: "15 mins"
            },
            {
              id: "bottom-stopper-install",
              name: "Bottom stopper installation",
              price: 149,
              duration: "15 mins"
            },
            {
              id: "peephole-install",
              name: "Peephole (door viewer) installation",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "overhead-closer",
              name: "Overhead / wall-mounted door closer",
              price: 199,
              duration: "20 mins"
            },
            {
              id: "concealed-closer",
              name: "Concealed door closer",
              price: 299,
              duration: "40 mins"
            },
            {
              id: "mesh-replacement",
              name: "Mosquito mesh replacement",
              price: 349,
              duration: "1 hr 30 mins",
              unit: "per mesh"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Wooden Door Combo in Hyderabad | From ₹999",
        metaDescription: "Wooden door combo in Hyderabad from ₹999: new door fitting plus lock, hinge, stopper and mesh add-ons in one visit. 30-day guarantee. Book a carpenter.",
        h1: "Wooden Door Combo Service in Hyderabad",
        intro: "The wooden door combo is one carpenter visit that starts at ₹999 for hanging a new wooden or sliding wooden door, which takes about 2 hours 30 minutes, with add-ons for locks, hinges, closers and mesh priced separately. It suits new flats being handed over in Kokapet, Tellapur or Narsingi gated communities, where a flush door arrives without any hardware, and older homes in Kukatpally or Ameerpet where a tired teak door is being replaced. The carpenter checks the frame for plumb, sets the hinges, trims the shutter so it clears vitrified tiles, and then fits whatever you add: tower bolts, lockable latches, a handle lock from a brand such as Godrej or Europa, a bottom stopper, a peephole or a fresh mosquito mesh. Bundling the work means one inspection, one round of drilling and one clean-up instead of separate bookings. Add-ons start at ₹99 for a tower bolt or chain latch repair. Hardware is billed at actual cost, or you can hand over your own, and every job carries our 30-day service guarantee.",
        inclusions: [
          "Hanging a new wooden or sliding wooden door on the existing frame",
          "Hinge setting, plumb check and floor clearance adjustment",
          "Fitting or repairing every lock, latch, stopper, closer or mesh you add",
          "Testing all locks and latches before the carpenter leaves",
          "Clearing wood shavings and drilling dust"
        ],
        exclusions: [
          "Door shutter, locks, hinges and other hardware (billed at actual cost)",
          "New door frame (chaukhat) fixing, masonry or civil work",
          "Painting, polishing or laminating the door"
        ],
        faqs: [
          {
            question: "What does the wooden door combo cost in Hyderabad?",
            answer: "The combo starts at ₹999 for fitting one wooden or sliding wooden door. Add-ons are priced per job: a tower bolt, chain latch or lockable latch repair is ₹99 a handle lock repair ₹199 a hinge replacement ₹269 per hinge and a mosquito mesh replacement ₹349 per mesh. You see the total before work starts."
          },
          {
            question: "How long does the wooden door combo take?",
            answer: "Fitting a standard hinged wooden door takes about 2 hours 30 minutes and a sliding wooden door about 3 hours. Each add-on adds roughly 10 to 40 minutes, while a mesh replacement needs about 1 hour 30 minutes. The carpenter confirms the timing after seeing your door and frame."
          },
          {
            question: "Do I need to buy the door and locks myself?",
            answer: "Either works. Many customers buy a flush or teak door from a local timber depot and locks from a Godrej or Europa dealer, and we only charge labour. If you ask us to source hardware, it is billed at the shop price with the receipt, separate from the labour charge."
          },
          {
            question: "Can I add swollen door planing to the combo?",
            answer: "Yes. Pick 'Door not closing (swelling)' under door and hinge repair for ₹299. The carpenter planes the swollen edge, seals the bare wood so it takes in less monsoon moisture and re-sets the latch. If the door only needs hinge and strike plate adjustment, the misalignment fix at ₹199 is enough."
          }
        ],
        keywords: [
          "wooden door installation hyderabad",
          "door fitting carpenter near me",
          "new door fixing charges hyderabad",
          "sliding wooden door installation",
          "flush door installation near me",
          "door repair combo hyderabad"
        ]
      }
    },
    {
      id: "combo-door-locks",
      name: "Combo for door locks",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      isPackage: true,
      optionsCount: 14,
      bullets: [
        "Repair chain latches, tower bolts, lockable latches, handle locks and round knob locks",
        "Add lock replacements, a new handle lock cut-out or cupboard and drawer lock jobs",
        "One visit covers every door in the flat, from main door to bathroom"
      ],
      imageUrl: "/images/carpentry/combo-door-locks.webp",
      description: "Repair one or more door locks and latches in a single visit, and add replacements, new handle locks or cupboard lock work at fixed per-job prices.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Combos",
      optionGroups: [
        {
          name: "Select door lock repair",
          options: [
            {
              id: "chain-latch-repair",
              name: "Chain latch repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "tower-bolt-repair",
              name: "Tower bolt repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "lockable-latch-repair",
              name: "Lockable latch repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "handle-lock-repair",
              name: "Handle lock repair",
              price: 199,
              duration: "15 mins"
            },
            {
              id: "round-knob-lock-repair",
              name: "Round knob lock repair",
              price: 249,
              duration: "20 mins"
            }
          ],
          selection: "multi"
        },
        {
          name: "Add door lock replacement / installation",
          isAddOn: true,
          options: [
            {
              id: "chain-latch-replace",
              name: "Chain latch replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "tower-bolt-replace",
              name: "Tower bolt replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "lockable-latch-replace",
              name: "Lockable latch replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "handle-lock-replacement",
              name: "Handle lock replacement",
              price: 299,
              duration: "30 mins",
              note: "Swap an old handle lock into the existing cut-out"
            },
            {
              id: "round-knob-lock-replace",
              name: "Round knob lock replace / install",
              price: 499,
              duration: "30 mins"
            },
            {
              id: "handle-lock-installation",
              name: "Handle lock installation (new cut-out)",
              price: 699,
              duration: "1 hr",
              note: "Fresh mortise cut-out on a door with no lock"
            }
          ],
          selection: "multi"
        },
        {
          name: "Add cupboard & drawer locks",
          isAddOn: true,
          options: [
            {
              id: "cupboard-magnet-repair-install",
              name: "Cupboard magnet repair / install",
              price: 99,
              duration: "15 mins"
            },
            {
              id: "cupboard-latch-repair-install",
              name: "Cupboard latch repair / install",
              price: 99,
              duration: "15 mins"
            },
            {
              id: "cupboard-lock-installation",
              name: "Cupboard lock installation",
              price: 149,
              duration: "20 mins"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Door Lock Repair Combo in Hyderabad | From ₹99",
        metaDescription: "Door lock repair combo in Hyderabad from ₹99: latches, tower bolts, handle and knob locks, plus cupboard locks in one visit. 30-day guarantee. Book now.",
        h1: "Door Lock Repair Combo in Hyderabad",
        intro: "The door lock combo fixes every faulty lock and latch in your home in one visit, starting at ₹99 for a chain latch, tower bolt or lockable latch repair that takes about 10 minutes. Handle lock repair is ₹199 and round knob lock repair ₹249. If a lock is beyond repair, add a replacement from ₹129 a handle lock replacement at ₹299 or a brand-new handle lock with a fresh cut-out at ₹699. Cupboard magnets and latches can be added at ₹99 each and a cupboard lock at ₹149. This suits Hyderabad homes where several doors fail together: bathroom tower bolts loosen after years of humidity, bedroom handle locks wear out, and the main door latch starts slipping in apartments across Miyapur, Kondapur or Secunderabad. The carpenter cleans, lubricates and re-aligns each lock, re-seats loose strike plates and tests every key before leaving. Replacement locks from brands such as Godrej, Europa or Dorset are billed at actual cost, or you can supply your own.",
        inclusions: [
          "Diagnosis of each faulty lock or latch",
          "Cleaning, lubrication and strike plate re-alignment",
          "Replacing or installing the locks you select",
          "Key and latch testing on every door worked on"
        ],
        exclusions: [
          "Cost of new locks, latches and keys",
          "Door planing, hinge or frame repair (book separately or add from the door combo)",
          "Digital lock programming or app setup"
        ],
        faqs: [
          {
            question: "How much does the door lock combo cost?",
            answer: "It starts at ₹99 per chain latch, tower bolt or lockable latch repair. Handle lock repair costs ₹199 and round knob lock repair ₹249. Replacements start at ₹129 a handle lock replacement is ₹299 a round knob replacement ₹499 and a new handle lock installation ₹699. You pick each job, so the total is known upfront."
          },
          {
            question: "Can I combine door locks and cupboard locks in one booking?",
            answer: "Yes. Add cupboard magnet or latch repair at ₹99 each and cupboard lock installation at ₹149 to the same visit. The carpenter handles door and wardrobe locks together, which saves a second inspection and is handy when moving into a rented flat."
          },
          {
            question: "What is the difference between handle lock replacement and installation?",
            answer: "Replacement at ₹299 swaps an old handle lock into the existing cut-out and takes about 30 minutes. Installation at ₹699 means cutting a new mortise pocket in a door that had no lock, which takes about 1 hour and needs careful chiselling so the veneer does not chip."
          }
        ],
        keywords: [
          "door lock repair near me",
          "door lock repair hyderabad",
          "tower bolt repair near me",
          "latch repair carpenter",
          "handle lock repair charges",
          "door lock combo hyderabad"
        ]
      }
    },
    {
      id: "door-repair",
      name: "Door repair",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      rating: 4.85,
      reviewsCount: "4,215 reviews",
      optionsCount: 7,
      bullets: [
        "Tower bolt, latch, bottom stopper and handle lock repairs",
        "Hinge repair and misalignment fixing so the door closes with a light push",
        "Swollen door planing and sliding wooden door repair"
      ],
      imageUrl: "/images/carpentry/door-repair.webp",
      description: "Quick doorstep fixes for wooden doors that rattle, sag, scrape or refuse to latch, from a single tower bolt to monsoon swelling and sliding door problems.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Repairs",
      optionGroups: [
        {
          name: "Select repair",
          options: [
            {
              id: "tower-bolt-latch-repair",
              name: "Tower bolt / latch repair",
              price: 99,
              duration: "15 mins"
            },
            {
              id: "bottom-stopper-repair",
              name: "Bottom stopper repair",
              price: 119,
              duration: "15 mins"
            },
            {
              id: "handle-lock-repair",
              name: "Handle lock repair",
              price: 199,
              duration: "20 mins"
            },
            {
              id: "hinge-repair",
              name: "Hinge repair",
              price: 199,
              duration: "15 mins",
              unit: "per hinge"
            },
            {
              id: "misalignment-fix",
              name: "Door misalignment fix",
              price: 199,
              duration: "20 mins"
            },
            {
              id: "door-swelling-fix",
              name: "Door not closing (swelling)",
              price: 299,
              duration: "40 mins"
            },
            {
              id: "sliding-door-repair",
              name: "Sliding wooden door repair",
              price: 299,
              duration: "35 mins"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Door Repair in Hyderabad | Carpenter From ₹99",
        metaDescription: "Door repair in Hyderabad from ₹99: tower bolts, latches, hinges, misalignment, swelling and sliding doors fixed at home. 30-day guarantee. Book a carpenter.",
        h1: "Wooden Door Repair in Hyderabad",
        intro: "Wooden door repair covers the everyday faults that stop a door from closing properly, starting at ₹99 for a tower bolt or latch repair that takes about 15 minutes. A bottom stopper repair is ₹119 while a handle lock repair, a hinge repair or a misalignment fix is ₹199 each. Doors that will not close because the wood has swollen cost ₹299 to plane and seal, and a sliding wooden door that drags or jumps its track is also ₹299. Hyderabad's monsoon is the usual culprit: flush and teak doors in Kukatpally, Begumpet and Gachibowli flats absorb moisture, swell a few millimetres and start rubbing the frame or the tiles. Hinge screws also loosen in old frames, so the door drops and the latch misses the strike plate. Our carpenter finds the cause first, then re-anchors hinges, re-sets the strike plate, planes only what is needed and seals the bare edge. You choose each repair in advance, so the bill matches the list.",
        inclusions: [
          "Diagnosis of why the door sticks, sags or does not latch",
          "Hinge screw re-anchoring and strike plate re-alignment",
          "Planing and sealing swollen edges",
          "Cleaning and lubricating latches, bolts and sliding tracks"
        ],
        exclusions: [
          "Replacement hinges, locks, stoppers or rollers (billed at actual cost)",
          "Door frame replacement or masonry repair",
          "Painting or polishing the planed area beyond a clear sealing coat"
        ],
        faqs: [
          {
            question: "What is the cheapest door repair you offer?",
            answer: "A tower bolt or latch repair at ₹99 is the most basic job and takes about 15 minutes. A bottom stopper repair is ₹119. If you have several small faults on the same door, select each one so the carpenter brings the right tools and finishes everything in one visit."
          },
          {
            question: "My door has dropped and scrapes the floor. Which option should I choose?",
            answer: "Choose the door misalignment fix at ₹199 if the door sagged because hinge screws loosened. If the wood itself has swollen after the rains, pick 'Door not closing (swelling)' at ₹299 which includes planing and sealing. The carpenter will confirm the right fix after checking the door."
          },
          {
            question: "Do you repair sliding wooden doors?",
            answer: "Yes. Sliding wooden door repair costs ₹299 and takes about 35 minutes. The carpenter cleans the track, re-levels the door, adjusts or replaces worn rollers and checks the guide so it glides without jumping. Replacement rollers are billed separately at actual cost."
          }
        ],
        keywords: [
          "door repair near me",
          "door repair hyderabad",
          "carpenter for door repair near me",
          "door not closing properly repair",
          "wooden door repair charges",
          "door hinge and latch repair"
        ]
      }
    },
    {
      id: "swollen-door-planing",
      name: "Swollen Door Planing & Floor Scrape Fix",
      price: "Starts at ₹299",
      fixedRate: "₹299",
      numericPrice: 299,
      timeEstimate: "40 mins",
      warranty: "30 Days",
      rating: 4.89,
      reviewsCount: "2,650 reviews",
      optionsCount: 1,
      bullets: [
        "Planes 2–4 mm of swollen timber from the edge that rubs",
        "Seals the planed edge with a clear moisture-resistant coat",
        "Leaves a safe gap above vitrified or marble flooring"
      ],
      imageUrl: "/images/carpentry/swollen-door-planing.webp",
      description: "Precision planing for wooden bathroom, bedroom and main doors that swell and stick during Hyderabad monsoons, followed by edge sealing and latch re-setting.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Repairs",
      optionGroups: [
        {
          name: "Select repair",
          options: [
            {
              id: "door-swelling-fix",
              name: "Door not closing (swelling)",
              price: 299,
              duration: "40 mins",
              unit: "per door"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Swollen Door Planing in Hyderabad | From ₹299",
        metaDescription: "Swollen door planing in Hyderabad from ₹299. Sticking wooden doors planed, edges sealed and latches reset in about 40 minutes. 30-day guarantee. Book now.",
        h1: "Swollen Door Planing in Hyderabad",
        intro: "Swollen door planing fixes a wooden door that has expanded with moisture and now sticks in the frame or scrapes the floor, for ₹299 per door in about 40 minutes. It is one of the most common carpentry calls in Hyderabad between June and October, when monsoon humidity makes teak, flush and ply doors grow by a few millimetres. Bathroom doors in Manikonda, Kondapur and Miyapur flats are the worst affected because steam keeps the bottom edge damp all year. The carpenter marks exactly where the door binds, takes the door off its hinges if needed, and removes only enough wood to restore a clean gap. The fresh edge is then sealed with a clear coat so it absorbs less moisture next season, and the latch and strike plate are re-checked so the door shuts with a light push. Forcing a swollen door strains the hinges and cracks the frame, so planing early is cheaper than repairing the damage later.",
        inclusions: [
          "Marking the binding points on the door and frame",
          "Removing and re-hanging the door when required",
          "Planing the swollen edge to restore clearance",
          "Clear sealing coat on the planed edge",
          "Latch and strike plate re-check"
        ],
        exclusions: [
          "Full repainting or polishing of the door",
          "Replacing a rotten door bottom or frame",
          "Hinge or lock hardware if replacement is needed"
        ],
        faqs: [
          {
            question: "How much does it cost to plane a swollen door in Hyderabad?",
            answer: "Planing a swollen wooden door costs ₹299 per door and takes about 40 minutes, including sealing the planed edge and re-setting the latch. If you book the visit and the door only needs a hinge adjustment, the carpenter will tell you before doing any planing."
          },
          {
            question: "Will the door swell again after planing?",
            answer: "Some seasonal movement is normal, but sealing the freshly planed edge greatly reduces how much moisture the wood absorbs. Keeping the bathroom ventilated and wiping water off the door bottom also helps. If the door sticks again within 30 days, we return and fix it at no labour cost."
          },
          {
            question: "Should I wait for the monsoon to end before planing?",
            answer: "Not always. If the door cannot close or lock, plane it now, because forcing it damages hinges and the frame. The carpenter removes only what is needed for a clean gap, so the door will not look loose once the weather dries out."
          }
        ],
        keywords: [
          "door swelling repair hyderabad",
          "door planing near me",
          "door stuck in monsoon fix",
          "wooden door scraping floor repair",
          "bathroom door swelling repair"
        ]
      }
    },
    {
      id: "sliding-door-wheel-track",
      name: "Sliding Door Wheel & Track Servicing",
      price: "Starts at ₹299",
      fixedRate: "₹299",
      numericPrice: 299,
      timeEstimate: "35 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "1,780 reviews",
      optionsCount: 1,
      bullets: [
        "Replaces worn or broken rollers with ball-bearing wheels",
        "Cleans and re-aligns the top guide and bottom track",
        "Re-levels the door so it glides without jumping off"
      ],
      imageUrl: "/images/carpentry/sliding-door-track.webp",
      description: "Repair for sliding wooden doors that drag, rattle or jump the track: roller replacement, track cleaning and door levelling in Hyderabad homes.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Repairs",
      optionGroups: [
        {
          name: "Select repair",
          options: [
            {
              id: "sliding-door-repair",
              name: "Sliding wooden door repair",
              price: 299,
              duration: "35 mins",
              unit: "per door"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Sliding Door Repair in Hyderabad | From ₹299",
        metaDescription: "Sliding wooden door repair in Hyderabad from ₹299: rollers replaced, track cleaned and door re-levelled in about 35 minutes. 30-day guarantee. Book now.",
        h1: "Sliding Wooden Door Repair in Hyderabad",
        intro: "Sliding wooden door repair restores a door that drags, rattles or jumps off its track, for ₹299 per door in about 35 minutes. Sliding doors are popular in compact Hyderabad flats in Gachibowli, Madhapur and Kokapet because they save swing space between bedrooms, kitchens and utility areas, but the small rollers underneath carry the full weight of the shutter. Over time the wheels flatten, dust and grit from construction sites nearby fill the track, and the top guide loosens, so the door starts to scrape or derail. The carpenter lifts the shutter off, inspects the rollers and guides, cleans and straightens the track, fits new ball-bearing rollers if the old ones are worn, and adjusts the height so the gap is even from end to end. The door is then tested along its full travel. Rollers and guides from makers such as Hettich or Ebco are billed at actual cost, or you can supply your own. Every repair carries a 30-day guarantee.",
        inclusions: [
          "Removing and re-hanging the sliding shutter",
          "Track cleaning, straightening and alignment",
          "Roller and guide inspection and fitting",
          "Height and gap adjustment with full-travel testing"
        ],
        exclusions: [
          "Replacement rollers, tracks or guides (billed at actual cost)",
          "Glass or aluminium sliding windows and balcony doors",
          "Wardrobe sliding doors (book sliding wardrobe door repair instead)"
        ],
        faqs: [
          {
            question: "What does sliding wooden door repair cost?",
            answer: "It costs ₹299 per door and usually takes about 35 minutes. That covers removing the shutter, cleaning and aligning the track, fitting rollers and re-levelling the door. New rollers or a replacement track are charged separately at the shop price."
          },
          {
            question: "Why does my sliding door keep coming off the track?",
            answer: "Usually the bottom rollers are worn or the top guide has loosened, so the shutter lifts and slips sideways. A bent or dirty track has the same effect. Replacing the rollers and tightening the guide normally solves it for good."
          },
          {
            question: "Do you repair sliding wardrobe doors under this service?",
            answer: "No. This page is for sliding room doors between bedrooms, kitchens and utility areas. Sliding wardrobe shutters use lighter tracks, different rollers and top guides, so book the sliding wardrobe door and track repair in the cupboard and drawer section instead, and the carpenter will bring the right parts."
          }
        ],
        keywords: [
          "sliding door repair hyderabad",
          "sliding door roller replacement",
          "sliding wooden door repair near me",
          "sliding door track repair",
          "sliding door stuck fix"
        ]
      }
    },
    {
      id: "door-locks-latches-repair",
      name: "Door locks & latches repair",
      price: "Starts at ₹99",
      fixedRate: "₹99",
      numericPrice: 99,
      timeEstimate: "10 mins",
      warranty: "30 Days",
      rating: 4.86,
      reviewsCount: "2,890 reviews",
      optionsCount: 5,
      bullets: [
        "Repairs chain latches, tower bolts and lockable latches",
        "Fixes jammed handle locks and stiff round knob locks",
        "Cleans, lubricates and re-aligns the strike plate"
      ],
      imageUrl: "/images/carpentry/door-locks-latches.webp",
      description: "Repair of jammed, loose or misaligned door locks and latches on wooden doors, including tower bolts, chain latches, handle locks and round knob locks.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Locks & latches",
      optionGroups: [
        {
          name: "Select lock or latch",
          options: [
            {
              id: "chain-latch-repair",
              name: "Chain latch repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "tower-bolt-repair",
              name: "Tower bolt repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "lockable-latch-repair",
              name: "Lockable latch repair",
              price: 99,
              duration: "10 mins"
            },
            {
              id: "handle-lock-repair",
              name: "Handle lock repair",
              price: 199,
              duration: "15 mins"
            },
            {
              id: "round-knob-lock-repair",
              name: "Round knob lock repair",
              price: 249,
              duration: "20 mins"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Door Lock Repair in Hyderabad | From ₹99",
        metaDescription: "Door lock and latch repair in Hyderabad from ₹99: tower bolts, chain latches, handle and knob locks fixed in 10–20 minutes. 30-day guarantee. Book now.",
        h1: "Door Lock & Latch Repair in Hyderabad",
        intro: "Door lock and latch repair gets a sticking, loose or jammed lock working again without replacing it, starting at ₹99 for a chain latch, tower bolt or lockable latch and taking about 10 minutes. A handle lock repair costs ₹199 and a round knob lock repair ₹249. Most lock faults in Hyderabad homes are not broken parts at all: dust from ongoing construction gums up the mechanism, the door drops slightly so the bolt misses the strike plate, or screws work loose in a soft frame. Our carpenter opens the lock, cleans and lubricates it, tightens or re-plugs loose screws, and shifts the strike plate so the bolt slides in cleanly. This works for common brands such as Godrej, Europa and Dorset on bedroom, bathroom and main doors in apartments across Kondapur, Ameerpet and Secunderabad. If a lock is beyond saving, the carpenter tells you before doing anything, and you can switch to the replacement service instead.",
        inclusions: [
          "Opening, cleaning and lubricating the lock or latch",
          "Tightening and re-plugging loose screws",
          "Strike plate re-alignment",
          "Key and handle testing"
        ],
        exclusions: [
          "Replacement locks, latches or keys",
          "Duplicate key cutting",
          "Smart or digital lock electronics"
        ],
        faqs: [
          {
            question: "How much does door lock repair cost in Hyderabad?",
            answer: "Repairing a chain latch, tower bolt or lockable latch costs ₹99 each and takes about 10 minutes. A handle lock repair is ₹199 and a round knob lock repair ₹249. If the carpenter finds the lock cannot be saved, a replacement is quoted before any extra work."
          },
          {
            question: "My key turns but the door does not open. Can this be repaired?",
            answer: "Usually yes. This often happens when the latch tongue is stuck or the door has dropped so the bolt binds on the strike plate. The carpenter frees the mechanism, lubricates it and re-aligns the plate, which is covered under handle lock repair at ₹199."
          },
          {
            question: "Should I repair or replace an old tower bolt?",
            answer: "Repair it at ₹99 if the bolt is intact but only stiff or misaligned. If it is bent, rusted through or the screws have stripped the wood, replacement is the better choice and is available under the lock replacement service, where the carpenter fits a new bolt properly."
          }
        ],
        keywords: [
          "door lock repair near me",
          "door lock repair hyderabad",
          "tower bolt repair",
          "door latch repair near me",
          "handle lock repair",
          "door lock jammed repair"
        ]
      }
    },
    {
      id: "door-lock-replace-install",
      name: "Door lock replace & install",
      price: "Starts at ₹129",
      fixedRate: "₹129",
      numericPrice: 129,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      rating: 4.87,
      reviewsCount: "3,120 reviews",
      optionsCount: 6,
      bullets: [
        "Replace or install chain latches, tower bolts and lockable latches",
        "Handle lock replacement or a new handle lock with a fresh cut-out",
        "Round knob lock replacement with clean, chip-free chiselling"
      ],
      imageUrl: "/images/carpentry/door-lock-replace.webp",
      description: "Replacement and new installation of door locks and latches on wooden doors, from tower bolts and chain latches to mortise handle locks and round knob locks.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Locks & latches",
      optionGroups: [
        {
          name: "Select installation",
          options: [
            {
              id: "chain-latch-replace",
              name: "Chain latch replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "tower-bolt-replace",
              name: "Tower bolt replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "lockable-latch-replace",
              name: "Lockable latch replace / install",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "handle-lock-replacement",
              name: "Handle lock replacement",
              price: 299,
              duration: "30 mins",
              note: "Swap an old handle lock into the existing cut-out"
            },
            {
              id: "round-knob-lock-replace",
              name: "Round knob lock replace / install",
              price: 499,
              duration: "30 mins"
            },
            {
              id: "handle-lock-installation",
              name: "Handle lock installation (new cut-out)",
              price: 699,
              duration: "1 hr",
              note: "Fresh mortise cut-out on a door with no lock"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Door Lock Replacement in Hyderabad | From ₹129",
        metaDescription: "Door lock replacement in Hyderabad from ₹129: latches, tower bolts, handle locks and knob locks fitted with clean cut-outs. 30-day guarantee. Book now.",
        h1: "Door Lock Replacement & Installation in Hyderabad",
        intro: "Door lock replacement fits a new lock or latch on your wooden door, starting at ₹129 for a chain latch, tower bolt or lockable latch and taking about 15 minutes. Replacing a handle lock in its existing cut-out costs ₹299 a round knob lock ₹499 and installing a handle lock on a door that never had one, which needs a fresh mortise pocket, costs ₹699. People in Hyderabad usually book this after moving into a resale or rented flat and wanting new locks for security, or when an old Godrej or Europa lock finally wears out. The carpenter marks the position, chisels or routes the cavity to the exact size so the lock sits flush, fits the strike plate, and tests the key, handle and bolt several times. Care is taken on laminated and veneered flush doors common in new gated communities, where a careless cut leaves visible chips. Locks are billed at actual cost if we bring them, or you can buy your preferred brand and pay only for labour.",
        inclusions: [
          "Removing the old lock or latch",
          "Marking, chiselling or routing the lock cavity",
          "Fitting the lock, handle and strike plate",
          "Key, handle and bolt testing"
        ],
        exclusions: [
          "Cost of the new lock, latch or keys",
          "Smart lock app setup or electrical wiring",
          "Door frame or shutter repair"
        ],
        faqs: [
          {
            question: "What is the door lock replacement cost in Hyderabad?",
            answer: "Labour is ₹129 for a chain latch, tower bolt or lockable latch, ₹299 for a handle lock replacement, ₹499 for a round knob lock and ₹699 for a new handle lock installation that needs a fresh cut-out. The lock itself is extra unless you supply it."
          },
          {
            question: "Why does a new handle lock installation cost more than a replacement?",
            answer: "A replacement reuses the existing cut-out, so it takes about 30 minutes. A new installation means cutting a mortise pocket and keyhole from scratch, which takes about 1 hour and must be done carefully so the door does not split or the veneer does not chip."
          },
          {
            question: "Can you install a smart lock on my wooden main door?",
            answer: "Yes. Book the handle lock installation at ₹699 and mention the lock model. The carpenter cuts the pocket to the maker's template and fits the body and strike plate; battery insertion and app pairing are done by you or the lock brand's support."
          }
        ],
        keywords: [
          "door lock replacement hyderabad",
          "door lock installation near me",
          "main door lock fitting",
          "tower bolt fitting hyderabad",
          "handle lock replacement",
          "carpenter to change door lock"
        ]
      }
    },
    {
      id: "door-hinges-repair-replacement",
      name: "Door hinges repair & replacement",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.84,
      reviewsCount: "2,380 reviews",
      optionsCount: 2,
      bullets: [
        "Repairs loose or squeaking door hinges",
        "Replaces worn, rusted or broken hinges one at a time",
        "Re-plugs stripped screw holes so the door stops sagging"
      ],
      imageUrl: "/images/carpentry/door-hinges.webp",
      description: "Repair or replacement of wooden door hinges, priced per hinge, to stop sagging, squeaking and doors that drag on the floor.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Hinges & closers",
      optionGroups: [
        {
          name: "Select hinge job",
          options: [
            {
              id: "hinge-repair",
              name: "Hinge repair",
              price: 199,
              duration: "20 mins",
              unit: "per hinge"
            },
            {
              id: "hinge-replacement",
              name: "Hinge replacement",
              price: 269,
              duration: "40 mins",
              unit: "per hinge"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Door Hinge Repair in Hyderabad | From ₹199",
        metaDescription: "Door hinge repair in Hyderabad from ₹199 per hinge; hinge replacement ₹269. Stops sagging, squeaking and floor scraping. 30-day guarantee. Book a carpenter.",
        h1: "Door Hinge Repair & Replacement in Hyderabad",
        intro: "Door hinge repair fixes a loose, squeaking or sagging hinge for ₹199 per hinge in about 20 minutes, and hinge replacement costs ₹269 per hinge in about 40 minutes. Hinges take the full weight of a door every time it opens, and heavy teak main doors in older Hyderabad houses in Himayatnagar or Somajiguda, or solid flush doors in newer flats, slowly pull the screws out of the frame. The door then drops at the handle side, rubs the floor and stops latching. The carpenter checks each hinge, re-plugs stripped screw holes with hardwood, tightens or replaces worn pins, and uses longer screws where the frame allows so the hinge grips properly again. Rusted or cracked hinges are replaced with new stainless steel or brass ones in the same size, so no fresh chiselling is needed in most cases. Hinges from brands such as Godrej, Hettich or local stainless steel makers are billed at actual cost.",
        inclusions: [
          "Inspection of every hinge on the door",
          "Re-plugging stripped screw holes",
          "Tightening, lubricating or replacing hinges",
          "Door re-hang and latch check"
        ],
        exclusions: [
          "Cost of new hinges and screws",
          "Door frame replacement or masonry work",
          "Planing a swollen door (book swollen door planing)"
        ],
        faqs: [
          {
            question: "How much does door hinge replacement cost?",
            answer: "Hinge replacement costs ₹269 per hinge and takes about 40 minutes each. Repairing a hinge that only needs tightening, re-plugging or lubrication costs ₹199 per hinge. Most doors have three hinges, and the carpenter tells you how many actually need work."
          },
          {
            question: "Why is my door sagging and touching the floor?",
            answer: "The top hinge screws have usually loosened or stripped the wood, so the door tilts at the handle side. Re-plugging the holes and tightening the hinge, priced at ₹199 per hinge, normally lifts the door back into place without planing."
          },
          {
            question: "Should I replace all hinges at once?",
            answer: "Not necessarily. If only one hinge is rusted or bent, replacing that one is enough. On heavy main doors where all hinges are worn, replacing them together keeps the load even and prevents the new hinge from wearing out quickly."
          }
        ],
        keywords: [
          "door hinge repair near me",
          "door hinge replacement hyderabad",
          "door sagging repair",
          "squeaky door hinge fix",
          "carpenter for door hinges"
        ]
      }
    },
    {
      id: "hydraulic-door-closer",
      name: "Hydraulic Door Closer Installation & Calibration",
      price: "Starts at ₹199",
      fixedRate: "₹199",
      numericPrice: 199,
      timeEstimate: "20 mins",
      warranty: "30 Days",
      rating: 4.85,
      reviewsCount: "1,490 reviews",
      optionsCount: 2,
      bullets: [
        "Fits overhead or wall-mounted hydraulic door closers",
        "Installs concealed closers hidden in the door and frame",
        "Sets closing and latching speed so the door shuts without slamming"
      ],
      imageUrl: "/images/carpentry/hydraulic-door-closer.webp",
      description: "Installation and speed adjustment of overhead and concealed hydraulic door closers so main, balcony and office doors close gently on their own.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Hinges & closers",
      optionGroups: [
        {
          name: "Select closer type",
          selection: "single",
          options: [
            {
              id: "overhead-closer",
              name: "Overhead / wall-mounted door closer",
              price: 199,
              duration: "20 mins"
            },
            {
              id: "concealed-closer",
              name: "Concealed door closer",
              price: 299,
              duration: "40 mins"
            }
          ]
        }
      ],
      seo: {
        metaTitle: "Door Closer Installation in Hyderabad | From ₹199",
        metaDescription: "Door closer installation in Hyderabad from ₹199: overhead and concealed hydraulic closers fitted and speed-adjusted. 30-day guarantee. Book a carpenter.",
        h1: "Door Closer Installation in Hyderabad",
        intro: "Door closer installation fits a hydraulic closer that shuts your door gently and automatically, for ₹199 for an overhead or wall-mounted closer in about 20 minutes, or ₹299 for a concealed closer in about 40 minutes. Closers are common on main doors of Hyderabad apartments facing windy corridors, on balcony doors in high-rises in Financial District and Kokapet where gusts slam doors hard, and on shop and office doors. The carpenter mounts the body and arm at the correct height for your door's weight, then sets the closing and latching speeds so the door neither slams nor stops short of the latch. A concealed closer is fitted inside the top of the door and frame, so nothing is visible, which needs more precise routing. Brands such as Godrej, Dorma and Ozone are commonly used; the closer is billed at actual cost or you can supply your own. If an existing closer leaks oil or will not hold speed, it usually needs replacing rather than adjusting.",
        inclusions: [
          "Marking and fixing the closer body and arm",
          "Routing the door and frame for concealed closers",
          "Closing and latching speed adjustment",
          "Testing with the door's lock and latch"
        ],
        exclusions: [
          "Cost of the door closer",
          "Floor spring or glass door closers",
          "Frame strengthening or masonry work"
        ],
        faqs: [
          {
            question: "What is the cost of door closer installation in Hyderabad?",
            answer: "An overhead or wall-mounted hydraulic closer costs ₹199 to install and takes about 20 minutes. A concealed closer costs ₹299 and takes about 40 minutes because the door and frame must be routed. The closer is charged separately unless you provide it."
          },
          {
            question: "Overhead or concealed closer: which should I choose?",
            answer: "An overhead closer is cheaper, easier to adjust and suits most main and office doors. A concealed closer keeps the door looking clean with nothing on show, which many people prefer on premium veneered doors, but it needs a door thick enough to house it."
          },
          {
            question: "My door closer slams the door. Can it be adjusted?",
            answer: "Often yes. Most closers have separate valves for closing and latching speed, and the carpenter can set them during the visit. If the closer leaks oil or will not hold its setting, it needs replacing, which is priced the same as a new installation."
          }
        ],
        keywords: [
          "door closer installation near me",
          "door closer fitting hyderabad",
          "hydraulic door closer installation",
          "concealed door closer fitting",
          "door closer repair hyderabad"
        ]
      }
    },
    {
      id: "new-door-installation",
      name: "New door installation",
      price: "Starts at ₹999",
      fixedRate: "₹999",
      numericPrice: 999,
      timeEstimate: "2 hrs 30 mins",
      warranty: "30 Days",
      rating: 4.82,
      reviewsCount: "1,640 reviews",
      optionsCount: 2,
      bullets: [
        "Hangs new hinged or sliding wooden doors on existing frames",
        "Plumb check, hinge setting and floor clearance adjustment",
        "Suits teak, flush, laminated and membrane doors"
      ],
      imageUrl: "/images/carpentry/new-door-install.webp",
      description: "Installation of new wooden and sliding wooden doors on existing frames, with hinge mortising, levelling and floor clearance set for Hyderabad flooring.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Installation",
      optionGroups: [
        {
          name: "Select installation",
          options: [
            {
              id: "wooden-door-installation",
              name: "Wooden door installation",
              price: 999,
              duration: "2 hrs 30 mins",
              unit: "per door"
            },
            {
              id: "sliding-wooden-door-installation",
              name: "Sliding wooden door installation",
              price: 999,
              duration: "3 hrs",
              unit: "per door"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "New Door Installation in Hyderabad | From ₹999",
        metaDescription: "New wooden door installation in Hyderabad from ₹999: hinged and sliding doors hung, levelled and trimmed to your floor. 30-day guarantee. Book a carpenter.",
        h1: "New Wooden Door Installation in Hyderabad",
        intro: "New door installation hangs a wooden door on your existing frame for ₹999 per door, taking about 2 hours 30 minutes for a hinged door and about 3 hours for a sliding wooden door. It is booked most often during flat handovers in gated communities in Kollur, Tellapur and Bachupally, during interior renovations, and when an old termite-damaged door in a Secunderabad or Malakpet house has to be swapped out. The carpenter measures the frame, trims the new shutter to size, cuts hinge mortises, hangs the door and checks it with a level so it neither swings open nor closes by itself. The bottom is set to clear your vitrified tiles, marble or wooden flooring. For sliding doors, the track and rollers are fixed and the shutter is aligned for smooth travel. Teak, flush, membrane and laminated doors are all handled. Locks, tower bolts and stoppers can be fitted in the same visit through the wooden door combo or the lock replacement service.",
        inclusions: [
          "Measuring and trimming the door to the frame",
          "Hinge mortising and door hanging",
          "Level and plumb adjustment",
          "Track and roller fitting for sliding doors",
          "Floor clearance setting and clean-up"
        ],
        exclusions: [
          "Cost of the door, hinges and sliding hardware",
          "New frame (chaukhat) installation or masonry work",
          "Locks and latches (add from the lock services)",
          "Painting, polishing or laminating"
        ],
        faqs: [
          {
            question: "What is the labour cost for door fitting in Hyderabad?",
            answer: "Hanging a new wooden door costs ₹999 per door and takes about 2 hours 30 minutes. A sliding wooden door is also ₹999 but takes about 3 hours because the track and rollers are fitted too. Door and hardware costs are separate."
          },
          {
            question: "Can you install a door if the frame is already fixed?",
            answer: "Yes, this service is for doors going onto an existing wooden or WPC frame. If you need a new frame set into masonry, that involves civil work and is not included, but the carpenter can advise on it during the visit."
          },
          {
            question: "Will you fit the lock while installing the door?",
            answer: "Locks are booked separately so you only pay for what you need. Add a tower bolt, latch or handle lock from the lock services, or book the wooden door combo, which bundles door fitting with lock, hinge and accessory add-ons in one visit."
          }
        ],
        keywords: [
          "door installation hyderabad",
          "door fitting carpenter near me",
          "new door fixing near me",
          "door fitting labour charges",
          "sliding door installation hyderabad",
          "carpenter to hang doors near me"
        ]
      }
    },
    {
      id: "door-accessories-mesh-installation",
      name: "Door accessories & mesh installation",
      price: "Starts at ₹129",
      fixedRate: "₹129",
      numericPrice: 129,
      timeEstimate: "15 mins",
      warranty: "30 Days",
      rating: 4.83,
      reviewsCount: "1,940 reviews",
      optionsCount: 8,
      bullets: [
        "Installs chain latches, tower bolts, lockable latches and peepholes",
        "Fits bottom stoppers and overhead or concealed door closers",
        "Replaces torn mosquito mesh on door frames"
      ],
      imageUrl: "/images/carpentry/door-mesh-accessories.webp",
      description: "Fitting door accessories such as chain latches, tower bolts, peepholes, bottom stoppers and closers, plus mosquito mesh replacement on wooden door frames.",
      categoryTitle: "Wooden Door",
      categorySlug: "door-repair-and-installation",
      section: "Accessories",
      optionGroups: [
        {
          name: "Select installation",
          options: [
            {
              id: "chain-latch-install",
              name: "Chain latch installation",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "lockable-latch-install",
              name: "Lockable latch installation",
              price: 129,
              duration: "20 mins"
            },
            {
              id: "tower-bolt-install",
              name: "Tower bolt installation",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "bottom-stopper-install",
              name: "Bottom stopper installation",
              price: 149,
              duration: "15 mins"
            },
            {
              id: "peephole-install",
              name: "Peephole (door viewer) installation",
              price: 129,
              duration: "15 mins"
            },
            {
              id: "overhead-closer",
              name: "Overhead / wall-mounted door closer",
              price: 199,
              duration: "20 mins"
            },
            {
              id: "concealed-closer",
              name: "Concealed door closer",
              price: 299,
              duration: "40 mins"
            },
            {
              id: "mesh-replacement",
              name: "Mosquito mesh replacement",
              price: 349,
              duration: "1 hr 30 mins",
              unit: "per mesh"
            }
          ],
          selection: "multi"
        }
      ],
      seo: {
        metaTitle: "Door Accessories & Mesh Fitting Hyderabad | ₹129",
        metaDescription: "Door accessories fitting in Hyderabad from ₹129: latches, tower bolts, peepholes, stoppers, closers and mosquito mesh replacement. 30-day guarantee. Book now.",
        h1: "Door Accessories & Mosquito Mesh Installation in Hyderabad",
        intro: "Door accessories installation fits the small hardware that makes a door safe and practical, starting at ₹129 for a chain latch, tower bolt, lockable latch or peephole in about 15 minutes. A bottom stopper costs ₹149 an overhead or wall-mounted closer ₹199 a concealed closer ₹299 and replacing a torn mosquito mesh ₹349 per mesh in about 1 hour 30 minutes. Mesh doors matter in Hyderabad, where mosquitoes peak after the monsoon in areas near lakes such as Kukatpally, Miyapur and Hussain Sagar; a torn mesh panel lets them straight in. Families in new flats also add chain latches and peepholes to main doors for safety, and stoppers to stop doors hitting walls. The carpenter marks each fitting at the right height, drills cleanly without splitting the wood, and tests every latch and bolt. For mesh, the old net is removed, the frame beading is refitted and new mesh is stretched tight. Hardware and mesh are billed at actual cost or you can supply them.",
        inclusions: [
          "Marking and drilling for each accessory",
          "Fitting latches, bolts, peepholes, stoppers and closers",
          "Removing old mesh and fitting new mesh with beading",
          "Testing every installed fitting"
        ],
        exclusions: [
          "Cost of accessories, mesh and beading",
          "New mesh door frame fabrication",
          "Aluminium or UPVC window mesh"
        ],
        faqs: [
          {
            question: "How much does mosquito mesh replacement cost on a door?",
            answer: "Mesh replacement costs ₹349 per mesh panel and takes about 1 hour 30 minutes. It covers removing the old net, refitting the beading and stretching new mesh tight. The mesh material is billed at actual cost, or you can buy fibreglass or steel mesh yourself."
          },
          {
            question: "What does it cost to install a peephole or chain latch?",
            answer: "A peephole costs ₹129 to install, as does a chain latch or tower bolt, and each takes about 15 minutes. A lockable latch is also ₹129 and takes about 20 minutes. These are popular safety upgrades for main doors in rented and newly bought flats."
          },
          {
            question: "Do I need a bottom stopper on my door?",
            answer: "A bottom stopper holds the door open and stops it banging into the wall or a wardrobe, which protects paint and handles. Installation costs ₹149 and takes about 15 minutes; the carpenter places it where it does not trip anyone."
          }
        ],
        keywords: [
          "door mesh replacement hyderabad",
          "mosquito mesh door repair near me",
          "peephole installation near me",
          "door stopper fitting",
          "chain latch installation",
          "door accessories fitting hyderabad"
        ]
      }
    }
  ],
  get subServices() {
    return this.skus;
  },
  faqs: [
    {
      question: "How much does door repair cost in Hyderabad?",
      answer: "Door repair in Hyderabad starts at ₹99 for a tower bolt or latch repair, ₹199 for a handle lock, hinge or misalignment fix and ₹299 for swollen door planing or sliding door repair. New wooden door fitting starts at ₹999. The ₹149 visiting charge applies to jobs under ₹500 and is adjusted in the bill for jobs of ₹500 or more."
    },
    {
      question: "What is the door lock replacement cost in Hyderabad?",
      answer: "Replacing a tower bolt, chain latch or lockable latch costs ₹129 a handle lock replacement ₹299 a round knob lock ₹499 and a fresh handle lock installation with a new cut-out ₹699. Repairing an existing lock starts at ₹99. The lock itself is billed at actual cost, or you can supply your own."
    },
    {
      question: "How long does a door repair take?",
      answer: "Most door jobs take 10 to 40 minutes. Latch and tower bolt work takes about 10 to 15 minutes, a hinge repair about 20 minutes, swollen door planing about 40 minutes and a mesh replacement about 1 hour 30 minutes. Hanging a new wooden door takes around 2 hours 30 minutes."
    },
    {
      question: "Why does my wooden door stick and scrape the floor in Hyderabad?",
      answer: "Timber and ply absorb moisture during Hyderabad's monsoon and swell by a few millimetres, so the door rubs the frame or tiles. Our carpenter planes the sticking edge, seals the bare wood and re-sets the latch so the door closes freely again."
    },
    {
      question: "Can you fit biometric digital smart locks on wooden doors?",
      answer: "Yes. Our carpenters cut clean mortise pockets for leading smart lock brands such as Yale, Godrej and Philips without chipping the veneer. Book the handle lock installation option and mention the lock model so the carpenter brings the right cutters."
    },
    {
      question: "Will drilling door hinges crack the wall plaster or tiles?",
      answer: "No. We use variable-speed drills and the right wall plugs for your frame and masonry, so screws grip firmly without cracking nearby plaster or tile borders."
    },
    {
      question: "What is your warranty on door repairs in Hyderabad?",
      answer: "All door repairs carry our 30-day service guarantee. If the door sticks again or the lock alignment drifts within 30 days, we revisit and fix it at no extra labour cost."
    }
  ]
};
