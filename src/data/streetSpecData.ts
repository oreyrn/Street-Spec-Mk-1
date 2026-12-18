export type VehicleSize = 'hatchSedan' | 'suvBakkie';

export interface ChecklistGroup {
  title: string;
  items: string[];
}

export interface ServicePackage {
  id: string;
  name: string;
  idealFor: string;
  hatchSedanPrice: number;
  suvBakkiePrice: number;
  summary: string;
  badge?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  groups: ChecklistGroup[];
  notes?: string[];
}

export interface MaintenancePlan {
  id: string;
  name: string;
  idealFor: string;
  hatchSedanPrice: number;
  suvBakkiePrice: number;
  summary: string;
  groups: ChecklistGroup[];
}

export interface AddOnItem {
  id: string;
  name: string;
  priceLabel: string;
  numericPrice?: number;
  description: string;
  note?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  vehicle: 'BMW 320d' | 'Audi A1' | 'Toyota Yaris' | 'Equipment';
  caption: string;
  aspectClass: string;
  objectPosition?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  vehicleContext?: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Street Spec Detailing',
  tagline: 'Where clean meets perfection.',
  valueProposition:
    'Premium car care at your convenience. We come to you, delivering a showroom finish, every time.',
  area: 'Alberton, Gauteng, South Africa',
  website: 'streetspecdetailing.co.za',
  instagramHandle: '@streetspecdetailing.sa',
  instagramSecondary: '@streetspec.sa',
  instagramUrl: 'https://www.instagram.com/streetspecdetailing.sa/',
  tiktokHandle: '@street.spec.detailing.sa',
  tiktokUrl: 'https://www.tiktok.com/@street.spec.detailing.sa',
  logoSrc: '/assets/aistudio/logo-original_242c18ce.jpg',
  contacts: [
    {
      name: 'Faeez',
      displayPhone: '068 557 0635',
      tel: '+27685570635',
      whatsappNumber: '27685570635',
    },
    {
      name: 'Tianna',
      displayPhone: '072 203 0791',
      tel: '+27722030791',
      whatsappNumber: '27722030791',
    },
  ],
  rating: {
    score: '5.0',
    count: 13,
    label: '5.0 stars from 13 Google reviews',
  },
};

export const ONE_OFF_PACKAGES: ServicePackage[] = [
  {
    id: 'wash-and-go',
    name: 'Standard Mobile Wash & Go',
    idealFor:
      'Regular upkeep and giving your vehicle a fresh, clean look without the need for a full detail.',
    hatchSedanPrice: 400,
    suvBakkiePrice: 500,
    summary: 'Snow foam wash, hand-applied protective wax, full interior brush & vacuum.',
    groups: [
      {
        title: 'Exterior',
        items: [
          'Pre-rinse & snow foam treatment',
          'Hand wash using microfibre wash mitts',
          'Wheel face & tyre clean',
          'Wheel arch rinse',
          'Door jamb clean',
          'Exhaust clean & polish',
          'Exterior glass clean',
          'Hand dry',
          'Tyre dressing',
          'Exterior trim refresh',
          'Hand-applied protective wax',
        ],
      },
      {
        title: 'Interior',
        items: [
          'Full interior brush & vacuum',
          'Seats vacuumed',
          'Carpets & floor mats vacuumed',
          'Dashboard clean',
          'Centre console clean',
          'Door panels & pockets cleaned',
          'Cup holder clean',
          'Interior glass clean',
          'Pedals refresh',
        ],
      },
    ],
  },
  {
    id: 'full-mini-valet',
    name: 'Full Mini Valet',
    idealFor:
      'Vehicles needing a more thorough refresh inside and out, with extra attention to the finer details.',
    hatchSedanPrice: 750,
    suvBakkiePrice: 850,
    summary: 'Tar & grime spot treatment, 3-month ceramic nanoguard hand polish, and boot clean.',
    groups: [
      {
        title: 'Exterior',
        items: [
          'Pre-rinse & snow foam treatment',
          'Detailed hand wash',
          'Wheel & tyre deep clean',
          'Rim cleaning',
          'Wheel arch cleaning',
          'Tar & grime spot treatment',
          'Door jamb cleaning',
          'Exterior glass cleaning',
          'Hand drying',
          'Exterior trim cleaning & dressing',
          'Tyre dressing',
          'Hand polish with 3 Months Ceramic Nanoguard',
        ],
      },
      {
        title: 'Interior',
        items: [
          'Full interior vacuum',
          'Deep carpet & floor mat vacuum',
          'Seat cleaning',
          'Dashboard & centre console deep clean',
          'Door panels & pockets',
          'Cup holder cleaning',
          'Interior trim cleaning',
          'Boot vacuum & clean',
          'Interior glass cleaning',
        ],
      },
    ],
  },
  {
    id: 'deep-interior-valet',
    name: 'Deep Interior Clean & Express Exterior Valet',
    idealFor:
      'Vehicles with built-up interior dirt, stains, odours or everyday wear that need a deeper interior refresh.',
    hatchSedanPrice: 1500,
    suvBakkiePrice: 1600,
    summary: 'Seat, headrest & carpet extraction, steam conditioning, leather care, and odour removal.',
    groups: [
      {
        title: 'Deep Interior Care',
        items: [
          'Full interior vacuum & detailed carpet/floor vacuum',
          'Floor mat vacuum',
          'Seat, headrest & carpet extraction',
          'Detailed dashboard, grooves & edges cleaned',
          'Centre console deep clean',
          'Door panels, pockets & cup holders cleaned',
          'Interior trim & high-touch area cleaning',
          'Roof-line cleaning / spot treatment where required',
          'Crevice & detail brushing',
          'Boot vacuum & clean',
          'Interior glass cleaning',
          'Leather conditioning',
          'Steam conditioning & odour removal',
        ],
      },
      {
        title: 'Express Exterior Valet',
        items: [
          'Express exterior wash & hand wash',
          'Exterior glass clean',
          'Hand-applied protective wax',
          'Tyre dressing',
          'Exterior trim refresh',
        ],
      },
    ],
  },
  {
    id: 'full-valet',
    name: 'Full Interior + Exterior Valet',
    idealFor:
      'A complete vehicle refresh for customers wanting their interior and exterior thoroughly cleaned, refined and finished.',
    hatchSedanPrice: 2000,
    suvBakkiePrice: 2500,
    summary: 'Standard machine polish for gloss enhancement, full cabin detailing, and spare wheel cleaned.',
    thumbnail: '/assets/aistudio/machine-polishing_b2510393.jpg',
    thumbnailAlt: 'Machine polishing pad refining gloss on vehicle bonnet',
    groups: [
      {
        title: 'Exterior Detailing',
        items: [
          'Pre-rinse & snow foam treatment',
          'Detailed hand wash',
          'Wheel & tyre deep clean & rim degreasing',
          'Wheel arch cleaning',
          'Tar & grime removal',
          'Door jamb cleaning',
          'Exterior trim cleaning & dressing',
          'Exterior glass cleaning',
          'Standard machine polish',
          'Paint gloss enhancement',
          'Tyre dressing',
        ],
      },
      {
        title: 'Interior Detailing',
        items: [
          'Full interior vacuum',
          'Deep carpet & floor mat cleaning',
          'Seat cleaning',
          'Dashboard & centre console deep clean',
          'Door panels, pockets & cup holder cleaning',
          'Interior trim & crevice detailing',
          'Boot clean & vacuum',
          'Interior glass cleaning',
          'Spare wheel removed, cleaned & dressed',
        ],
      },
    ],
  },
  {
    id: 'paint-correction-1-stage',
    name: '1-Stage Paint Correction & Polish',
    idealFor:
      'Paintwork showing light swirl marks, oxidation, dullness or loss of gloss that needs professional refinement.',
    hatchSedanPrice: 3000,
    suvBakkiePrice: 3500,
    summary: 'Full decontamination, clay bar treatment, 1-stage machine polish, and light swirl reduction.',
    thumbnail: '/assets/aistudio/paint-correction_55a508ba.jpg',
    thumbnailAlt: 'Paint correction comparison showing swirl marks on left and clear gloss on right',
    groups: [
      {
        title: 'Paint Preparation',
        items: [
          'Thorough exterior wash',
          'Wheel & tyre deep clean & rim degreasing',
          'Tar & grime removal',
          'Paint decontamination & clay bar treatment where applicable',
          'Paint inspection & trim masking where required',
        ],
      },
      {
        title: 'Paint Enhancement',
        items: [
          '1-stage machine polish',
          'Light swirl & light oxidation reduction',
          'Paint refinement & gloss enhancement',
          'Panel-by-panel inspection',
        ],
      },
      {
        title: 'Exterior Refinement & Protection',
        items: [
          'Headlight & taillight polish',
          'Exterior plastic care, glass cleaning, tyre dressing & rim shine',
          'High-gloss paint protection',
          'Final paint inspection & presentation clean',
        ],
      },
    ],
    notes: [
      'Price may increase depending on vehicle condition, size and level of correction required.',
      'Results vary depending on paint condition, defect depth and previous paintwork.',
    ],
  },
  {
    id: 'full-polish-ceramic',
    name: 'Full Machine Polish and Ceramic',
    idealFor:
      'Vehicles needing an extensive paint transformation, enhanced gloss and long-lasting ceramic protection.',
    hatchSedanPrice: 8000,
    suvBakkiePrice: 9000,
    summary: 'Multi-stage correction, headlight & taillight restoration, and full ceramic coating application.',
    thumbnail: '/assets/aistudio/ceramic-protection-1_7effd3a1.jpg',
    thumbnailAlt: 'Technician applying ceramic coating evenly across a prepared grey bonnet',
    groups: [
      {
        title: 'Full Preparation',
        items: [
          'Thorough exterior wash & snow foam treatment',
          'Wheel & tyre deep clean & rim degreasing',
          'Tar & grime removal',
          'Full paint decontamination & clay bar treatment',
          'Paint inspection & trim masking & preparation',
        ],
      },
      {
        title: 'Multi-Stage Paint Correction',
        items: [
          'Multi-stage machine polishing',
          'Swirl, oxidation & paint defect refinement',
          'Paint refinement & gloss enhancement',
          'Panel-by-panel inspection',
        ],
      },
      {
        title: 'Exterior Restoration',
        items: [
          'Headlight & taillight polishing/restoration',
          'Exterior plastic treatment',
          'Wheel refinement & tyre treatment',
          'Exterior glass cleaning',
        ],
      },
      {
        title: 'Ceramic Protection',
        items: [
          'Final paint refinement & surface preparation',
          'Panel wipe-down',
          'Ceramic coating application & coverage inspection',
          'Proper curing process & final quality inspection',
        ],
      },
    ],
    notes: [
      'Ceramic coating durability depends on the coating selected, vehicle usage, environmental conditions and maintenance.',
    ],
  },
];

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'maintenance-wash',
    name: 'Maintenance Wash',
    idealFor: 'Keeping your vehicle consistently clean between larger details.',
    hatchSedanPrice: 550,
    suvBakkiePrice: 650,
    summary: 'Scheduled mobile upkeep with snow foam, wax protection, and interior refresh.',
    groups: [
      {
        title: 'Exterior',
        items: [
          'Pre-rinse & snow foam',
          'Microfibre hand wash',
          'Wheel face & tyre clean',
          'Wheel arch rinse',
          'Exterior glass & hand dry',
          'Tyre dressing & exterior trim wipe',
          'Hand-applied protective wax',
        ],
      },
      {
        title: 'Interior',
        items: [
          'Interior brush & vacuum',
          'Seat, carpet & floor mat vacuum',
          'Dashboard wipe & centre console clean',
          'Door panel cleaning & interior glass',
        ],
      },
    ],
  },
  {
    id: 'executive-care',
    name: 'Executive Care',
    idealFor: 'Customers who want their vehicle looking polished and well-maintained throughout the month.',
    hatchSedanPrice: 850,
    suvBakkiePrice: 950,
    summary: 'Everything in Maintenance Wash plus rim/arch detailing, hand polish, and boot clean.',
    groups: [
      {
        title: 'Exterior (Includes Maintenance Wash Plus)',
        items: [
          'Detailed wheel & tyre cleaning',
          'Rim & wheel arch cleaning',
          'Door jamb cleaning',
          'Exhaust clean & polish',
          'Exterior trim cleaning',
          'Hand polish & paint gloss enhancement',
          'Tyre dressing',
        ],
      },
      {
        title: 'Interior',
        items: [
          'Full interior, carpet & floor mat vacuum',
          'Seat vacuum & refresh',
          'Dashboard & centre console deep clean',
          'Door panels, pockets & cup holders',
          'Interior trim, boot vacuum & clean, interior glass',
        ],
      },
    ],
  },
  {
    id: 'premium-detail',
    name: 'Premium Detail',
    idealFor:
      'Customers who want consistent vehicle care without waiting for the car to become heavily soiled.',
    hatchSedanPrice: 1250,
    suvBakkiePrice: 1500,
    summary: 'Includes 3-month ceramic protection at maintenance intervals, spare wheel care, and full finish.',
    groups: [
      {
        title: 'Exterior',
        items: [
          'Pre-rinse, snow foam & detailed hand wash',
          'Wheel & tyre deep clean & rim degreasing',
          'Wheel arch & door jamb cleaning',
          'Tar & grime spot treatment & exhaust clean/polish',
          'Exterior trim cleaning & dressing',
          '3-month ceramic protection as required at the maintenance interval',
          'Tyre dressing & wheel shine',
        ],
      },
      {
        title: 'Interior & Finish',
        items: [
          'Full interior, boot, floor mat & carpet vacuum',
          'Detailed dashboard grooves, centre console & door pockets',
          'Spare wheel removed, area cleaned & dressed',
          'Plastic care, interior dressing & paint gloss enhancement',
          'Street Spec air freshener & final quality check',
        ],
      },
    ],
  },
];

export const ADD_ONS: AddOnItem[] = [
  {
    id: 'clay-bar',
    name: 'Clay Bar Treatment',
    priceLabel: 'R350',
    numericPrice: 350,
    description:
      'Paint decontamination treatment designed to remove bonded contaminants and leave the paintwork smoother and cleaner.',
  },
  {
    id: 'hand-polish',
    name: 'Hand Polish',
    priceLabel: 'R500',
    numericPrice: 500,
    description:
      'Hand-applied polish to enhance gloss and improve the overall appearance of the paintwork.',
  },
  {
    id: 'engine-bay',
    name: 'Engine Bay Deep Clean & Dressing',
    priceLabel: 'R350',
    numericPrice: 350,
    description:
      'Careful degreasing, safe low-pressure rinse, and matte plastic/hose dressing for a clean, factory-neat engine bay.',
  },
  {
    id: 'headlight-restoration',
    name: 'Headlight Restoration',
    priceLabel: 'R500 / pair',
    numericPrice: 500,
    description:
      'Restore clarity and shine to faded, cloudy or oxidised headlights for a cleaner, brighter finish.',
  },
  {
    id: 'machine-polish',
    name: 'Machine Polish',
    priceLabel: 'R1000',
    numericPrice: 1000,
    description:
      'Refines paint, removes light swirl marks and enhances the paint adding to an overall gloss finish.',
  },
  {
    id: 'pet-hair',
    name: 'Pet Hair / Excessive Hair Removal',
    priceLabel: 'Quote after assessment',
    description:
      'Targeted extraction and brushing for embedded pet hair across carpets, seats, and boot liners.',
    note: 'Assessed via vehicle photos prior to booking confirmation.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'audi-front',
    src: '/assets/aistudio/detailed-audi-a1-1_466b1ec4.jpg',
    alt: 'Detailed grey Audi A1 front three-quarter angle on driveway paving with Street Spec Detailing number plate',
    vehicle: 'Audi A1',
    caption: 'Audi A1 · Deep gloss finish & wheel detail',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 60%',
  },
  {
    id: 'bmw-rear-quarter',
    src: '/assets/aistudio/detailed-320d-3_8523abfe.jpg',
    alt: 'White BMW 320d M Sport rear three-quarter after detailing on brick paving',
    vehicle: 'BMW 320d',
    caption: 'BMW 320d M Sport · Exterior valet & gloss finish',
    aspectClass: 'aspect-[11/12]',
    objectPosition: 'center center',
  },
  {
    id: 'yaris-front',
    src: '/assets/aistudio/detailed-yaris-1_8237f016.jpg',
    alt: 'White Toyota Yaris front three-quarter with Street Spec Detailing plate',
    vehicle: 'Toyota Yaris',
    caption: 'Toyota Yaris · Full exterior wash, glass & plate finish',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center 55%',
  },
  {
    id: 'bmw-interior',
    src: '/assets/aistudio/detailed-320d-1_8136e3ef.jpg',
    alt: 'BMW 320d M Sport interior showing striped vacuumed floor mat, clean pedals, and black leather seat',
    vehicle: 'BMW 320d',
    caption: 'BMW 320d M Sport · Interior vacuum, mat striping & leather care',
    aspectClass: 'aspect-[11/12]',
    objectPosition: 'center center',
  },
  {
    id: 'audi-rear',
    src: '/assets/aistudio/detailed-audi-a1-2_6d759e4a.jpg',
    alt: 'Grey Audi A1 rear quarter showing Street Spec Detailing plate, clean taillight, and dressed tyre',
    vehicle: 'Audi A1',
    caption: 'Audi A1 · Wheel barrel, brake caliper & tyre dressing',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center center',
  },
  {
    id: 'yaris-side',
    src: '/assets/aistudio/detailed-yaris-2_429413ab.jpg',
    alt: 'White Toyota Yaris side profile showing clean paintwork and 17-inch multi-spoke alloy wheels',
    vehicle: 'Toyota Yaris',
    caption: 'Toyota Yaris · 17-inch alloy wheel deep clean & tyre dress',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center center',
  },
  {
    id: 'bmw-headlight',
    src: '/assets/aistudio/detailed-320d-4_108718da.jpg',
    alt: 'Close-up of white BMW 320d M Sport headlight and front bumper trim after detailing',
    vehicle: 'BMW 320d',
    caption: 'BMW 320d · Front trim & lens clarity',
    aspectClass: 'aspect-[11/12]',
    objectPosition: 'center center',
  },
  {
    id: 'yaris-rear-straight',
    src: '/assets/aistudio/detailed-yaris-3_22883215.jpg',
    alt: 'White Toyota Yaris rear view with Street Spec Detailing number plate on brick paving',
    vehicle: 'Toyota Yaris',
    caption: 'Toyota Yaris · Rear hatch & glass clarity',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center center',
  },
  {
    id: 'bmw-taillight',
    src: '/assets/aistudio/detailed-320d-2_8c61f98c.jpg',
    alt: 'Close-up of white BMW 320d rear taillight, bumper, and exhaust tip',
    vehicle: 'BMW 320d',
    caption: 'BMW 320d · Exhaust tip & rear diffuser detail',
    aspectClass: 'aspect-[11/12]',
    objectPosition: 'center center',
  },
  {
    id: 'yaris-rear-quarter',
    src: '/assets/aistudio/detailed-yaris-4_820a387d.jpg',
    alt: 'White Toyota Yaris rear three-quarter showing clean badge, taillight, and wheel',
    vehicle: 'Toyota Yaris',
    caption: 'Toyota Yaris · Emblem crevice & quarter panel gloss',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center center',
  },
  {
    id: 'detail-products',
    src: '/assets/aistudio/detail-product-used_c43d01ad.jpg',
    alt: 'DetailEase All Purpose Cleaner bottle, pump foam sprayer, and wash bucket next to a diamond-cut alloy wheel',
    vehicle: 'Equipment',
    caption: 'On-site kit · DetailEase APC, foam sprayer & dedicated wash bucket',
    aspectClass: 'aspect-[3/4]',
    objectPosition: 'center center',
  },
];

export const REVIEWS: CustomerReview[] = [
  {
    id: 'review-kayla',
    author: 'Kayla S.',
    quote:
      'Street Spec Detailing did an outstanding job. My car looks brand new inside and out, absolutely spotless. Professional service and amazing attention to detail.',
  },
  {
    id: 'review-zaynain',
    author: 'Zaynain',
    vehicleContext: 'Alberton',
    quote:
      'My car came out looking brand new inside and out. Attention to detail is insane — wheels, windows, even the small corners. Super friendly staff and quick service.',
  },
  {
    id: 'review-yastheel',
    author: 'Yastheel G.',
    vehicleContext: '1997 Honda',
    quote:
      'Excellent service, made my 1997 Honda look like it came out from factory. Would definitely recommend quality service with quality products.',
  },
  {
    id: 'review-mohammed',
    author: 'Mohammed B.',
    vehicleContext: 'Classic Golf',
    quote:
      'Top quality work and products. Convenience — they came to me and provided an honest dedicated service and my car was stunning.',
  },
  {
    id: 'review-bradley',
    author: 'Bradley R.',
    vehicleContext: 'BMW 320d',
    quote: 'Great work and attention to detail. Car came out stunning.',
  },
  {
    id: 'review-rehaan',
    author: 'Rehaan A.',
    quote:
      'Great service, work done thoroughly and not rushed, car came out clean and shiny, quality products used.',
  },
];

export const BOOKING_STEPS = [
  {
    step: '01',
    title: 'Request & Send Vehicle Photos',
    description:
      'Select your package, vehicle size, and preferred date below. Attach or WhatsApp clear photos of your car so we can assess its condition accurately.',
  },
  {
    step: '02',
    title: 'Review & Confirmation',
    description:
      'We review your request and vehicle condition, confirm any call-out distance or extra-work notes, and send your confirmation via WhatsApp.',
  },
  {
    step: '03',
    title: '50% Deposit Secures Your Slot',
    description:
      'Pay the 50% booking deposit using the banking details provided and send proof of payment. Appointments are approved once the deposit is received.',
  },
  {
    step: '04',
    title: 'We Come to You & Complete',
    description:
      'Our mobile team arrives at your location (with your water and electricity hookup ready). The remaining 50% is paid upon completion.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'water-electricity',
    question: 'What do I need to provide at my home or office?',
    answer:
      'Customers must provide access to a water tap and an electrical outlet at the service location. Please also remove all personal or valuable belongings before your appointment, and let us know about any known damage or delicate surfaces before work begins.',
  },
  {
    id: 'callout-fee',
    question: 'How does the mobile call-out fee work?',
    answer:
      'Travel within 0–10 km of our base is free. Beyond 10 km, a call-out fee of R70 per additional 10 km applies to cover fuel costs and travel time. Exact distance is confirmed when we review your address.',
  },
  {
    id: 'photos-required',
    question: 'Why are vehicle photos required before booking?',
    answer:
      'Our pricelist covers vehicles in standard condition. Photos let us assess paintwork, heavy soiling, severe staining, or excessive pet hair upfront so we can give you an accurate quotation before any work starts.',
  },
  {
    id: 'deposit-reschedule',
    question: 'How do deposits, cancellations, and weather rescheduling work?',
    answer:
      'A 50% deposit (with proof of payment) confirms your appointment, with the remaining 50% payable upon completion. If you need to reschedule, please provide reasonable notice. Any weather-related rescheduling is communicated directly by Street Spec.',
  },
  {
    id: 'maintenance-terms',
    question: 'What are the terms for Monthly Maintenance Plans?',
    answer:
      'The first month’s instalment is payable upfront, with subsequent billing on the agreed monthly date. Maintenance plans require 30 days’ notice for cancellation, and pricing may be adjusted if extra services are requested during the month.',
  },
  {
    id: 'ceramic-durability',
    question: 'How long does ceramic protection last?',
    answer:
      'Ceramic coating durability depends on the coating selected, vehicle usage, environmental conditions, and maintenance. Our Full Mini Valet and Premium Detail include 3-month Ceramic Nanoguard upkeep, while our Full Machine Polish and Ceramic package delivers long-term coating protection.',
  },
];
