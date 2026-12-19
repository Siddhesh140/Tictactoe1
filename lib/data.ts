// Demo content for the BnS marketplace prototype. All companies are made up.
// Photos are the same set used on the first build.

export type Sector = "food" | "packaging" | "machining";
export type Kind = Sector | "wholesaler";

export const SECTOR_LABEL: Record<Kind, string> = {
  food: "Food",
  packaging: "Packaging",
  machining: "Machining",
  wholesaler: "Wholesaler",
};

const I = "/img";

export const SECTORS: { key: Sector; label: string; img: string; pos: string; line: string }[] = [
  { key: "food", label: "Food products", img: `${I}/food-line.webp`, pos: "50% 50%", line: "Snacks, sweets, spices, staples" },
  { key: "packaging", label: "Packaging", img: `${I}/packaging-pouch.webp`, pos: "55% 40%", line: "Pouches, cartons, trays, packing" },
  { key: "machining", label: "Machining", img: `${I}/machining-cnc.webp`, pos: "50% 55%", line: "Turned parts, castings, sheet metal" },
];

export const CATEGORIES: { label: string; img: string; sector: Sector }[] = [
  { label: "Namkeen", img: `${I}/p-snacks.webp`, sector: "food" },
  { label: "Sweets", img: `${I}/p-sweets.webp`, sector: "food" },
  { label: "Dry fruits", img: `${I}/p-almonds.webp`, sector: "food" },
  { label: "Dairy", img: `${I}/p-dairy.webp`, sector: "food" },
  { label: "Staples", img: `${I}/p-grains.webp`, sector: "food" },
  { label: "Spices", img: `${I}/p-spices.webp`, sector: "food" },
  { label: "Pickles", img: `${I}/p-pickles.webp`, sector: "food" },
  { label: "Biscuits", img: `${I}/p-biscuits.webp`, sector: "food" },
  { label: "Beverages", img: `${I}/p-juice.webp`, sector: "food" },
  { label: "Pouches", img: `${I}/packaging-pouch.webp`, sector: "packaging" },
  { label: "Turned parts", img: `${I}/p-cnc-shaft.webp`, sector: "machining" },
  { label: "Castings", img: `${I}/p-foundry-diecast.webp`, sector: "machining" },
  { label: "Gears", img: `${I}/p-cnc-gears.webp`, sector: "machining" },
  { label: "Sheet metal", img: `${I}/p-sheet-enclosure.webp`, sector: "machining" },
];

/* ── Stores ─────────────────────────────────────────────────────────── */
export type Store = {
  id: string;
  name: string;
  kind: Kind;
  what: string;
  city: string;
  owner: string;
  since: number;
  checks: string[];
  reply: string;
  rating: number;
  reviews: number;
  cover: string;
  about: string;
  followers: number;
};

export const STORES: Store[] = [
  { id: "annapurna", name: "Annapurna Snacks", kind: "food", what: "Snacks and namkeen", city: "Indore", owner: "Rakesh Jain", since: 2009, checks: ["GST", "FSSAI"], reply: "2 hrs", rating: 4.8, reviews: 64, cover: `${I}/p-snacks.webp`, about: "Family unit making sev, mixtures and chips since 2009. Two fryer lines, 3 tonnes a day. Private label on request.", followers: 1240 },
  { id: "sharma", name: "Sharma Precision Works", kind: "machining", what: "Turned parts", city: "Pune", owner: "Vikram Sharma", since: 2004, checks: ["GST"], reply: "1 hr", rating: 4.9, reviews: 51, cover: `${I}/card-machining.webp`, about: "14 CNC lathes and 3 VMCs in Bhosari MIDC. Shafts, bushes and flanges for pumps, valves and auto. Drawings to parts in 10 days.", followers: 860 },
  { id: "gtpack", name: "G T Pack Industries", kind: "packaging", what: "Pouches and laminates", city: "Daman", owner: "Gaurav Thakkar", since: 2012, checks: ["GST"], reply: "3 hrs", rating: 4.7, reviews: 38, cover: `${I}/packaging-pouch.webp`, about: "Rotogravure printed pouches, 3 and 4 layer. Stand-up, zip and window. Minimum run 5,000 pieces.", followers: 712 },
  { id: "malabar", name: "Malabar Spice Mills", kind: "food", what: "Spices and masalas", city: "Kochi", owner: "Anita Varghese", since: 1998, checks: ["GST", "FSSAI"], reply: "4 hrs", rating: 4.8, reviews: 72, cover: `${I}/trip-fmcg-spices.webp`, about: "Whole and ground spices from Idukki and Wayanad. Steam sterilised. Bulk and retail packs.", followers: 1530 },
  { id: "ganesh", name: "Shree Ganesh Traders", kind: "wholesaler", what: "Stocks snacks and spices", city: "Pune", owner: "Sunil Patil", since: 2001, checks: ["GST"], reply: "1 hr", rating: 4.6, reviews: 22, cover: `${I}/card-wholesaler.webp`, about: "Supplies 300 kirana and modern trade counters across Pune. Buys namkeen, spices and sweets every week.", followers: 410 },
  { id: "rao", name: "Rao Castings", kind: "machining", what: "Castings and sheet metal", city: "Kolhapur", owner: "Prakash Rao", since: 1995, checks: ["GST"], reply: "5 hrs", rating: 4.7, reviews: 29, cover: `${I}/trip-machining-weld.webp`, about: "Grey iron, SG iron and aluminium die-cast. 1,200 tonnes a year. In-house machining and powder coating.", followers: 590 },
  { id: "gulmohar", name: "Gulmohar Sweets", kind: "food", what: "Sweets and mithai", city: "Jaipur", owner: "Meena Agarwal", since: 2011, checks: ["GST", "FSSAI"], reply: "2 hrs", rating: 4.9, reviews: 88, cover: `${I}/p-sweets.webp`, about: "Kaju katli, soan papdi and ghee sweets in gift boxes. Festive orders booked 6 weeks ahead.", followers: 2010 },
  { id: "kaveri", name: "Kaveri Polypack", kind: "packaging", what: "Trays and contract packing", city: "Bengaluru", owner: "Naveen Gowda", since: 2015, checks: ["Udyam"], reply: "3 hrs", rating: 4.6, reviews: 19, cover: `${I}/trip-fmcg-packing.webp`, about: "PET clamshells, trays and a pouch filling line for snack and dry fruit brands.", followers: 330 },
  { id: "nova", name: "Nova Tools", kind: "machining", what: "Milled parts and gears", city: "Rajkot", owner: "Hitesh Mehta", since: 2008, checks: ["GST"], reply: "2 hrs", rating: 4.8, reviews: 44, cover: `${I}/trip-all-machined.webp`, about: "VMC and HMC shop. Manifold blocks, gears and fixtures. CMM report with every batch.", followers: 780 },
  { id: "konkan", name: "Konkan Pickle House", kind: "food", what: "Pickles and sherbets", city: "Ratnagiri", owner: "Sneha Joshi", since: 2006, checks: ["GST", "FSSAI"], reply: "6 hrs", rating: 4.7, reviews: 41, cover: `${I}/p-pickles.webp`, about: "Mango, lime and mixed pickles. Kokum and mango sherbet. Glass and PET jars.", followers: 920 },
  { id: "vidarbha", name: "Vidarbha Wholesale Mart", kind: "wholesaler", what: "Stocks sweets and dry fruits", city: "Nagpur", owner: "Amit Deshmukh", since: 2010, checks: ["GST"], reply: "2 hrs", rating: 4.5, reviews: 17, cover: `${I}/trip-all-snacks.webp`, about: "Dry fruits, sweets and gift packs for 180 shops in Vidarbha.", followers: 260 },
  { id: "deccan", name: "Deccan Bakers", kind: "food", what: "Bakery and biscuits", city: "Hyderabad", owner: "Farhan Ali", since: 2003, checks: ["GST", "FSSAI"], reply: "3 hrs", rating: 4.8, reviews: 57, cover: `${I}/p-biscuits.webp`, about: "Osmania, fruit and khara biscuits. 2 tunnel ovens. Supplies 40 distributors.", followers: 1110 },
];

export const storeById = (id: string) => STORES.find((s) => s.id === id)!;

/* ── Products ───────────────────────────────────────────────────────── */
export type Product = {
  id: string;
  sector: Sector;
  category: string;
  name: string;
  store: string;
  price: number | null;
  unit: string;
  moq: number;
  moqUnit: string;
  lead: string;
  img: string;
  isNew?: boolean;
  specs: [string, string][];
};

export const PRODUCTS: Product[] = [
  { id: "ratlami-sev", sector: "food", category: "Namkeen", name: "Ratlami sev", store: "annapurna", price: 590, unit: "carton", moq: 40, moqUnit: "cartons", lead: "5 days", img: `${I}/p-snacks.webp`, isNew: true, specs: [["Pack", "200 g x 30"], ["Shelf life", "4 months"], ["Oil", "Palmolein"], ["Private label", "Yes, from 200 cartons"]] },
  { id: "wheel-chips", sector: "food", category: "Namkeen", name: "Masala wheel chips, 200 g", store: "annapurna", price: 39, unit: "pack", moq: 100, moqUnit: "packs", lead: "4 days", img: `${I}/p-fried.webp`, isNew: true, specs: [["Pack", "200 g"], ["Shelf life", "3 months"], ["Flavours", "Masala, salted, pudina"]] },
  { id: "chilli-powder", sector: "food", category: "Spices", name: "Kashmiri chilli powder", store: "malabar", price: 380, unit: "kg", moq: 25, moqUnit: "kg", lead: "3 days", img: `${I}/p-spices.webp`, isNew: true, specs: [["Colour", "120 ASTA"], ["Pack", "1 kg, 5 kg, 25 kg"], ["Moisture", "Under 10%"]] },
  { id: "kaju-katli", sector: "food", category: "Sweets", name: "Kaju katli, 250 g box", store: "gulmohar", price: 210, unit: "box", moq: 50, moqUnit: "boxes", lead: "6 days", img: `${I}/p-sweets.webp`, isNew: true, specs: [["Pack", "250 g gift box"], ["Shelf life", "20 days"], ["Silver vark", "Optional"]] },
  { id: "white-butter", sector: "food", category: "Dairy", name: "Fresh white butter, 500 g", store: "annapurna", price: null, unit: "pc", moq: 300, moqUnit: "pcs", lead: "2 days", img: `${I}/p-dairy.webp`, specs: [["Pack", "500 g tub"], ["Storage", "Chilled"], ["Delivery", "Indore and Bhopal"]] },
  { id: "almonds", sector: "food", category: "Dry fruits", name: "Graded almonds, 27/30", store: "vidarbha", price: 720, unit: "kg", moq: 25, moqUnit: "kg", lead: "3 days", img: `${I}/p-almonds.webp`, specs: [["Grade", "27/30 count"], ["Origin", "California"], ["Pack", "10 kg carton"]] },
  { id: "osmania", sector: "food", category: "Biscuits", name: "Osmania biscuits, 400 g", store: "deccan", price: 1150, unit: "carton", moq: 30, moqUnit: "cartons", lead: "4 days", img: `${I}/p-biscuits.webp`, specs: [["Pack", "400 g x 24"], ["Shelf life", "5 months"]] },
  { id: "pickle", sector: "food", category: "Pickles", name: "Mixed vegetable pickle, 500 g", store: "konkan", price: 145, unit: "jar", moq: 60, moqUnit: "jars", lead: "5 days", img: `${I}/p-pickles.webp`, specs: [["Pack", "500 g PET jar"], ["Shelf life", "12 months"]] },
  { id: "sherbet", sector: "food", category: "Beverages", name: "Kokum sherbet, 750 ml", store: "konkan", price: 120, unit: "bottle", moq: 48, moqUnit: "bottles", lead: "5 days", img: `${I}/p-juice.webp`, specs: [["Pack", "750 ml glass"], ["Dilution", "1:4"]] },
  { id: "atta", sector: "food", category: "Staples", name: "Chakki atta, 10 kg bag", store: "ganesh", price: 36, unit: "kg", moq: 500, moqUnit: "kg", lead: "2 days", img: `${I}/p-grains.webp`, specs: [["Pack", "10 kg bag"], ["Wheat", "MP Sharbati"]] },
  { id: "snack-pouch", sector: "packaging", category: "Pouches", name: "Printed snack pouch, 3 layer", store: "gtpack", price: 3.8, unit: "pc", moq: 5000, moqUnit: "pcs", lead: "12 days", img: `${I}/packaging-pouch.webp`, isNew: true, specs: [["Layers", "PET / MET PET / PE"], ["Print", "Up to 8 colours"], ["Sizes", "50 g to 1 kg"]] },
  { id: "zip-pouch", sector: "packaging", category: "Pouches", name: "Kraft window pouch with zip", store: "gtpack", price: 4.9, unit: "pc", moq: 3000, moqUnit: "pcs", lead: "10 days", img: `${I}/who-packaging.webp`, specs: [["Material", "Kraft / PE"], ["Window", "Oval or full"]] },
  { id: "clamshell", sector: "packaging", category: "Trays", name: "Clear PET clamshell, 500 g", store: "kaveri", price: 6.5, unit: "pc", moq: 2000, moqUnit: "pcs", lead: "7 days", img: `${I}/trip-fmcg-packing.webp`, specs: [["Material", "APET, food grade"], ["Size", "180 x 120 x 60 mm"]] },
  { id: "packing-line", sector: "packaging", category: "Contract packing", name: "Pouch filling and sealing", store: "kaveri", price: null, unit: "kg", moq: 500, moqUnit: "kg", lead: "5 days", img: `${I}/free-packing-line.webp`, specs: [["Speed", "40 pouches a minute"], ["Range", "50 g to 2 kg"]] },
  { id: "en8-shaft", sector: "machining", category: "Turned parts", name: "EN8 shafts, turned and ground", store: "sharma", price: 420, unit: "pc", moq: 50, moqUnit: "pcs", lead: "10 days", img: `${I}/p-cnc-shaft.webp`, isNew: true, specs: [["Material", "EN8, EN19, EN24"], ["Diameter", "10 to 120 mm"], ["Tolerance", "h7"]] },
  { id: "bushes", sector: "machining", category: "Turned parts", name: "Phosphor bronze bushes", store: "sharma", price: 85, unit: "pc", moq: 200, moqUnit: "pcs", lead: "8 days", img: `${I}/p-cnc-bushing.webp`, specs: [["Material", "PB2"], ["Bore", "12 to 80 mm"]] },
  { id: "flanges", sector: "machining", category: "Turned parts", name: "SS304 weld neck flanges", store: "sharma", price: 640, unit: "pc", moq: 25, moqUnit: "pcs", lead: "12 days", img: `${I}/p-cnc-flange.webp`, specs: [["Standard", "ANSI B16.5"], ["Sizes", "1/2 to 6 inch"]] },
  { id: "manifold", sector: "machining", category: "Milled parts", name: "Hydraulic manifold block", store: "nova", price: 2400, unit: "pc", moq: 10, moqUnit: "pcs", lead: "14 days", img: `${I}/p-cnc-manifold.webp`, specs: [["Material", "Al 6061, EN8"], ["Report", "CMM with every batch"]] },
  { id: "gears", sector: "machining", category: "Gears", name: "Helical gears, case hardened", store: "nova", price: null, unit: "pc", moq: 50, moqUnit: "pcs", lead: "18 days", img: `${I}/p-cnc-gears.webp`, specs: [["Module", "1 to 6"], ["Hardness", "58 to 62 HRC"]] },
  { id: "swiss-pins", sector: "machining", category: "Turned parts", name: "Brass Swiss-turned pins", store: "sharma", price: 6, unit: "pc", moq: 5000, moqUnit: "pcs", lead: "9 days", img: `${I}/p-cnc-swiss.webp`, specs: [["Diameter", "1 to 12 mm"], ["Finish", "Nickel or tin"]] },
  { id: "diecast", sector: "machining", category: "Castings", name: "Aluminium die-cast housing", store: "rao", price: null, unit: "pc", moq: 200, moqUnit: "pcs", lead: "25 days", img: `${I}/p-foundry-diecast.webp`, specs: [["Alloy", "ADC12, LM6"], ["Weight", "0.2 to 8 kg"]] },
  { id: "enclosure", sector: "machining", category: "Sheet metal", name: "Powder-coated control panel", store: "rao", price: 7800, unit: "pc", moq: 5, moqUnit: "pcs", lead: "15 days", img: `${I}/p-sheet-enclosure.webp`, specs: [["Sheet", "CRCA 1.6 mm"], ["Rating", "IP55"]] },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

/* ── Requirements ───────────────────────────────────────────────────── */
export type Requirement = {
  id: string;
  sector: Sector;
  title: string;
  buyerType: string;
  city: string;
  qty: string;
  detail: string;
  deliverTo: string;
  daysLeft: number;
  budget: string;
  quotes: number;
  posted: string;
  img: string;
};

export const REQUIREMENTS: Requirement[] = [
  { id: "r1", sector: "food", title: "Namkeen range for 40 retail counters", buyerType: "Wholesaler", city: "Pune", qty: "200 cartons", detail: "200 g and 400 g packs. Sev, mixture and chana dal. Monthly repeat if the first lot sells.", deliverTo: "Pune", daysLeft: 6, budget: "₹1.2 lakh", quotes: 7, posted: "2 hrs ago", img: `${I}/p-snacks.webp` },
  { id: "r2", sector: "food", title: "Festive mithai boxes for Diwali", buyerType: "Wholesaler", city: "Nagpur", qty: "800 boxes", detail: "500 g and 1 kg boxes. Kaju katli and mixed sweets. Delivery 10 days before Diwali.", deliverTo: "Nagpur", daysLeft: 4, budget: "₹3.6 lakh", quotes: 12, posted: "5 hrs ago", img: `${I}/p-sweets.webp` },
  { id: "r3", sector: "packaging", title: "Printed pouches for roasted makhana", buyerType: "Food brand", city: "Indore", qty: "20,000 pcs", detail: "75 g and 150 g. Matte finish, zip lock, 6 colours. Artwork ready.", deliverTo: "Indore", daysLeft: 9, budget: "₹80,000", quotes: 4, posted: "Yesterday", img: `${I}/packaging-pouch.webp` },
  { id: "r4", sector: "machining", title: "EN24 shafts, 40 mm, turned and ground", buyerType: "Pump maker", city: "Kolhapur", qty: "500 pcs", detail: "Drawing attached. h6 on bearing seats. Hardened and tempered.", deliverTo: "Kolhapur", daysLeft: 7, budget: "₹2.1 lakh", quotes: 5, posted: "Yesterday", img: `${I}/p-cnc-shaft.webp` },
  { id: "r5", sector: "packaging", title: "Window cartons for dry fruit gift packs", buyerType: "Wholesaler", city: "Nagpur", qty: "3,000 pcs", detail: "250 g and 500 g. Gold foil logo. Rigid board.", deliverTo: "Nagpur", daysLeft: 10, budget: "₹45,000", quotes: 3, posted: "2 days ago", img: `${I}/trip-fmcg-packing.webp` },
  { id: "r6", sector: "machining", title: "Grey iron pump housings, FG260", buyerType: "Valve maker", city: "Rajkot", qty: "300 pcs", detail: "Pattern available. Rough machined. Pressure test at 10 bar.", deliverTo: "Rajkot", daysLeft: 12, budget: "₹4.5 lakh", quotes: 2, posted: "3 days ago", img: `${I}/trip-machining-weld.webp` },
  { id: "r7", sector: "food", title: "Turmeric powder, 5 kg bags", buyerType: "Hotel chain", city: "Goa", qty: "600 kg", detail: "Curcumin 3% or more. Lab report needed. Quarterly order.", deliverTo: "Panaji", daysLeft: 8, budget: "₹1.1 lakh", quotes: 6, posted: "3 days ago", img: `${I}/p-spices.webp` },
  { id: "r8", sector: "machining", title: "Brass inserts for plastic moulding", buyerType: "Appliance maker", city: "Noida", qty: "50,000 pcs", detail: "M4 and M5 knurled. CZ121. Samples first.", deliverTo: "Noida", daysLeft: 14, budget: "₹1.5 lakh", quotes: 3, posted: "4 days ago", img: `${I}/p-cnc-swiss.webp` },
];

export const reqById = (id: string) => REQUIREMENTS.find((r) => r.id === id);

/* ── Socials ────────────────────────────────────────────────────────── */
export type Person = { id: string; name: string; role: string; store?: string; city: string; tone: Kind };

export const PEOPLE: Person[] = [
  { id: "rakesh", name: "Rakesh Jain", role: "Owner", store: "annapurna", city: "Indore", tone: "food" },
  { id: "vikram", name: "Vikram Sharma", role: "Owner", store: "sharma", city: "Pune", tone: "machining" },
  { id: "anita", name: "Anita Varghese", role: "Director", store: "malabar", city: "Kochi", tone: "food" },
  { id: "gaurav", name: "Gaurav Thakkar", role: "Owner", store: "gtpack", city: "Daman", tone: "packaging" },
  { id: "meena", name: "Meena Agarwal", role: "Founder", store: "gulmohar", city: "Jaipur", tone: "food" },
  { id: "sunil", name: "Sunil Patil", role: "Buyer", store: "ganesh", city: "Pune", tone: "wholesaler" },
  { id: "hitesh", name: "Hitesh Mehta", role: "Owner", store: "nova", city: "Rajkot", tone: "machining" },
  { id: "sneha", name: "Sneha Joshi", role: "Owner", store: "konkan", city: "Ratnagiri", tone: "food" },
  { id: "prakash", name: "Prakash Rao", role: "MD", store: "rao", city: "Kolhapur", tone: "machining" },
  { id: "naveen", name: "Naveen Gowda", role: "Owner", store: "kaveri", city: "Bengaluru", tone: "packaging" },
  { id: "farhan", name: "Farhan Ali", role: "Partner", store: "deccan", city: "Hyderabad", tone: "food" },
  { id: "amit", name: "Amit Deshmukh", role: "Buyer", store: "vidarbha", city: "Nagpur", tone: "wholesaler" },
];

export const personById = (id: string) => PEOPLE.find((p) => p.id === id)!;
export const personForStore = (storeId: string) => PEOPLE.find((p) => p.store === storeId);

export type Story = { id: string; person: string; img: string; caption: string; time: string };

export const STORIES: Story[] = [
  { id: "st1", person: "vikram", img: `${I}/machining-cnc.webp`, caption: "Third VMC is in. Booking 120 more machine hours a week.", time: "1h" },
  { id: "st2", person: "meena", img: `${I}/p-sweets.webp`, caption: "Diwali boxes are on the line. 4,000 out this week.", time: "2h" },
  { id: "st3", person: "gaurav", img: `${I}/packaging-pouch.webp`, caption: "New matte zip pouch samples. Ask for a free pack.", time: "3h" },
  { id: "st4", person: "anita", img: `${I}/trip-fmcg-spices.webp`, caption: "Fresh Idukki pepper arrived. 5 tonnes in stock.", time: "5h" },
  { id: "st5", person: "prakash", img: `${I}/trip-machining-weld.webp`, caption: "Pouring SG iron for a valve order. 300 housings by Friday.", time: "6h" },
  { id: "st6", person: "naveen", img: `${I}/free-packing-line.webp`, caption: "Second filling line running from today.", time: "8h" },
  { id: "st7", person: "rakesh", img: `${I}/free-snacks.webp`, caption: "Trying a pudina sev. Who wants samples?", time: "9h" },
];

type PostBase = { id: string; person: string; time: string; text: string; likes: number; comments: number; community?: string };
export type Post =
  | (PostBase & { kind: "photo"; img: string })
  | (PostBase & { kind: "text" })
  | (PostBase & { kind: "poll"; options: { label: string; votes: number }[] })
  | (PostBase & { kind: "product"; product: string })
  | (PostBase & { kind: "requirement"; requirement: string });

export const POSTS: Post[] = [
  { id: "po1", kind: "photo", person: "vikram", time: "1h", text: "Third VMC landed today. Lead time on manifold blocks drops from 14 days to 9.", img: `${I}/machining-cnc.webp`, likes: 128, comments: 24, community: "cnc" },
  { id: "po2", kind: "requirement", person: "sunil", time: "2h", text: "Need a namkeen maker for 40 of our counters. Repeat order every month if it sells.", requirement: "r1", likes: 41, comments: 17, community: "food" },
  { id: "po3", kind: "poll", person: "meena", time: "3h", text: "When do you start booking Diwali orders?", options: [{ label: "8 weeks before", votes: 46 }, { label: "6 weeks before", votes: 81 }, { label: "4 weeks before", votes: 37 }, { label: "Walk-ins only", votes: 9 }], likes: 63, comments: 31, community: "food" },
  { id: "po4", kind: "product", person: "gaurav", time: "4h", text: "Our 3 layer snack pouch is now ₹3.80 at 5,000 pieces. 8 colour print included.", product: "snack-pouch", likes: 52, comments: 9, community: "packaging" },
  { id: "po5", kind: "photo", person: "anita", time: "6h", text: "Fresh pepper from Idukki. 5 tonnes cleaned and graded. Samples go out tomorrow.", img: `${I}/trip-fmcg-spices.webp`, likes: 96, comments: 14, community: "food" },
  { id: "po6", kind: "text", person: "hitesh", time: "8h", text: "Steel went up ₹4 a kg this week. If you quote a fixed price for 90 days, add a clause. Learnt it the hard way.", likes: 214, comments: 58, community: "cnc" },
  { id: "po7", kind: "product", person: "rakesh", time: "10h", text: "Ratlami sev, fresh every morning. Private label from 200 cartons.", product: "ratlami-sev", likes: 77, comments: 12, community: "food" },
  { id: "po8", kind: "photo", person: "prakash", time: "1d", text: "Pouring SG iron for a valve order. 300 housings ship Friday.", img: `${I}/trip-machining-weld.webp`, likes: 143, comments: 21, community: "cnc" },
  { id: "po9", kind: "requirement", person: "amit", time: "1d", text: "Looking for rigid cartons for dry fruit gift packs. Gold foil logo.", requirement: "r5", likes: 22, comments: 6, community: "packaging" },
];

export const COMMUNITIES = [
  { id: "food", name: "Food makers", members: 4820, img: `${I}/who-food.webp`, line: "FSSAI, packing, festive demand" },
  { id: "packaging", name: "Packaging", members: 1960, img: `${I}/who-packaging.webp`, line: "Films, print, cartons, prices" },
  { id: "cnc", name: "CNC and machining", members: 3410, img: `${I}/who-machining.webp`, line: "Machines, tooling, steel prices" },
  { id: "wholesale", name: "Wholesalers", members: 2270, img: `${I}/who-wholesale.webp`, line: "What sells, margins, new makers" },
];

/* ── Messages (seeded) ──────────────────────────────────────────────── */
export type Msg =
  | { id: string; from: "me" | "them"; type: "text"; text: string; time: string }
  | { id: string; from: "me" | "them"; type: "quote"; price: number; qty: number; unit: string; lead: string; status: "open" | "accepted" | "revise"; time: string }
  | { id: string; from: "me" | "them"; type: "meeting"; slots: string[]; picked?: string; time: string };

export type Thread = { id: string; store: string; product?: string; requirement?: string; unread: number; msgs: Msg[] };

export const SEED_THREADS: Thread[] = [
  {
    id: "t-sharma", store: "sharma", product: "en8-shaft", unread: 1,
    msgs: [
      { id: "m1", from: "me", type: "text", text: "Need 200 EN8 shafts, 32 mm, as per drawing. Can you do h7?", time: "10:02" },
      { id: "m2", from: "them", type: "text", text: "Yes, h7 is fine. Ground finish. Sending a quote now.", time: "10:20" },
      { id: "m3", from: "them", type: "quote", price: 398, qty: 200, unit: "pc", lead: "10 days", status: "open", time: "10:21" },
    ],
  },
  {
    id: "t-gtpack", store: "gtpack", product: "snack-pouch", unread: 0,
    msgs: [
      { id: "m1", from: "me", type: "text", text: "Can you print 6 colours on 100 g pouches?", time: "Mon" },
      { id: "m2", from: "them", type: "text", text: "Yes. Let us get on a call and go over the artwork.", time: "Mon" },
      { id: "m3", from: "them", type: "meeting", slots: ["Thu 11:00", "Thu 16:00", "Fri 12:30"], time: "Mon" },
    ],
  },
  {
    id: "t-gulmohar", store: "gulmohar", product: "kaju-katli", unread: 0,
    msgs: [
      { id: "m1", from: "me", type: "text", text: "Price for 300 boxes with our logo on the sleeve?", time: "Sat" },
      { id: "m2", from: "them", type: "text", text: "₹205 a box with the sleeve. Delivery in 6 days.", time: "Sat" },
    ],
  },
];

/* ── Membership ─────────────────────────────────────────────────────── */
export const PLANS = [
  { id: "starter", name: "BnS Starter", price: 40000, term: "1 year", per: "₹3,333 a month", points: ["Quote on every requirement", "See who posted each requirement", "Featured on your category page", "Unlimited products"], best: false },
  { id: "one", name: "BnS One", price: 50000, term: "4 years", per: "₹1,042 a month", points: ["Everything in Starter", "4 years for the price of 1.25", "Top of search in your city", "Priority checks and support"], best: true },
];

export const FAQ = [
  { q: "Does BnS take a commission?", a: "No. Price, payment and delivery are agreed between you and the seller. BnS takes 0%." },
  { q: "How do you check sellers?", a: "Every company gives its GST or Udyam number. Food makers also give FSSAI. The BnS team checks them within a working day." },
  { q: "What is free?", a: "Browsing, enquiries, messages, posting requirements, Socials and listing products. Quoting on requirements needs membership." },
  { q: "Are wholesalers shown as makers?", a: "Never. A wholesaler always carries a Wholesaler tag, so you know who made the product." },
];

export const PHOTO_CHOICES = [
  `${I}/p-snacks.webp`, `${I}/p-spices.webp`, `${I}/p-sweets.webp`, `${I}/p-pickles.webp`,
  `${I}/packaging-pouch.webp`, `${I}/p-cnc-shaft.webp`, `${I}/p-cnc-flange.webp`, `${I}/p-foundry-diecast.webp`,
];

export const HERO_PHOTO = `${I}/hero-machining-workshop.webp`;
export const SELL_PHOTOS: { key: Sector; label: string; img: string }[] = [
  { key: "food", label: "Food", img: `${I}/free-snacks.webp` },
  { key: "packaging", label: "Packaging", img: `${I}/free-packing-line.webp` },
  { key: "machining", label: "Machining", img: `${I}/free-cnc.webp` },
];

export function inr(n: number) {
  return `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}
export function priceLabel(p: Product) {
  return p.price === null ? "Price on quote" : `${inr(p.price)} / ${p.unit}`;
}
export function initials(name: string) {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("");
}
