/**
 * Single source of truth for every business detail shown on the site.
 * All values below come from Homebase Services' own published information
 * (homebaseservices.co.uk) — no invented figures, review counts or response times.
 */

export const SITE = {
  name: "Homebase Services",
  tagline: "Plumbing, Heating & Electrical",
  addressLine1: "115 Golden Hillock Road",
  addressLine2: "Small Heath, Birmingham",
  addressLine3: "B10 0DP",
  addressFull: "115 Golden Hillock Road, Small Heath, Birmingham, B10 0DP",
  hq: "Small Heath, Birmingham",
  phoneLandlineDisplay: "0121 448 9270",
  phoneLandlineHref: "tel:01214489270",
  phoneMobileDisplay: "07809 744 110",
  phoneMobileHref: "tel:07809744110",
  email: "admin@homebaseservices.co.uk",
  gasSafe: "Gas Safe Registered",
  niceic: "NICEIC Approved",
  credentials: "Gas Safe Registered · NICEIC Approved",
  areasLine: "Birmingham · Solihull · Sutton Coldfield · Walsall",
  gasEmergency: "0800 111 999",
} as const;

export type Service = {
  id: string;
  title: string;
  blurb: string;
  icon: string;
  tag: string;
  bullets: string[];
};

export const SERVICES: Service[] = [
  {
    id: "boiler-installation",
    title: "Boiler Installation",
    blurb:
      "New and replacement boiler installations, supplying boilers from a range of well-known brands and commissioning them to manufacturer instructions.",
    icon: "flame",
    tag: "Gas Safe engineers",
    bullets: ["New & replacement boilers", "Leading brands supplied", "Commissioned on site"],
  },
  {
    id: "boiler-repair-servicing",
    title: "Boiler Repair & Servicing",
    blurb:
      "Quick, efficient boiler repairs plus routine servicing. Our Gas Safe registered engineers work on any make and model of boiler.",
    icon: "wrench",
    tag: "All makes & models",
    bullets: ["Heating & hot water faults", "Annual servicing", "Any make or model"],
  },
  {
    id: "landlord-certificates",
    title: "Landlord Gas & Electric Certificates",
    blurb:
      "CP12 gas safety records and EICR electrical reports for rented properties, issued by our Gas Safe and qualified electrical engineers after inspection.",
    icon: "shield",
    tag: "CP12 & EICR",
    bullets: ["CP12 gas safety records", "EICR inspection & testing", "Domestic & commercial lets"],
  },
  {
    id: "commercial-certificates",
    title: "Commercial Restaurant & Takeaway Certificates",
    blurb:
      "Gas and electrical certification for restaurant and takeaway kitchens, from single-site takeaways to larger catering premises.",
    icon: "utensils",
    tag: "Catering premises",
    bullets: ["Restaurants & takeaways", "Gas and electrical checks", "Certificate after inspection"],
  },
  {
    id: "tandoori-ovens",
    title: "Tandoori Oven Repair & Services",
    blurb:
      "Repair and servicing of tandoori ovens in commercial kitchens, including safe gas connection and checks on the surrounding flue and extract.",
    icon: "oven",
    tag: "Commercial kitchens",
    bullets: ["Repairs & servicing", "Safe gas connection", "Flue & extract checks"],
  },
  {
    id: "canopy-cleaning",
    title: "Canopy Cleaning & Repair",
    blurb:
      "Extractor canopy cleaning and repair to keep kitchen extraction working properly and your commercial kitchen compliant.",
    icon: "fan",
    tag: "Extraction & hygiene",
    bullets: ["Canopy deep cleaning", "Extract fan repairs", "Restaurants & takeaways"],
  },
  {
    id: "cookers",
    title: "Cooker Installation & Repair",
    blurb:
      "Installation and repair of all sorts of cookers — gas and electric — by our qualified engineers, for homes and commercial kitchens.",
    icon: "cooker",
    tag: "Gas & electric",
    bullets: ["Gas & electric cookers", "Installation & repair", "Domestic & commercial"],
  },
  {
    id: "electrical-rewiring",
    title: "Electrical Rewiring",
    blurb:
      "Inspection and testing, circuit identification and full rewiring, with clear advice on the safest options for your property.",
    icon: "zap",
    tag: "NICEIC approved",
    bullets: ["Full & partial rewires", "Circuit identification", "Safety recommendations"],
  },
];

export type Area = {
  id: string;
  name: string;
  response: string;
  emergency: string;
  distance: string;
  note: string;
  coverage: string[];
};

export const AREAS: Area[] = [
  {
    id: "birmingham",
    name: "Birmingham",
    response: "Emergency callouts within 2 hours across the city.",
    emergency: "2-hour callout",
    distance: "Our home city",
    note: "We are based at 115 Golden Hillock Road in Small Heath, so most Birmingham addresses are a short run from the workshop.",
    coverage: [
      "Small Heath",
      "Sparkbrook",
      "Bordesley Green",
      "Moseley",
      "Kings Heath",
      "Acocks Green",
      "Hall Green",
      "Digbeth",
      "Edgbaston",
      "Selly Oak",
    ],
  },
  {
    id: "solihull",
    name: "Solihull",
    response: "Booked visits and 2-hour emergency callouts.",
    emergency: "2-hour callout",
    distance: "South of Birmingham",
    note: "Covered from the same Small Heath base, straight out along the A45 and A34 corridors.",
    coverage: [
      "Solihull town centre",
      "Shirley",
      "Olton",
      "Knowle",
      "Dorridge",
      "Chelmsley Wood",
      "Marston Green",
      "Hampton-in-Arden",
    ],
  },
  {
    id: "sutton-coldfield",
    name: "Sutton Coldfield",
    response: "Booked visits and 2-hour emergency callouts.",
    emergency: "2-hour callout",
    distance: "North of Birmingham",
    note: "Reached via the A38 and M6 — handy for boiler installations and landlord certificates in the north of the city.",
    coverage: [
      "Sutton town centre",
      "Boldmere",
      "Wylde Green",
      "Mere Green",
      "Four Oaks",
      "Streetly",
      "Erdington",
      "Pype Hayes",
    ],
  },
  {
    id: "walsall",
    name: "Walsall",
    response: "Booked visits and 2-hour emergency callouts.",
    emergency: "2-hour callout",
    distance: "North-west of Birmingham",
    note: "Covered via the M6 north-west. Call us and we will confirm the next available visit for your postcode.",
    coverage: [
      "Walsall town centre",
      "Bloxwich",
      "Willenhall",
      "Aldridge",
      "Pleck",
      "Palfrey",
      "Rushall",
    ],
  },
];

/** The four dark-green trust-bar items — real credentials only. */
export const TRUST = [
  {
    title: "Gas Safe Registered",
    sub: "Certified gas & boiler engineers",
    icon: "shield",
  },
  {
    title: "NICEIC Approved",
    sub: "Qualified electrical contractors",
    icon: "zap",
  },
  {
    title: "2-Hour Emergency Callout",
    sub: "Fast local response across Birmingham",
    icon: "clock",
  },
  {
    title: "Domestic & Commercial",
    sub: "Homes, landlords, restaurants & takeaways",
    icon: "building",
  },
];

/** Short proof points used under the hero headline (no invented numbers). */
export const HERO_POINTS = [
  "Gas Safe registered heating engineers",
  "NICEIC approved electricians",
  "Landlord CP12 & EICR certificates",
  "Commercial kitchen specialists",
];

export const REVIEWS = [
  {
    quote:
      "Really thankful to Homebase Services team. We had problem with heating and hot water during the winter season. I rang them in the morning and by afternoon everything was back to normal. Keep it up good work.",
    name: "Johns",
    place: "Small Heath, Birmingham",
    context: "Winter heating & hot water repair",
  },
  {
    quote:
      "Professional service at a reasonable price, explained everything that was needed and sorted within 2 hours. Will definitely be using their service again.",
    name: "Hassan",
    place: "Restaurant owner, Birmingham",
    context: "Gas certificates, canopy & tandoori oven servicing",
  },
  {
    quote:
      "We were having an issue with our central heating. We contacted Homebase Services and they sent their man who completed the job superbly. I highly recommend their services.",
    name: "Clarke",
    place: "Landlord, Sutton Coldfield",
    context: "Gas Safety CP12 & EICR certificates",
  },
];

export const FAQS = [
  {
    q: "Which areas do you cover?",
    a: "We work across Birmingham, Solihull, Sutton Coldfield and Walsall. Our base is at 115 Golden Hillock Road, Small Heath, Birmingham B10 0DP — call 0121 448 9270 or 07809 744 110 and we will confirm the next available slot for your postcode.",
  },
  {
    q: "Are your engineers Gas Safe and NICEIC registered?",
    a: "Yes. Our gas and boiler engineers are Gas Safe registered and our electrical work is carried out by NICEIC approved contractors. Ask to see their ID cards when they arrive — we are always happy for you to check.",
  },
  {
    q: "How quickly can you get to an emergency?",
    a: "We work to a 2-hour emergency callout across Birmingham, with the mobile line 07809 744 110 for urgent heating, hot water, gas or electrical faults. If you can smell gas, call the National Gas Emergency Service on 0800 111 999 first, then call us.",
  },
  {
    q: "Do you issue landlord gas and electrical certificates?",
    a: "Yes. We carry out the inspection and issue Gas Safety Records (CP12) and Electrical Installation Condition Reports (EICR) for landlords. We also provide the gas and electrical certificates that restaurant and takeaway owners need for their premises.",
  },
  {
    q: "Do you work on commercial kitchens?",
    a: "We do. Alongside boilers and cookers we repair and service tandoori ovens, clean and repair extractor canopies, and certify restaurant and takeaway gas and electrical installations. One team covers both the gas and the electrical side.",
  },
];
