export const SITE = {
  name: "LaserRaptor",
  wordmark: "LASERRAPTOR",
  url: "https://laserraptor.eu",
  tagline: "Software with sharp teeth",
  description:
    "LaserRaptor is an independent software lab in Den Haag. Free and open-source software on our own EU hardware — web apps, mobile apps, data tools and Play, our open-source AI playground. The only bill: EU-hosted model usage.",
  email: "info@laserraptor.eu",
  location: "Den Haag, NL",
  nav: [
    { href: "/products", label: "Products" },
    { href: "/about", label: "The Lab" },
    { href: "/contact", label: "Contact" },
  ],
};

export type ClusterId = "play" | "wego" | "gavel" | "dex";

export type ClusterProject = {
  name: string;
  href: string;
  note?: string;
};

export type Cluster = {
  slug: ClusterId;
  name: string;
  kicker: string;
  status: "LIVE" | "IN THE WORKSHOP";
  tone: "magenta" | "cyan" | "amber";
  summary: string;
  points: string[];
  href: string;
  hrefLabel: string;
  domain: string;
  projects: ClusterProject[];
};

export const CLUSTER_META: Record<ClusterId, { title: string; blurb: string }> = {
  play: {
    title: "Play",
    blurb: "A web desktop of free, open-source AI on our own EU hardware. You pay only for model usage.",
  },
  wego: {
    title: "Wego",
    blurb: "Zero-emission transport and charging data. Official registers turned into live dashboards.",
  },
  gavel: {
    title: "Gavel",
    blurb: "Auction data harvested, normalised and served as maps, filters and dossiers.",
  },
  dex: {
    title: "Dex",
    blurb: "Every card, every player, every record - one index per subject.",
  },
};

export const CLUSTERS: Cluster[] = [
  {
    slug: "play",
    name: "Play",
    kicker: "Open-source AI playground",
    status: "LIVE",
    tone: "amber",
    summary:
      "An Olares-style desktop of free and open-source software — but pure software, on LaserRaptor's own EU hardware. Chat, image generation and transcription run on our GPUs. The software stays free; the only bill is EU-hosted model usage. Uptime is measured and published from day one.",
    points: [
      "Free and open-source software, EU hardware",
      "Browser desktop with the apps pre-installed",
      "Public status page — we publish what we measure",
    ],
    // TODO: swap hrefs to play.laserraptor.eu / desk.laserraptor.eu once the Strato CNAMEs exist
    href: "https://play.laserraptorai.duckdns.org",
    hrefLabel: "play",
    domain: "play.laserraptor.eu",
    projects: [
      { name: "Remote desktop", href: "https://desk.laserraptorai.duckdns.org", note: "A Linux desktop in the browser" },
      { name: "Ask the Raptor", href: "https://laserraptor.eu", note: "AI chat on EU-hosted models" },
      { name: "EU model access", href: "https://broomy.laserraptor.eu", note: "OpenAI-compatible endpoint" },
      { name: "TubeHaus", href: "https://tube.laserraptor.eu", note: "Your own video library" },
      { name: "Nextcloud", href: "https://nextcloud.laserraptor.eu", note: "Files, calendar, contacts" },
      { name: "Live status", href: "https://status.laserraptorai.duckdns.org/status/play", note: "Published uptime for every app" },
    ],
  },
  {
    slug: "wego",
    name: "Wego",
    kicker: "Zero-emission & charging",
    status: "LIVE",
    tone: "cyan",
    summary:
      "Transport, charging and zero-emission data for the Netherlands and Europe. Official registers turned into live dashboards and monitors - the full Wego line, not one card.",
    points: [
      "6 live dashboards on the Wego portal",
      "Official CBS, NDW and ACEA sources",
      "Per-municipality and per-brand detail",
    ],
    href: "https://wegoze.duckdns.org",
    hrefLabel: "wegoze",
    domain: "wegoze.duckdns.org",
    projects: [
      { name: "Sportlaadpalen", href: "https://wegoze.duckdns.org/dashboards/sportlaadpalen/", note: "Charging vs sports locations" },
      { name: "Faillissementen wegvervoer", href: "https://wegoze.duckdns.org/dashboards/faillissementen/", note: "SBI 49 bankruptcies vs diesel" },
      { name: "Vrachtwagenheffing Netwerk", href: "https://wegoze.duckdns.org/dashboards/vrachtwagenheffing/", note: "Truck toll network" },
      { name: "Laadpalenviewer", href: "https://wegoze.duckdns.org/dashboards/laadpalen/", note: "Charge points map" },
      { name: "AanZET ZE-truck Prijstracker", href: "https://wegoze.duckdns.org/dashboards/aanzet/", note: "Zero-emission truck prices" },
      { name: "ZE-truck groei", href: "https://wegoze.duckdns.org/dashboards/ze-trucks/", note: "EU truck electrification" },
      { name: "DepotCharge", href: "https://wego.laserraptor.eu/projects/depotcharge", note: "Depot charging monitor" },
      { name: "Battery Strategy", href: "https://wego.laserraptor.eu/projects/batterystrategy", note: "Dutch battery ecosystem" },
    ],
  },
  {
    slug: "gavel",
    name: "Gavel",
    kicker: "Auction engine",
    status: "LIVE",
    tone: "magenta",
    summary:
      "Official auction data harvested, normalised and served as maps, filters and dossiers. Realty is the first live portal on EU foreclosure data; Hardware Gavel follows the same standard.",
    points: [
      "Official court and auction sources",
      "One record per object, one price",
      "Map, list and dossier views over the same data",
    ],
    href: "https://realty.gavel.laserraptor.eu",
    hrefLabel: "realty.gavel",
    domain: "realty.gavel.laserraptor.eu",
    projects: [
      { name: "Realty", href: "https://realty.gavel.laserraptor.eu", note: "German foreclosure auctions" },
      { name: "Hardware Gavel", href: "https://hardware.gavel.laserraptor.eu", note: "PC, server and laptop auctions" },
      { name: "Gavel engine", href: "https://realty.gavel.laserraptor.eu", note: "The platform under the line" },
    ],
  },
  {
    slug: "dex",
    name: "Dex",
    kicker: "Card & player indexes",
    status: "LIVE",
    tone: "cyan",
    summary:
      "Every Pokemon card, every footballer, every rugby player - one record per subject, one index, one standard. Web and Android.",
    points: [
      "Every card and player, every language",
      "Live market prices",
      "Web + Android",
    ],
    href: "https://poke.dex.laserraptor.eu",
    hrefLabel: "poke.dex",
    domain: "poke.dex.laserraptor.eu",
    projects: [
      { name: "Pokédex / Carddex", href: "https://poke.dex.laserraptor.eu", note: "Every Pokémon card, every language" },
      { name: "Footballdex", href: "https://football.dex.laserraptor.eu", note: "Every footballer in the world" },
      { name: "Rugbydex", href: "https://rugby.dex.laserraptor.eu", note: "Every rugby player in the world" },
    ],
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
    title: "Free software, our hardware",
    body: "Play and every app in it are free and open source, running on our own EU hardware. Privacy by infrastructure, not by policy. The only bill is usage of EU-hosted AI models.",
  },
  {
    n: "04",
    title: "No dark patterns",
    body: "No fake urgency, no pre-ticked boxes, no newsletter trap. The exit is as easy as the entrance, and that is a design rule, not a courtesy.",
  },
];
