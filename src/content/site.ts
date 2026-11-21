export const SITE = {
  name: "LaserRaptor",
  wordmark: "LASERRAPTOR",
  url: "https://laserraptor.eu",
  tagline: "Software with sharp teeth",
  description:
    "LaserRaptor is an independent software lab in Den Haag. Web apps, mobile apps and data tools for public procurement and government data — Gavel, Realty, the dexs and whatever hatches next.",
  email: "info@laserraptor.eu",
  location: "Den Haag, NL",
  nav: [
    { href: "/products", label: "Products" },
    { href: "/about", label: "The Lab" },
    { href: "/contact", label: "Contact" },
  ],
};

export type ProductCategory = "web app" | "app" | "government";

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  kicker: string;
  status: "LIVE" | "IN THE WORKSHOP";
  tone: "magenta" | "cyan" | "amber";
  summary: string;
  points: string[];
  href?: string;
  hrefLabel?: string;
  domain: string;
};

export const CATEGORY_META: Record<ProductCategory, { title: string; blurb: string }> = {
  "web app": {
    title: "Web apps",
    blurb: "Open in any browser. Same official data, one schema, one standard.",
  },
  app: {
    title: "Mobile apps",
    blurb: "Native Android builds of the line. On the phone, over a bad connection.",
  },
  government: {
    title: "Government data projects",
    blurb: "Public registers, court data and EU datasets, turned into something usable.",
  },
};

export const PRODUCTS: Product[] = [
  {
    slug: "realty",
    name: "Realty",
    category: "government",
    kicker: "Property auctions · ZVG",
    status: "LIVE",
    tone: "cyan",
    summary:
      "German foreclosure (Zwangsversteigerung) auctions with photos, court documents and a dossier per object. The property portal on the Gavel engine — this is the real website.",
    points: [
      "Zwangsversteigerung listings from official courts",
      "Photos and documents per object",
      "DE · EN · NL · FR · IT",
    ],
    href: "https://realty.gavel.laserraptor.eu",
    hrefLabel: "realty.gavel",
    domain: "realty.gavel.laserraptor.eu",
  },
  {
    slug: "gavel",
    name: "Gavel",
    category: "government",
    kicker: "Auction engine",
    status: "LIVE",
    tone: "magenta",
    summary:
      "The engine under the line: official auction data harvested, normalised and served as maps, filters and dossiers. Realty is its first live portal on EU foreclosure data.",
    points: [
      "Official sources, deduplicated and normalised",
      "One record per object, one price",
      "Map, list and dossier views over the same data",
    ],
    href: "https://realty.gavel.laserraptor.eu",
    hrefLabel: "realty.gavel",
    domain: "gavel.laserraptor.eu",
  },
  {
    slug: "hardware",
    name: "Hardware Gavel",
    category: "web app",
    kicker: "PC, server and laptop auctions",
    status: "LIVE",
    tone: "amber",
    summary:
      "Business hardware sold through public auctions across Europe: servers, laptops, routers. Follow lots, get a dossier, bid with the same sharp standard.",
    points: [
      "PC, server and laptop lots across Europe",
      "Live and upcoming auctions",
      "Dossier per device, from the official notice",
    ],
    href: "https://hardware.gavel.laserraptor.eu",
    hrefLabel: "hardware.gavel",
    domain: "hardware.gavel.laserraptor.eu",
  },
  {
    slug: "carddex",
    name: "Pokédex / Carddex",
    category: "app",
    kicker: "Trading cards",
    status: "LIVE",
    tone: "cyan",
    summary:
      "Every Pokémon card, in every language, with prices. Scan, search and sleeve your collection — on the web and as an Android app.",
    points: [
      "Every Pokémon card, every language",
      "Live market prices",
      "Android app + web",
    ],
    href: "https://poke.dex.laserraptor.eu",
    hrefLabel: "poke.dex",
    domain: "poke.dex.laserraptor.eu",
  },
  {
    slug: "footballdex",
    name: "Footballdex",
    category: "web app",
    kicker: "Footballers",
    status: "LIVE",
    tone: "cyan",
    summary:
      "Every footballer in the world, searchable. One record per player, one source of truth, fast.",
    points: [
      "Every footballer in the world, searchable",
      "One record per player",
      "Fast autocomplete over the line",
    ],
    href: "https://football.dex.laserraptor.eu",
    hrefLabel: "football.dex",
    domain: "football.dex.laserraptor.eu",
  },
  {
    slug: "rugbydex",
    name: "Rugbydex",
    category: "web app",
    kicker: "Rugby players",
    status: "LIVE",
    tone: "cyan",
    summary:
      "Every rugby player in the world, in one index. The same one-record-per-person standard as the other dexs.",
    points: [
      "Every rugby player in the world",
      "One record per player",
      "Sharp, searchable front end",
    ],
    href: "https://rugby.dex.laserraptor.eu",
    hrefLabel: "rugby.dex",
    domain: "rugby.dex.laserraptor.eu",
  },
  {
    slug: "faillissementen",
    name: "Faillissementen wegvervoer",
    category: "government",
    kicker: "Road transport bankruptcies",
    status: "LIVE",
    tone: "amber",
    summary:
      "Dutch bankruptcy data for road transport (SBI 49) traded against the diesel price. A live early-warning view of an entire sector.",
    points: [
      "Dutch SBI 49 bankruptcy filings",
      "Correlated with the diesel price",
      "Live sector early-warning",
    ],
    href: "https://faillissementen.laserraptorai.duckdns.org",
    hrefLabel: "faillissementen",
    domain: "faillissementen.laserraptorai.duckdns.org",
  },
];

export const TICKER = [
  "88 MPH",
  "NEON TOKYO",
  "APEX PREDATOR",
  "3 × 3 × 3",
  "LIGHT CYCLE",
  "DMC-12",
  "PACK HUNTER",
  "AKIRA",
  "TRON",
  "LASERRAPTOR",
];

export type ArsenalItem = {
  id: string;
  title: string;
  meta: string;
  body: string;
  image?: string;
  imageAlt?: string;
  span: string;
};

export const ARSENAL: ArsenalItem[] = [
  {
    id: "dmc",
    title: "DMC-12",
    meta: "1981 · 88 MPH",
    body: "Stainless steel, gull-wing doors, a flux capacitor in the back. The only car that treated a speed limit as a design goal.",
    span: "lg:col-span-3",
  },
  {
    id: "tron",
    title: "Light Cycle",
    meta: "1982 · THE GRID",
    body: "A ribbon of light, a grid with no edges and a soundtrack by Wendy Carlos. Still the cleanest interface metaphor ever filmed.",
    span: "lg:col-span-3",
  },
  {
    id: "akira",
    title: "Kaneda's Bike",
    meta: "1988 · NEO-TOKYO",
    body: "A red slide through a city that never stopped glowing. The reason every dashboard since has wanted neon.",
    span: "lg:col-span-2",
  },
  {
    id: "cube",
    title: "3 × 3 × 3",
    meta: "1974 · 43 QUINTILLION STATES",
    body: "One solved state out of 43 quintillion. The original state machine, and still the cheapest way to teach commitment.",
    span: "lg:col-span-2",
  },
  {
    id: "raptor",
    title: "Velociraptor",
    meta: "75 M BC · NAMESAKE",
    body: "Pack hunter, apex predator, featherweight. Small, fast, and smarter than the fossil record first suggested.",
    span: "lg:col-span-2",
  },
];

export const PRINCIPLES = [
  {
    n: "01",
    title: "Sharp beats big",
    body: "A product that does one thing exactly is worth more than a platform that does nine things approximately. We ship the first, and we say no to the second.",
  },
  {
    n: "02",
    title: "Data, not decoration",
    body: "Every page answers a question a user actually asked. If a chart cannot change a decision, it does not survive the second review.",
  },
  {
    n: "03",
    title: "No dark patterns",
    body: "No fake urgency, no pre-ticked boxes, no newsletter trap. The exit is as easy as the entrance, and that is a design rule, not a courtesy.",
  },
];
