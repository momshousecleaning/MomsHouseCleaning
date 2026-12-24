// Real Local Job Image Imports
import kitchenBeforeImg from '../images/heavy-grease-grime-dirty-kitchen-before-san-antonio.webp';
import kitchenAfterImg from '../images/showroom-clean-kitchen-transformation-after-san-antonio.webp';
import ovenDegreaseImg from '../images/commercial-deep-cleaned-oven-interior-degreasing-san-antonio.webp';
import sinkBasinImg from '../images/polished-stainless-kitchen-sink-basin-san-antonio.webp';
import fridgeStoveImg from '../images/san-antonio-kitchen-appliance-refrigerator-stovetop-cleaning.webp';
import diningTableImg from '../images/san-antonio-kitchen-dining-table-deep-cleaning.webp';

import moveOutBeforeImg from '../images/dirty-living-room-parlour-party-cleanup-san-antonio.webp';
import moveOutAfterImg from '../images/move-out-empty-room-make-ready-san-antonio.webp';
import emptyKitchenImg from '../images/move-in-make-ready-empty-kitchen-detail-stone-oak.webp';
import hardwoodStaircaseImg from '../images/vacuumed-hardwood-staircase-cleaning-san-antonio.webp';
import restoredDiningImg from '../images/clean-restored-dining-table-after-party-san-antonio.webp';

import recurringBeforeImg from '../images/messy-event-room-cleanup-stone-oak-san-antonio.webp';
import recurringAfterImg from '../images/immaculate-living-sitting-room-cleaning-bexar-county.webp';
import masterBedroomImg from '../images/pristine-master-bedroom-housekeeping-san-antonio.webp';

import bathBeforeImg from '../images/san-antonio-toilet-water-closet-before-after-sanitization.webp';
import bathAfterImg from '../images/sparkling-sanitized-residential-restroom-san-antonio.webp';
import showerDescalingImg from '../images/shower-tub-hard-water-descaling-before-after-san-antonio.webp';
import mirrorWashbasinImg from '../images/streak-free-bathroom-mirror-and-washbasin-polish-san-antonio.webp';
import guestRestroomImg from '../images/deep-cleaned-guest-restroom-stone-oak.webp';
import masterRestroomImg from '../images/master-bathroom-restroom-sanitized-san-antonio.webp';

export interface ScopeCategory {
  categoryTitle: string;
  categoryIconName: string;
  items: string[];
}

export interface ServiceReview {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  serviceTag: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  description: string;
  image: string;
  tag: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceLandingInfo {
  id: string;
  slug: string;
  serviceTitle: string;
  seoTitle: string;
  shortTitle: string;
  tagline: string;
  quickAnswer: string;
  metaDescription: string;
  badgeText: string;
  heroHighlight: string;
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  showBeforeAfterSlider?: boolean;
  estimatedStartingPrice: string;
  scopeCategories: ScopeCategory[];
  gallery: GalleryPhoto[];
  processSteps: ProcessStep[];
  faqs: ServiceFaq[];
  seoHeading: string;
  seoParagraphs: string[];
  localKeywords: string[];
  serviceAreas: string[];
  reviews: ServiceReview[];
}

export const SERVICE_LANDING_DATA: Record<string, ServiceLandingInfo> = {
  'deep-kitchen': {
    id: 'deep-kitchen',
    slug: 'deep-kitchen-cleaning-san-antonio',
    serviceTitle: 'Deep Kitchen Cleaning & Degreasing in San Antonio',
    seoTitle: 'Deep Kitchen Cleaning San Antonio',
    shortTitle: 'Deep Kitchen',
    tagline: 'Eliminate years of baked-on grease, carbonized stovetop grime, and tough Texas hard water scale with our crew.',
    quickAnswer: "Mom's House Cleaning does deep kitchen cleaning in San Antonio, including the oven, range hood, refrigerator and countertops. We are family owned since 1999, bonded and insured. We charge by the hour and estimates are free. Call or text (210) 380-8066.",
    metaDescription: 'Deep kitchen cleaning in San Antonio: degreasing, oven interior, range hood, refrigerator sanitizing and granite countertops. Call (210) 380-8066.',
    badgeText: 'Most Requested Kitchen Service in Stone Oak & San Antonio',
    heroHighlight: 'Commercial-Grade Degreasing & Food-Safe Polish',
    beforeImage: kitchenBeforeImg,
    afterImage: kitchenAfterImg,
    beforeLabel: 'Before: Heavy Baked-On Grease',
    afterLabel: 'After: Showroom-Grade Shine',
    showBeforeAfterSlider: true,
    estimatedStartingPrice: '$149',
    scopeCategories: [
      {
        categoryTitle: 'Stovetop, Range & Oven Deep Care',
        categoryIconName: 'Flame',
        items: [
          'Full soak and degreasing of cooktop burner grates, igniters & gas caps',
          'Heavy-duty non-toxic interior oven scrub, heating element detail & rack polish',
          'Stainless steel range hood exterior, baffle filter degrease & splash shield wipe',
          'High-temperature steam sanitization of tile backsplash & grout lines'
        ]
      },
      {
        categoryTitle: 'Refrigerators & Appliance Exteriors',
        categoryIconName: 'Sparkles',
        items: [
          'Interior fridge shelf wash, crisper drawer sanitization & door gasket scrub',
          'Dishwasher door exterior, stainless trim & perimeter rubber seal steam cleaning',
          'Microwave interior ceiling, turntable and exterior handle degreasing',
          'Small appliance exterior detailing (toaster, blender, espresso machine)'
        ]
      },
      {
        categoryTitle: 'Cabinets, Countertops & Sink Descaling',
        categoryIconName: 'Sparkles',
        items: [
          'Interior & exterior cabinet face wipe-down with wood-safe conditioner',
          'Granite, quartz, or marble food-safe sanitization without surface etching',
          'Under-mount stainless steel or porcelain sink lime descaling & rim scrub',
          'Disposal deodorization with citrus steam treatment & faucet chrome buffing'
        ]
      },
      {
        categoryTitle: 'Floors, Trim & High-Touch Detailing',
        categoryIconName: 'CheckCircle2',
        items: [
          'Hand-scrubbed kitchen baseboards, under-toe kicks & pantry shelving',
          'Tile grout scrubbing & dual-action floor neutralizer mop',
          'Light switch plates, outlet covers & cabinet hardware disinfected',
          'Trash receptacle deep wash, liner replacement & deodorization'
        ]
      }
    ],
    gallery: [
      {
        id: 'k-gal-1',
        title: 'Commercial Oven Interior Degreasing',
        description: 'Complete removal of baked-on carbon and grease deposits using eco-safe heating formulas.',
        image: ovenDegreaseImg,
        tag: 'Oven Detailing'
      },
      {
        id: 'k-gal-2',
        title: 'Sink Basin & Chrome Polish',
        description: 'Dissolving tough Bexar County hard water calcium scale to restore reflective luster.',
        image: sinkBasinImg,
        tag: 'Sink Descaling'
      },
      {
        id: 'k-gal-3',
        title: 'Refrigerator & Cooktop Detailing',
        description: 'Streak-free stainless steel polish and deep sanitization of high-touch appliance surfaces.',
        image: fridgeStoveImg,
        tag: 'Appliance Care'
      },
      {
        id: 'k-gal-4',
        title: 'Food Prep Area Sanitization',
        description: 'Food-safe surface disinfection preserving natural wood and stone finishes.',
        image: diningTableImg,
        tag: 'Surface Care'
      }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Pre-Inspection & Surface Assessment',
        description: 'We evaluate stone types (granite, quartz, marble), burner configurations, and appliance surfaces to select food-safe, non-etching degreasers.'
      },
      {
        stepNumber: 2,
        title: 'Active Pre-Treatment Soak',
        description: 'Enzyme and citrus-based degreasing agents are applied to oven racks, stovetop grates, range hood filters, and hard water buildup to loosen hardened residue.'
      },
      {
        stepNumber: 3,
        title: 'High-Heat Steam & Mechanical Scrubbing',
        description: 'We utilize pressurized 220°F steam to sanitize tile backsplash grout, oven interiors, and hard-to-reach crevices without toxic fumes.'
      },
      {
        stepNumber: 4,
        title: 'Hard Water Descaling & Chrome Polish',
        description: 'Bexar County calcium and lime stains around the sink, faucet, and disposal rim are dissolved and polished to a streak-free mirror shine.'
      },
      {
        stepNumber: 5,
        title: 'White-Glove 25-Point Walkthrough',
        description: 'Our team lead completes a comprehensive inspection ensuring every cabinet face, appliance seal, and baseboard meets Mom’s House Cleaning standard.'
      }
    ],
    faqs: [
      {
        question: 'How do you charge for cleaning?',
        answer: 'We charge by the hour and can work with any budget. Estimates are free.'
      },
      {
        question: 'What if I am not satisfied?',
        answer: 'We offer a 100% satisfaction guarantee, honored within 24 hours. Tell us what was missed and we will clean it again.'
      },
      {
        question: 'Do you clean inside the oven and refrigerator during a deep kitchen clean?',
        answer: 'Yes! Our deep kitchen cleaning includes full interior oven scrubbing, heating element detailing, and refrigerator shelf washing and door gasket sanitization.'
      },
      {
        question: 'Are your cleaning products safe for granite and natural stone countertops?',
        answer: 'Absolutely. We use strictly pH-neutral, food-safe, non-abrasive cleaners specifically formulated for quartz, granite, and marble so your surfaces are sanitized without etching or stripping protective sealers.'
      },
      {
        question: 'How long does a deep kitchen cleaning typically take?',
        answer: 'Most standard residential kitchens take between 2 to 3.5 hours depending on kitchen square footage, oven carbonization level, and cooktop configuration. Our coordinated 2-person team works efficiently.'
      },
      {
        question: 'What do I need to prepare before your cleaning crew arrives?',
        answer: 'Simply clear personal items and loose food from countertops and empty the kitchen sink. If you would like your refrigerator interior cleaned, discarding expired items ahead of time helps us detail shelves faster.'
      }
    ],
    seoHeading: 'Deep Kitchen Cleaning in San Antonio and Bexar County',
    seoParagraphs: [
      'At Mom’s House Cleaning, we understand that the kitchen is the heart of every San Antonio home. From historic homes in Alamo Heights to modern estates in Stone Oak and the Dominion, culinary spaces endure heavy oil splatter, hard water mineral scale, and daily wear.',
      'Our team brings eco-friendly, food-safe cleaning agents specifically formulated to eliminate Texas hard water scale without etching fine natural stones like granite or quartz. Whether preparing your home in Bexar County for hosting, or needing a deep post-holiday reset, our speed-to-lead team responds within 60 seconds during business hours.',
      'We proudly service all neighborhoods across San Antonio including Stone Oak, Helotes, Castle Hills, Alamo Heights, Medical Center, Hollywood Park, and surrounding Bexar County communities with a 100% satisfaction guarantee. Tell us within 24 hours and we will re-clean anything missed.'
    ],
    localKeywords: [
      'San Antonio Kitchen Cleaning',
      'Stone Oak Deep Cleaning',
      'Bexar County Degreasing',
      'Alamo Heights Maid Service',
      'San Antonio Hard Water Stain Removal',
      'Dominion House Cleaning',
      'Helotes Eco-Friendly Cleaning'
    ],
    serviceAreas: [
      'Stone Oak & Sonterra (78258)',
      'Alamo Heights & Olmos Park (78209)',
      'The Dominion & Fair Oaks (78257)',
      'Boerne & Leon Springs (78006)',
      'Medical Center & Castle Hills (78229)',
      'Helotes & Northwest San Antonio (78023)'
    ],
    reviews: [
      {
        id: 'k1',
        name: "Luis Frias",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "Very good service and attention to detail. Very happy and will use their services again in the future.",
        serviceTag: 'Customer review'
      },
      {
        id: 'k2',
        name: "Florence Harrington",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "Very detail oriented",
        serviceTag: 'Customer review'
      },
      {
        id: 'k3',
        name: "Donald Anders",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "Great team! Always available when I call last minute or not. I have had no issues.",
        serviceTag: 'Customer review'
      }
    ]
  },
  'move-out': {
    id: 'move-out',
    slug: 'move-out-cleaning-stone-oak',
    serviceTitle: 'Move-Out & Make-Ready Clean in Stone Oak & San Antonio',
    seoTitle: 'Move-Out Cleaning Stone Oak',
    shortTitle: 'Move-Out Clean',
    tagline: 'Get your rental ready to hand back, or your property ready to sell, with our detailed make-ready cleaning.',
    quickAnswer: "Mom's House Cleaning does move-out cleaning in Stone Oak and San Antonio before you hand back the keys. We are family owned since 1999, bonded and insured. We charge by the hour and estimates are free. Call or text (210) 380-8066.",
    metaDescription: 'Move-Out and Make-Ready Cleaning in Stone Oak & San Antonio. Full interior cabinet, baseboard, appliance, and window frame detailing for renters and realtors.',
    badgeText: 'Landlord & Property Manager Approved Standard',
    heroHighlight: '24-Hour Re-Clean Policy',
    beforeImage: moveOutBeforeImg,
    afterImage: moveOutAfterImg,
    beforeLabel: 'Before: Vacated & Dusty',
    afterLabel: 'After: Inspection-Ready',
    showBeforeAfterSlider: false,
    estimatedStartingPrice: '$219',
    scopeCategories: [
      {
        categoryTitle: 'Cabinets, Drawers & Built-In Shelving',
        categoryIconName: 'FolderCheck',
        items: [
          'Vacuum & wet-wipe interior of all kitchen & bath cabinets and drawers',
          'Deep clean of all drawer tracks, cabinet fronts & overhead hardware',
          'Closet rod dusting, shelf wash & built-in organizer sanitization',
          'Pantry shelf wash, corner cobweb removal & floor sweep'
        ]
      },
      {
        categoryTitle: 'Full Interior & Exterior Appliance Detailing',
        categoryIconName: 'Sparkles',
        items: [
          'Oven interior scrub, broiler pan, racks & glass door degreasing',
          'Refrigerator interior defrost wipe-down, door gaskets & crisper drawers',
          'Microwave interior, turntable & exterior housing sanitation',
          'Dishwasher interior door rim & washer/dryer exterior wipe-down'
        ]
      },
      {
        categoryTitle: 'Architectural Detailing & Baseboards',
        categoryIconName: 'Home',
        items: [
          'Hand-scrubbed baseboards throughout the entire home or apartment',
          'Ceiling fan blades, light fixtures & switch plate sanitization',
          'Window sill, track, latch & blind deep dust extraction',
          'Interior doors, door jams, trim & hardware disinfected'
        ]
      },
      {
        categoryTitle: 'Floors, Grout & Final Walkthrough Standard',
        categoryIconName: 'CheckCircle2',
        items: [
          'Edging vacuum along all carpet perimeters and closet tracks',
          'Tile grout scrubbing & hard floor pH-neutralizing wash',
          'Garage threshold sweep, front patio & entryway cobweb removal',
          'Final move-out inspection checklist completed for your leasing office'
        ]
      }
    ],
    gallery: [
      {
        id: 'm-gal-1',
        title: 'Empty Make-Ready Kitchen',
        description: 'Cabinets, granite counters, and appliance fronts detailed for new tenant move-in.',
        image: emptyKitchenImg,
        tag: 'Kitchen Make-Ready'
      },
      {
        id: 'm-gal-2',
        title: 'Vacuumed Hardwood Staircase',
        description: 'Precision vacuuming and hand-wiped wood risers, banisters, and balusters.',
        image: hardwoodStaircaseImg,
        tag: 'Staircase Detailing'
      },
      {
        id: 'm-gal-3',
        title: 'Spotless Empty Living Spaces',
        description: 'Baseboards, window sills, and polished flooring prepped for leasing inspection.',
        image: moveOutAfterImg,
        tag: 'Living Space'
      },
      {
        id: 'm-gal-4',
        title: 'Dining & Entertaining Restoration',
        description: 'Sanitized floors and streak-free surfaces ready for property handover.',
        image: restoredDiningImg,
        tag: 'Dining Area'
      }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Empty Property Walkthrough',
        description: 'We audit the vacant home against standard Bexar County landlord and Texas Apartment Association (TAA) move-out inspection checklists.'
      },
      {
        stepNumber: 2,
        title: 'High-to-Low Dust & Cobweb Extraction',
        description: 'We work top-down: ceiling fans, crown molding, HVAC return vents, window tracks, and door frames are thoroughly wiped.'
      },
      {
        stepNumber: 3,
        title: 'Appliance & Cabinet Interior Detailing',
        description: 'Every cabinet, drawer, closet shelf, oven, and refrigerator interior is degreased and sanitized so zero crumbs or residue remain.'
      },
      {
        stepNumber: 4,
        title: 'Baseboard Hand-Scrubbing & Floor Restoration',
        description: 'Baseboards in every room are hand-scrubbed to remove scuffs, followed by edge vacuuming and tile/wood floor damp mopping.'
      },
      {
        stepNumber: 5,
        title: '24-Hour Re-Clean Policy',
        description: 'We promptly re-clean anything missed with 24-hour notice.'
      }
    ],
    faqs: [
      {
        question: 'How do you charge for cleaning?',
        answer: 'We charge by the hour and can work with any budget. Estimates are free.'
      },
      {
        question: 'What if something is missed on my move-out cleaning?',
        answer: 'We promptly re-clean anything missed with 24-hour notice. Deposit decisions are made by your landlord or property manager.'
      },
      {
        question: 'Does the home need to be completely empty before the cleaning?',
        answer: 'Yes, for the most effective make-ready clean, personal belongings and furniture should be removed so our crew can detail every closet, drawer, baseboard, and corner without obstruction.'
      },
      {
        question: 'Are utilities (water and electricity) required to be turned on?',
        answer: 'Yes, our team requires active electricity for HEPA vacuuming and lighting, as well as running hot water for steam cleaning and surface washing.'
      },
      {
        question: 'Can you work directly with my property manager or realtor for key pickup?',
        answer: 'Yes, we frequently coordinate with Stone Oak and San Antonio realtors and leasing offices using lockboxes or front desk access.'
      }
    ],
    seoHeading: 'Stone Oak & San Antonio Move-Out Make-Ready Specialists',
    seoParagraphs: [
      'Transitioning out of a home or apartment in Stone Oak, Sonterra, or greater San Antonio should be exciting—not exhausting. Property managers and landlords across Bexar County enforce strict move-out checklists before releasing security deposits.',
      'Mom’s House Cleaning has specialized in Stone Oak move-out cleans since 1999. Our staff is fully background-checked, insured, and trained on commercial landlord standards. We clean inside every drawer, behind appliances, and down every baseboard.',
      'If your landlord flags any cleaning item on your move-out inspection, our speed-to-lead team returns within 24 hours to re-clean the flagged area free of charge.'
    ],
    localKeywords: [
      'Stone Oak Move Out Cleaning',
      'San Antonio Make Ready Cleaning',
      'Bexar County Move-Out Clean',
      'Sonterra House Cleaning',
      'San Antonio Lease End Maid Service',
      'Shavano Park Move In Clean'
    ],
    serviceAreas: [
      'Stone Oak & Sonterra (78258)',
      'The Vineyard & Rogers Ranch (78258)',
      'Shavano Park & Castle Hills (78231)',
      'Alamo Heights & Lincoln Heights (78209)',
      'Boerne & Fair Oaks Ranch (78006)',
      'San Antonio Metro & Surrounding Bexar County'
    ],
    reviews: [
      {
        id: 'm1',
        name: "John Dotson",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "Mom\u2019s House Cleaning is an awesome company to work with! Second time using this service and it was affordable and convenient. Monica did a fantastic job cleaning up my daughter\u2019s empty apartment. It looked brand new again! Thank you for the great service!",
        serviceTag: 'Customer review'
      },
      {
        id: 'm2',
        name: "Amaree Marie",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "I would recommend to any body, very professional , great price and they work in a timely manner. Will definitely be using them again .",
        serviceTag: 'Customer review'
      }
    ]
  },
  'whole-home': {
    id: 'whole-home',
    slug: 'recurring-maid-service-bexar-county',
    serviceTitle: 'Recurring Whole Home Maid Service in Bexar County',
    seoTitle: 'Recurring Maid Service Bexar County',
    shortTitle: 'Recurring Maid',
    tagline: 'Maintain a healthy sanctuary with weekly, bi-weekly, or monthly visits by the same dedicated, friendly crew.',
    quickAnswer: "Mom's House Cleaning does recurring house cleaning in San Antonio and Bexar County: weekly, every two weeks or monthly. We are family owned since 1999, bonded and insured. We charge by the hour and estimates are free. Call or text (210) 380-8066.",
    metaDescription: 'Top-Rated Recurring Maid Service in Bexar County, San Antonio, Stone Oak & Alamo Heights. Weekly, bi-weekly, and monthly eco-friendly housekeeping.',
    badgeText: 'Save Up To 20% On Recurring Maintenance Schedules',
    heroHighlight: 'Same Dedicated Cleaning Crew Every Visit',
    beforeImage: recurringBeforeImg,
    afterImage: recurringAfterImg,
    beforeLabel: 'Before: Daily Clutter & Dust',
    afterLabel: 'After: Restorative Order & Freshness',
    showBeforeAfterSlider: false,
    estimatedStartingPrice: '$119/visit',
    scopeCategories: [
      {
        categoryTitle: 'Living Areas & Bedrooms',
        categoryIconName: 'Bed',
        items: [
          'Pillows fluffed, bed linen styling & fresh sheet replacement upon request',
          'Dusting of all furniture surfaces, picture frames, lamps & entertainment consoles',
          'Vacuuming under cushions, upholstery touch-up & area rug fiber grooming',
          'High and low cobweb removal along ceiling crowns and base moldings'
        ]
      },
      {
        categoryTitle: 'Bathrooms Disinfection',
        categoryIconName: 'ShowerHead',
        items: [
          'Showers, tubs & glass enclosures scrubbed streak-free and descaled',
          'Toilet bowl, tank, hinges & surrounding wall areas disinfected',
          'Vanity countertops, sinks, chrome faucets & mirrors polished',
          'Tile floor damp mop & bath mat shaking'
        ]
      },
      {
        categoryTitle: 'Kitchen & Dining Refresh',
        categoryIconName: 'Utensils',
        items: [
          'Countertop wipe-down, sanitization & item reorganization',
          'Exterior appliance polish (refrigerator, oven, range hood, microwave)',
          'Sink scrub, lime scale rinse & faucet chrome buff',
          'Dining table wipe-down & chair leg dusting'
        ]
      },
      {
        categoryTitle: 'Sanitation & Finishing Touches',
        categoryIconName: 'ShieldCheck',
        items: [
          'Emptying all household trash bins and replacing fresh liners',
          'Disinfecting high-touch door handles, stair railings & light switches',
          'Hardwood, laminate, and tile floor vacuum and damp microfiber mopping',
          'Mom’s House Cleaning signature room aroma refresh'
        ]
      }
    ],
    gallery: [
      {
        id: 'r-gal-1',
        title: 'Master Bedroom Housekeeping',
        description: 'Crisp bed styling, dust-free nightstands, and freshly vacuumed carpets.',
        image: masterBedroomImg,
        tag: 'Master Suite'
      },
      {
        id: 'r-gal-2',
        title: 'Pristine Living Room Staging',
        description: 'Detailed upholstery grooming, dusted surfaces, and radiant natural light.',
        image: recurringAfterImg,
        tag: 'Living Space'
      },
      {
        id: 'r-gal-3',
        title: 'Hardwood Staircase & Banister Detailing',
        description: 'Precision vacuuming and dust-free hardwood risers and banisters.',
        image: hardwoodStaircaseImg,
        tag: 'Staircase'
      },
      {
        id: 'r-gal-4',
        title: 'Polished Dining Room',
        description: 'Sanitized surfaces and spotless floors for family gatherings.',
        image: restoredDiningImg,
        tag: 'Dining Room'
      }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Consistent Crew Assignment',
        description: 'You are matched with the same dedicated, background-checked team members who learn your home’s exact layout and preferences.'
      },
      {
        stepNumber: 2,
        title: 'Rotational Deep-Detail System',
        description: 'Every visit covers complete maintenance cleaning, plus we rotate deep detailing on high-priority areas like kitchen grease or bathroom lime scale.'
      },
      {
        stepNumber: 3,
        title: 'Eco-Friendly, Pet-Safe Formulas',
        description: 'We use non-toxic, allergen-reducing, pet-safe supplies and HEPA filtration vacuums to preserve your indoor air quality.'
      },
      {
        stepNumber: 4,
        title: 'High-Touch Disinfection Protocol',
        description: 'Door knobs, cabinet handles, light switches, and remote controls are disinfected to keep your household healthy year-round.'
      },
      {
        stepNumber: 5,
        title: 'Flexible Scheduling via Text',
        description: 'Pause, reschedule, or adjust your service frequency anytime with our 60-second speed-to-lead coordinator via SMS or phone.'
      }
    ],
    faqs: [
      {
        question: 'How do you charge for cleaning?',
        answer: 'We charge by the hour and can work with any budget. Estimates are free.'
      },
      {
        question: 'What if I am not satisfied?',
        answer: 'We offer a 100% satisfaction guarantee, honored within 24 hours. Tell us what was missed and we will clean it again.'
      },
      {
        question: 'Will I have the same cleaning team every visit?',
        answer: 'Yes! We believe consistency is key to a superior cleaning experience. We assign the same dedicated cleaning crew to your home for every scheduled visit.'
      },
      {
        question: 'What if I need to skip or reschedule a cleaning day?',
        answer: 'Zero stress and no cancellation fees with 24 hours notice. You can reschedule, pause for vacations, or change frequency anytime by simply sending a text to (210) 380-8066.'
      },
      {
        question: 'Are your cleaning products safe for dogs and cats?',
        answer: '100% yes. We strictly utilize eco-friendly, non-toxic, pet-safe cleaning agents that contain zero harsh bleach or ammonia fumes.'
      },
      {
        question: 'Do you require a long-term contract?',
        answer: 'Never. All our recurring services are pay-as-you-go with zero lock-in contracts. You stay with us because you love our quality, not because of paperwork.'
      }
    ],
    seoHeading: 'Bexar County’s Preferred Recurring Home Care Team',
    seoParagraphs: [
      'Finding a consistent house cleaning service in Bexar County can feel challenging. Many companies rotate untrained contractors through your private home. At Mom’s House Cleaning, we do things differently.',
      'We assign a dedicated team to your home, so you see familiar, friendly faces every visit. Our eco-friendly cleaning supplies are tough on dirt yet safe for pets and children across San Antonio, Stone Oak, and Alamo Heights.',
      'Flexible scheduling with zero lock-in contracts: pause, reschedule, or adjust your recurring service frequency anytime via text or phone with our 24/7 client portal.'
    ],
    localKeywords: [
      'Bexar County Maid Service',
      'San Antonio Recurring Cleaning',
      'Stone Oak Housekeeping',
      'Alamo Heights Weekly Maid',
      'San Antonio Eco-Friendly Home Cleaning',
      'Helotes Bi-Weekly Cleaning'
    ],
    serviceAreas: [
      'Bexar County & Greater San Antonio',
      'Stone Oak & Sonterra (78258)',
      'Alamo Heights & Terrell Hills (78209)',
      'The Dominion & Crownridge (78257)',
      'Helotes & Northwest Corridor (78023)',
      'Bulverde & North San Antonio (78163)'
    ],
    reviews: [
      {
        id: 'w1',
        name: "Ron Noble",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "We have been using Mom's for several years now, and have had no problems. The person who cleans our house is hardworking and takes their time. She lets us know when we need to buy a house cleaning product when it is getting low. Our house looks great after each cleaning. We have the house cleaned every other week.",
        serviceTag: 'Customer review'
      },
      {
        id: 'w2',
        name: "Denise Ivone",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "Our current Cleaner Monica is great! She really cleans and takes time where it is needed.",
        serviceTag: 'Customer review'
      },
      {
        id: 'w3',
        name: "John Evans",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "I've used Mom's Housecleaning for years with good results. Julia and Wendy came out this week and just did an outstanding job in a couple of hours. Keep up the excellent work!",
        serviceTag: 'Customer review'
      }
    ]
  },
  'bathroom-sanitization': {
    id: 'bathroom-sanitization',
    slug: 'bathroom-disinfection-san-antonio',
    serviceTitle: 'Bathroom Disinfection & Steam Descaling in San Antonio',
    seoTitle: 'Bathroom Disinfection San Antonio',
    shortTitle: 'Bathroom Steam',
    tagline: 'Deep steam descaling of Texas hard water mineral crusts, stubborn soap scum, and germ-killing sanitization for spa-like bathrooms.',
    quickAnswer: "Mom's House Cleaning cleans bathrooms in San Antonio, including soap scum, hard water and grout. We are family owned since 1999, bonded and insured. We charge by the hour and estimates are free. Call or text (210) 380-8066.",
    metaDescription: 'Bathroom disinfection and steam descaling in San Antonio and Bexar County: soap scum, hard water, mold prevention and tile grout restoration.',
    badgeText: 'San Antonio Hard Water Scale Specialists',
    heroHighlight: '220°F Pressurized Steam & Mineral Descaling',
    beforeImage: bathBeforeImg,
    afterImage: bathAfterImg,
    beforeLabel: 'Before: Soap Scum & Mineral Scale',
    afterLabel: 'After: Crystal Clear & Sanitized',
    showBeforeAfterSlider: false,
    estimatedStartingPrice: '$99',
    scopeCategories: [
      {
        categoryTitle: 'Shower, Tub & Glass Enclosure',
        categoryIconName: 'ShowerHead',
        items: [
          'Bexar County hard water calcium & lime deposit descaling on glass shower doors',
          'Heavy soap scum buildup elimination from porcelain, fiberglass & natural stone',
          'Tile grout scrubbing & mold/mildew preventative barrier treatment',
          'Chrome fixture, shower head & handheld wand descaling'
        ]
      },
      {
        categoryTitle: 'Toilet & Hygiene Disinfection',
        categoryIconName: 'ShieldCheck',
        items: [
          'Interior bowl hard water mineral ring removal with non-scratch eco agents',
          'Exterior porcelain tank, seat hinges, base & behind-toilet floor steam sanitation',
          'Flush handle, bidet attachments & toilet roll holder disinfected',
          'Sanitizing wipe-down of bathroom surfaces'
        ]
      },
      {
        categoryTitle: 'Vanity, Basins & Streak-Free Mirrors',
        categoryIconName: 'Sparkles',
        items: [
          'Porcelain, composite or stone sink basin scrub & drain ring lime extraction',
          'Mirror streak-free glass polish with anti-fogging finish',
          'Countertop organizers wiped & surface disinfected without scratching',
          'Cabinet face spot cleaning & polished metal hardware sanitization'
        ]
      },
      {
        categoryTitle: 'Floors, Ventilation & Trim Detailing',
        categoryIconName: 'CheckCircle2',
        items: [
          'Exhaust vent fan cover vacuuming and moisture dust extraction',
          'Hand-scrubbed baseboards & moisture-resistant sanitizing wipe',
          'Tile floor high-temperature steam damp mop & corner grout detail',
          'Trash receptacle empty, sanitized wash & liner replacement'
        ]
      }
    ],
    gallery: [
      {
        id: 'b-gal-1',
        title: 'Shower Hard Water Descaling',
        description: 'Restoring frosted, cloudy glass shower enclosures to crystal clarity.',
        image: showerDescalingImg,
        tag: 'Shower Glass'
      },
      {
        id: 'b-gal-2',
        title: 'Streak-Free Mirror & Washbasin',
        description: 'Spotless mirrors, chrome faucets, and sanitized vanity countertops.',
        image: mirrorWashbasinImg,
        tag: 'Vanity Detail'
      },
      {
        id: 'b-gal-3',
        title: 'Guest Restroom Deep Sanitization',
        description: 'Complete porcelain descaling and sanitization in Stone Oak.',
        image: guestRestroomImg,
        tag: 'Guest Restroom'
      },
      {
        id: 'b-gal-4',
        title: 'Master Bathroom Restroom Polish',
        description: 'Disinfected porcelain fixtures and high-temperature floor steaming.',
        image: masterRestroomImg,
        tag: 'Master Bath'
      }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Mineral & Grout Inspection',
        description: 'We assess mineral density on glass enclosures and test fixture finishes to select the ideal non-scratch descaling agents.'
      },
      {
        stepNumber: 2,
        title: 'Calcium & Lime Pre-Treatment',
        description: 'Non-toxic descaling solubilizers are applied to shower doors, faucets, and toilet bowls to dissolve calcium bonds.'
      },
      {
        stepNumber: 3,
        title: '220°F Pressurized Steam Sanitization',
        description: 'Commercial steam penetrates deep tile grout, shower tracks, and toilet hinge perimeters, killing bacteria without harsh chemical smells.'
      },
      {
        stepNumber: 4,
        title: 'Glass Buffing & Anti-Residue Polish',
        description: 'Glass enclosures and chrome fixtures are buffed dry with microfiber towels to prevent immediate mineral re-deposition.'
      },
      {
        stepNumber: 5,
        title: 'Final Hygiene Verification',
        description: 'Every porcelain surface, mirror edge, and corner tile is inspected to ensure a clean, spa-like atmosphere.'
      }
    ],
    faqs: [
      {
        question: 'How do you charge for cleaning?',
        answer: 'We charge by the hour and can work with any budget. Estimates are free.'
      },
      {
        question: 'What if I am not satisfied?',
        answer: 'We offer a 100% satisfaction guarantee, honored within 24 hours. Tell us what was missed and we will clean it again.'
      },
      {
        question: 'Can you remove cloudy white hard water stains from my glass shower doors?',
        answer: 'Yes! San Antonio has some of the hardest water in the nation. Our specialized calcium solubilizers and steam descaling methods restore cloudy, scaled glass doors to crystal clarity.'
      },
      {
        question: 'Do you use harsh bleach that leaves strong chemical fumes?',
        answer: 'No. We use eco-friendly sanitizers and high-temperature steam to cut through soap scum without caustic bleach fumes.'
      },
      {
        question: 'Can I add bathroom steam disinfection to my regular cleaning visit?',
        answer: 'Yes, bathroom deep steam descaling can be booked as a standalone specialty service or bundled into any recurring or deep cleaning package.'
      },
      {
        question: 'How long does a deep bathroom descaling session take?',
        answer: 'A standard master bathroom deep descaling typically takes 60 to 90 minutes, while smaller half-baths take approximately 30 to 45 minutes.'
      }
    ],
    seoHeading: 'San Antonio Bathroom Steam & Hard Water Descaling Experts',
    seoParagraphs: [
      'San Antonio water is notoriously hard, registering high mineral content that leaves stubborn white calcium crusts and orange rust stains on bathroom fixtures.',
      'Our specialized bathroom disinfection team uses eco-friendly, non-abrasive mineral solubilizers that dissolve hard water scale without scratching delicate glass or chrome. Servicing all of Bexar County including Stone Oak, Medical Center, and Alamo Heights.',
      'Restore your master bath or guest suites to showroom brilliance with our speed-to-lead booking guarantee.'
    ],
    localKeywords: [
      'San Antonio Bathroom Cleaning',
      'Hard Water Descaling San Antonio',
      'Bexar County Tile Grout Cleaning',
      'Stone Oak Bathroom Sanitization',
      'San Antonio Shower Door Scale Removal'
    ],
    serviceAreas: [
      'Stone Oak & Sonterra (78258)',
      'Alamo Heights & Olmos Park (78209)',
      'Medical Center & Castle Hills (78229)',
      'The Dominion & Fair Oaks Ranch (78257)',
      'Helotes & North San Antonio (78023)',
      'Bexar County & Surrounding Communities'
    ],
    reviews: [
      {
        id: 'b1',
        name: "Tanya",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "I have used this company twice so far and plan on using them again. The communication is great and it\u2019s easy to set up a time. The price is affordable especially compared to other companies. I just had a cleaning done a few days ago and my home looks and smells great and I do need to mention I have a dog and you wouldn\u2019t even know it. I\u2019m very happy with the service and the professionalism.",
        serviceTag: 'Customer review'
      },
      {
        id: 'b2',
        name: "M M",
        location: 'Google review',
        rating: 5,
        date: '',
        comment: "All I can say is WOW this company has some amazing people working for them they are kind and courteous and very efficient, they work with your schedule . I wouldn't go with any other company. Thank you guys for doing a great job every time.",
        serviceTag: 'Customer review'
      }
    ]
  }
};
