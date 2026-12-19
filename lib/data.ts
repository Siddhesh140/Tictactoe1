// All words and photos on the landing page. Copy follows the live BnS site
// (bnscommunity.in) and its repo config; plain words, no dashes.

export type Sector = "food" | "packaging" | "machining";

export const SECTOR_LABEL: Record<Sector, string> = {
  food: "Food",
  packaging: "Packaging",
  machining: "Machining",
};

const I = "/img";

export const NAV = [
  { label: "Products", what: "The full catalog from checked makers, with filters for sector, price and minimum order." },
  { label: "Requirements", what: "Open requirements from wholesalers, brands and factories. Read every one free." },
  { label: "Makers", what: "Every checked food maker, packaging maker and manufacturer, with their storefronts." },
  { label: "Socials", what: "The BnS feed, where makers post updates, photos and questions." },
  { label: "Pricing", what: "What is free on BnS and what membership adds." },
];

export const HERO = {
  eyebrow: "India's market for checked makers",
  title: "Where makers meet buyers.",
  title2: "Food, packaging, machining.",
  lead: "Buy straight from checked Indian makers. Or list what you make and answer real orders.",
  note: "₹0 to list. 0% commission on every order.",
  photos: [
    { key: "food", src: `${I}/food-line.webp`, label: "Food products", pos: "50% 50%" },
    { key: "packaging", src: `${I}/packaging-pouch.webp`, label: "Packaging", pos: "55% 40%" },
    { key: "machining", src: `${I}/machining-cnc.webp`, label: "Machining", pos: "50% 55%" },
  ],
};

export const CATEGORIES = [
  { label: "Snacks and namkeen", img: `${I}/p-snacks.webp` },
  { label: "Sweets", img: `${I}/p-sweets.webp` },
  { label: "Dry fruits", img: `${I}/p-almonds.webp` },
  { label: "Dairy", img: `${I}/p-dairy.webp` },
  { label: "Staples", img: `${I}/p-grains.webp` },
  { label: "Spices", img: `${I}/p-spices.webp` },
  { label: "Pickles", img: `${I}/p-pickles.webp` },
  { label: "Biscuits", img: `${I}/p-biscuits.webp` },
  { label: "Beverages", img: `${I}/p-juice.webp` },
  { label: "Turned parts", img: `${I}/p-cnc-shaft.webp` },
];

export type Product = {
  id: string;
  sector: Sector;
  category: string;
  name: string;
  seller: string;
  price: number | null;
  unit: string;
  min: string;
  img: string;
};

export const NEW_ON_BNS: Product[] = [
  { id: "n1", sector: "food", category: "Dairy", name: "Fresh white butter, 500 g", seller: "Gir Dairy Farms", price: null, unit: "pc", min: "Min 300 pcs", img: `${I}/p-dairy.webp` },
  { id: "n2", sector: "food", category: "Snacks and namkeen", name: "Masala wheel chips, 200 g", seller: "Saurashtra Farsan", price: 39, unit: "pc", min: "Min 100 pcs", img: `${I}/p-fried.webp` },
  { id: "n3", sector: "packaging", category: "Pouches", name: "Matte stand-up pouch with zip", seller: "G T Pack Industries", price: 5.2, unit: "pc", min: "Min 1,000 pcs", img: `${I}/who-packaging.webp` },
  { id: "n4", sector: "food", category: "Snacks and namkeen", name: "Ratlami sev", seller: "Annapurna Snacks", price: 590, unit: "carton", min: "Min 40 cartons", img: `${I}/p-snacks.webp` },
  { id: "n5", sector: "machining", category: "Turned parts", name: "EN8 shafts, turned and ground", seller: "Sharma Precision Works", price: 420, unit: "pc", min: "Min 50 pcs", img: `${I}/p-cnc-shaft.webp` },
  { id: "n6", sector: "food", category: "Spices", name: "Kashmiri chilli powder", seller: "Malabar Spice Mills", price: 380, unit: "kg", min: "Min 25 kg", img: `${I}/p-spices.webp` },
  { id: "n7", sector: "machining", category: "Castings", name: "Aluminium die-cast housing", seller: "Rao Castings", price: null, unit: "pc", min: "Min 200 pcs", img: `${I}/p-foundry-diecast.webp` },
  { id: "n8", sector: "food", category: "Sweets", name: "Kaju katli, 250 g box", seller: "Gulmohar Sweets", price: 210, unit: "box", min: "Min 50 boxes", img: `${I}/p-sweets.webp` },
];

export const RECOMMENDS: Record<Sector, { all: string; items: Product[] }> = {
  food: {
    all: "See all food",
    items: [
      { id: "f1", sector: "food", category: "Beverages", name: "Kokum and mango sherbet, 750 ml", seller: "Konkan Pickle House", price: 120, unit: "bottle", min: "Min 48 bottles", img: `${I}/p-juice.webp` },
      { id: "f2", sector: "food", category: "Pickles and chutneys", name: "Mixed vegetable pickle, 500 g", seller: "Konkan Pickle House", price: 145, unit: "jar", min: "Min 60 jars", img: `${I}/p-pickles.webp` },
      { id: "f3", sector: "food", category: "Dry fruits", name: "Graded almonds", seller: "Saurashtra Farsan", price: 720, unit: "kg", min: "Min 25 kg", img: `${I}/p-almonds.webp` },
      { id: "f4", sector: "food", category: "Bakery and biscuits", name: "Osmania biscuits, 400 g", seller: "Deccan Bakers", price: 1150, unit: "carton", min: "Min 30 cartons", img: `${I}/p-biscuits.webp` },
      { id: "f5", sector: "food", category: "Staples", name: "Chakki atta, 10 kg bag", seller: "Punjab Staples Co", price: 36, unit: "kg", min: "Min 500 kg", img: `${I}/p-grains.webp` },
      { id: "f6", sector: "food", category: "Snacks and namkeen", name: "Farsan platter mix", seller: "Saurashtra Farsan", price: 640, unit: "carton", min: "Min 40 cartons", img: `${I}/p-fried.webp` },
    ],
  },
  packaging: {
    all: "See all packaging",
    items: [
      { id: "k1", sector: "packaging", category: "Pouches", name: "Printed snack pouch, 3 layer", seller: "G T Pack Industries", price: 3.8, unit: "pc", min: "Min 5,000 pcs", img: `${I}/packaging-pouch.webp` },
      { id: "k2", sector: "packaging", category: "Trays and boxes", name: "Clear PET clamshell, 500 g", seller: "Kaveri Polypack", price: 6.5, unit: "pc", min: "Min 2,000 pcs", img: `${I}/trip-fmcg-packing.webp` },
      { id: "k3", sector: "packaging", category: "Contract packing", name: "Pouch filling and sealing line", seller: "Kaveri Polypack", price: null, unit: "kg", min: "Min 500 kg", img: `${I}/free-packing-line.webp` },
      { id: "k4", sector: "packaging", category: "Pouches", name: "Kraft window pouch with zip", seller: "G T Pack Industries", price: 4.9, unit: "pc", min: "Min 3,000 pcs", img: `${I}/who-packaging.webp` },
    ],
  },
  machining: {
    all: "See all parts",
    items: [
      { id: "m1", sector: "machining", category: "Turned parts", name: "Phosphor bronze bushes", seller: "Sharma Precision Works", price: 85, unit: "pc", min: "Min 200 pcs", img: `${I}/p-cnc-bushing.webp` },
      { id: "m2", sector: "machining", category: "Milled parts", name: "Hydraulic manifold block, VMC", seller: "Nova Tools", price: 2400, unit: "pc", min: "Min 10 pcs", img: `${I}/p-cnc-manifold.webp` },
      { id: "m3", sector: "machining", category: "Turned parts", name: "SS304 weld neck flanges", seller: "Sharma Precision Works", price: 640, unit: "pc", min: "Min 25 pcs", img: `${I}/p-cnc-flange.webp` },
      { id: "m4", sector: "machining", category: "Gears", name: "Helical gears, case hardened", seller: "Nova Tools", price: null, unit: "pc", min: "Min 50 pcs", img: `${I}/p-cnc-gears.webp` },
      { id: "m5", sector: "machining", category: "Small precision parts", name: "Brass Swiss-turned pins", seller: "Sharma Precision Works", price: 6, unit: "pc", min: "Min 5,000 pcs", img: `${I}/p-cnc-swiss.webp` },
      { id: "m6", sector: "machining", category: "Sheet metal", name: "Powder-coated control enclosure", seller: "Rao Castings", price: 7800, unit: "pc", min: "Min 5 pcs", img: `${I}/p-sheet-enclosure.webp` },
    ],
  },
};

export const WHO = [
  { label: "Food makers", img: `${I}/who-food.webp`, what: "Food makers with FSSAI and GST checked." },
  { label: "Packaging makers", img: `${I}/who-packaging.webp`, what: "Pouches, cartons, bottles and labels, from makers with GST or Udyam checked." },
  { label: "Manufacturers", img: `${I}/who-machining.webp`, what: "CNC, castings, sheet metal and machines, from units with GST or Udyam checked." },
  { label: "Wholesalers", img: `${I}/who-wholesale.webp`, what: "Wholesalers and distributors who buy on BnS. Always shown as wholesalers." },
];

export const FREE = {
  kicker: "For makers and wholesalers",
  title: "List your products for free.",
  lead: "List all your products free. Buyers message you directly, and you keep every rupee of the order.",
  facts: [
    { value: "₹0", label: "to list your products" },
    { value: "0%", label: "commission" },
    { value: "1 day", label: "to get checked" },
  ],
  hint: "Takes about 5 minutes. Have your GST or Udyam number ready.",
  photos: [
    { key: "food" as Sector, label: "Food", img: `${I}/free-snacks.webp` },
    { key: "packaging" as Sector, label: "Packaging", img: `${I}/free-packing-line.webp` },
    { key: "machining" as Sector, label: "Machining", img: `${I}/free-cnc.webp` },
  ],
};

export type Rfq = {
  id: string;
  sector: Sector;
  title: string;
  buyer: string;
  qty: string;
  packs: string;
  to: string;
  daysLeft: number;
  worth: string;
};

export const RFQS: Rfq[] = [
  { id: "r1", sector: "food", title: "Namkeen range for 40 retail counters", buyer: "Wholesaler in Pune", qty: "200 cartons", packs: "200 g and 400 g", to: "Pune and Pimpri-Chinchwad", daysLeft: 6, worth: "₹1.2 lakh" },
  { id: "r2", sector: "food", title: "Festive mithai boxes for Diwali", buyer: "Wholesaler in Nagpur", qty: "800 boxes", packs: "500 g and 1 kg", to: "Nagpur", daysLeft: 4, worth: "₹3.6 lakh" },
  { id: "r3", sector: "packaging", title: "Printed pouches for roasted makhana", buyer: "Food brand in Indore", qty: "20,000 pcs", packs: "75 g and 150 g", to: "Indore", daysLeft: 9, worth: "₹80,000" },
  { id: "r4", sector: "packaging", title: "Window cartons for dry fruit gift packs", buyer: "Wholesaler in Nagpur", qty: "3,000 pcs", packs: "250 g and 500 g", to: "Nagpur and Wardha", daysLeft: 10, worth: "₹45,000" },
  { id: "r5", sector: "machining", title: "EN24 shafts, 40 mm, turned and ground", buyer: "Pump maker in Kolhapur", qty: "500 pcs", packs: "Drawing attached", to: "Kolhapur", daysLeft: 7, worth: "₹2.1 lakh" },
  { id: "r6", sector: "machining", title: "Grey iron pump housings, FG260", buyer: "Valve maker in Rajkot", qty: "300 pcs", packs: "Drawing attached", to: "Rajkot", daysLeft: 12, worth: "₹4.5 lakh" },
];

export type Store = {
  id: string;
  name: string;
  kind: Sector | "wholesaler";
  what: string;
  city: string;
  checks: string[];
  products: number;
  cover: string;
};

export const STOREFRONTS: Store[] = [
  { id: "s1", name: "Annapurna Snacks", kind: "food", what: "Snacks and namkeen", city: "Indore", checks: ["FSSAI checked", "GST checked"], products: 12, cover: `${I}/p-snacks.webp` },
  { id: "s2", name: "Sharma Precision Works", kind: "machining", what: "Turned parts", city: "Pune", checks: ["GST checked"], products: 24, cover: `${I}/card-machining.webp` },
  { id: "s3", name: "G T Pack Industries", kind: "packaging", what: "Pouches and laminates", city: "Daman", checks: ["GST checked"], products: 9, cover: `${I}/packaging-pouch.webp` },
  { id: "s4", name: "Malabar Spice Mills", kind: "food", what: "Spices and masalas", city: "Kochi", checks: ["FSSAI checked", "GST checked"], products: 15, cover: `${I}/trip-fmcg-spices.webp` },
  { id: "s5", name: "Shree Ganesh Traders", kind: "wholesaler", what: "Stocks snacks, spices", city: "Pune", checks: ["GST checked"], products: 0, cover: `${I}/card-wholesaler.webp` },
  { id: "s6", name: "Rao Castings", kind: "machining", what: "Grey iron and SG iron castings", city: "Kolhapur", checks: ["GST checked"], products: 18, cover: `${I}/trip-machining-weld.webp` },
  { id: "s7", name: "Gulmohar Sweets", kind: "food", what: "Sweets and mithai", city: "Jaipur", checks: ["FSSAI checked", "GST checked"], products: 8, cover: `${I}/p-sweets.webp` },
  { id: "s8", name: "Kaveri Polypack", kind: "packaging", what: "Trays, clamshells and contract packing", city: "Bengaluru", checks: ["Udyam checked"], products: 11, cover: `${I}/trip-fmcg-packing.webp` },
  { id: "s9", name: "Nova Tools", kind: "machining", what: "Milled parts and fixtures", city: "Rajkot", checks: ["GST checked"], products: 31, cover: `${I}/trip-all-machined.webp` },
  { id: "s10", name: "Konkan Pickle House", kind: "food", what: "Pickles and chutneys", city: "Pune", checks: ["FSSAI checked", "GST checked"], products: 6, cover: `${I}/p-pickles.webp` },
  { id: "s11", name: "Vidarbha Wholesale Mart", kind: "wholesaler", what: "Stocks sweets, dry fruits", city: "Nagpur", checks: ["GST checked"], products: 0, cover: `${I}/trip-all-snacks.webp` },
  { id: "s12", name: "Deccan Bakers", kind: "food", what: "Bakery and biscuits", city: "Hyderabad", checks: ["FSSAI checked", "GST checked"], products: 7, cover: `${I}/p-biscuits.webp` },
];

export const CHECKS = {
  title: "Every seller is checked before they sell.",
  lead: "You should know exactly who you are buying from.",
  rows: [
    "GST or Udyam registration verified",
    "FSSAI licence checked for food makers",
    "Wholesalers shown as wholesalers, never as makers",
    "Who posted a requirement shown to paid members",
  ],
};

export const FAQ = [
  { q: "What is BnS?", a: "A market where food makers, food packaging makers and machining manufacturers sell to the companies that buy from them: wholesalers, brands and other manufacturers. Every seller is checked first." },
  { q: "Who can sell here?", a: "Food makers (GST or Udyam, plus FSSAI), food packaging makers (GST or Udyam) and machining manufacturers (GST, or Udyam). Wholesalers buy on BnS." },
  { q: "Is it free?", a: "Joining, browsing, posting requirements and messaging are free. Listing products is free too. Quoting on requirements needs BnS membership. Wholesalers are free, always." },
  { q: "Does BnS take a commission on orders?", a: "No. Price, payment and delivery are agreed directly between buyer and seller." },
  { q: "How do you check sellers?", a: "Each company gives its GST or Udyam number, and food makers their FSSAI number. The BnS team checks them within a working day before the company can sell." },
];

export const READY = {
  title: "Ready to start?",
  sub: "Join free. It takes a minute.",
  photo: `${I}/hero-machining-workshop.webp`,
};

export const FOOTER = {
  line: "Buy straight from Indian manufacturers. Every seller is GST or Udyam verified, with no traders in between.",
  columns: [
    { title: "Market", links: ["All products", "Makers", "Storefronts", "Requirements board", "Post a requirement"] },
    { title: "Selling", links: ["Seller hub", "List a product", "How selling works", "Pricing"] },
    { title: "Community", links: ["Feed", "Communities", "Newsletter"] },
    { title: "Company", links: ["About", "Contact", "Grievance"] },
  ],
  legal: ["Privacy", "Terms", "Refunds", "Shipping", "Cookies"],
};

export function formatPrice(p: number | null) {
  if (p === null) return null;
  return `₹${p.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
}
