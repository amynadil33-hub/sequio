// Central data layer for Sequoia Holdings.
// This models the shape of the eventual Supabase catalogue so the UI can be
// swapped to live data later without changing components. All prices are in MVR.

export type Category = {
  slug: string
  name: string
  description: string
  order: number
  hidden: boolean
}

export type Specification = {
  label: string
  value: string
}

export type PromotionType =
  | "Daily Deal"
  | "Weekly Offer"
  | "Payday Sale"
  | "Flash Sale"
  | "Bundle Sale"
  | "Clearance Sale"
  | "Ramadan Sale"
  | "Eid Sale"

export type Product = {
  slug: string
  name: string
  category: string // category slug
  brand: string
  model: string
  sku: string
  price: number
  comparePrice?: number
  priceOnRequest?: boolean
  inStock: boolean
  stock: number
  featured?: boolean
  bestSeller?: boolean
  newArrival?: boolean
  shortDescription: string
  description: string
  specifications: Specification[]
  warranty: string
  images: string[]
}

export type Promotion = {
  id: string
  title: string
  type: PromotionType
  discountPercent: number
  productSlugs: string[]
  startsAt: string
  endsAt: string
  countdown: boolean
  showOnHome: boolean
  active: boolean
}

export const siteSettings = {
  companyName: "Sequoia Holdings",
  tagline: "Fitness & Wellness Equipment — Maldives",
  logo: "/sequoia-logo.png",
  phone: "+960 723 7377",
  phoneRaw: "+9607237377",
  whatsapp: "9607237377", // international format, no +, for wa.me links
  viber: "+960 723 7377",
  email: "inbox@sequoia.mv",
  address: "Malé, Republic of Maldives",
  openingHours: "Saturday – Thursday, 9:00 AM – 10:00 PM",
  currency: "MVR",
  brands: [
  "Yesoul",
  "Life Fitness",
  "Precor",
  "Star Trac",
  "Vicx",
  "Polco",
  ],
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    tiktok: "https://tiktok.com",
    youtube: "https://youtube.com",
  },
  delivery: {
    male: "Same-day and next-day delivery available across Malé.",
    hulhumale: "Scheduled delivery to Hulhumalé and the Greater Malé area.",
    island:
      "We deliver across the Maldives. Contact us regarding delivery and freight arrangements to your island.",
  },
  defaultWarranty: "Manufacturer warranty with local after-care support.",
  defaultDelivery:
    "Delivery across the Maldives. Contact us for arrangements to your island.",
}

export const categories: Category[] = [
  { slug: "treadmill", name: "Treadmill", description: "Motorised and folding treadmills for home and commercial use.", order: 1, hidden: false },
  { slug: "rowing-machine", name: "Rowing Machine", description: "Magnetic and smart rowers for full-body cardio.", order: 2, hidden: false },
  { slug: "spinning-bike", name: "Spinning Bike", description: "Indoor cycling bikes for studios and homes.", order: 3, hidden: false },
  { slug: "air-bike", name: "Air Bike", description: "Fan bikes for high-intensity conditioning.", order: 4, hidden: false },
  { slug: "elliptical-trainer", name: "Elliptical Trainer", description: "Low-impact cross trainers.", order: 5, hidden: false },
  { slug: "workout-bench", name: "Workout Bench", description: "Adjustable and multifunctional benches.", order: 6, hidden: false },
  { slug: "abdominal-trainer", name: "Abdominal Trainer", description: "Core and abdominal machines.", order: 7, hidden: false },
  { slug: "abdominal-wheel", name: "Abdominal Wheel", description: "Ab roller wheels.", order: 8, hidden: false },
  { slug: "abdominal-wheel-rebound", name: "Abdominal Wheel Rebound", description: "Auto-rebound ab wheels.", order: 9, hidden: false },
  { slug: "pullup-bar", name: "Pullup Bar", description: "Doorway and wall pull-up bars.", order: 10, hidden: false },
  { slug: "resistance-band", name: "Resistance Band", description: "Fabric and latex resistance bands.", order: 11, hidden: false },
  { slug: "yoga-ball", name: "Yoga Ball", description: "Anti-burst exercise balls.", order: 12, hidden: false },
  { slug: "yoga-bag", name: "Yoga Bag", description: "Yoga mat bags and carriers.", order: 13, hidden: false },
  { slug: "foot-massager", name: "Foot Massager", description: "Recovery and wellness massagers.", order: 14, hidden: false },
  { slug: "silicone-oil", name: "Silicone Oil", description: "Treadmill lubricants and maintenance.", order: 15, hidden: false },
]

export const products: Product[] = [
  {
    slug: "yesoul-t3-treadmill",
    name: "Yesoul T3 Semi-Folding Treadmill",
    category: "treadmill",
    brand: "Yesoul",
    model: "T3",
    sku: "SEQ-TM-T3",
    price: 12450,
    comparePrice: 14900,
    inStock: true,
    stock: 8,
    featured: true,
    bestSeller: true,
    newArrival: true,
    shortDescription: "Semi-folding home treadmill with 10% auto incline and app connectivity.",
    description:
      "The Yesoul T3 is a premium semi-folding treadmill designed for apartments and homes. It combines a quiet, powerful motor with a spacious running belt and automatic incline, plus app connectivity for guided runs and progress tracking.",
    specifications: [
      { label: "Motor Power", value: "3.0 HP" },
      { label: "Max User Weight", value: "120 kg" },
      { label: "Speed Range", value: "1–16 km/h" },
      { label: "Incline", value: "Auto, up to 10%" },
      { label: "Running Area", value: "1200 × 450 mm" },
      { label: "Folding", value: "Semi-folding" },
    ],
    warranty: "2-year motor warranty, 1-year parts.",
    images: ["/images/products/yesoul-t3-treadmill.png"],
  },
  {
    slug: "vicx-foldable-treadmill",
    name: "Vicx Walking Pad W2 Pro",
    category: "treadmill",
    brand: "Vicx",
    model: "W2 Pro",
    sku: "SEQ-TM-W2",
    price: 7499,
    comparePrice: 8990,
    inStock: true,
    stock: 15,
    featured: true,
    bestSeller: true,
    shortDescription: "Ultra-slim foldable walking pad, perfect for offices and small apartments.",
    description:
      "A low-profile foldable walking pad that slides under a bed or sofa. Ideal for walking meetings, offices and compact Maldivian apartments, with a remote control and a clear LED display.",
    specifications: [
      { label: "Motor Power", value: "2.0 HP" },
      { label: "Max User Weight", value: "100 kg" },
      { label: "Speed Range", value: "1–6 km/h" },
      { label: "Folding", value: "Fully foldable" },
      { label: "Weight", value: "22 kg" },
    ],
    warranty: "1-year warranty.",
    images: ["/images/products/vicx-foldable-treadmill.png"],
  },
  {
    slug: "yesoul-r1m-rowing-machine",
    name: "Yesoul R1M Plus Rowing Machine",
    category: "rowing-machine",
    brand: "Yesoul",
    model: "R1M Plus",
    sku: "SEQ-RW-R1M",
    price: 15900,
    comparePrice: 18500,
    inStock: true,
    stock: 5,
    featured: true,
    bestSeller: true,
    newArrival: true,
    shortDescription: "Smart magnetic rower with a large HD screen and live classes.",
    description:
      "The R1M Plus delivers a smooth, quiet magnetic rowing experience with a large rotating HD screen for immersive live and on-demand classes. A full-body, low-impact workout for the whole family.",
    specifications: [
      { label: "Resistance", value: "Magnetic, app-controlled" },
      { label: "Screen", value: "HD rotating display" },
      { label: "Max User Weight", value: "120 kg" },
      { label: "Rail Length", value: "Suits users up to 200 cm" },
      { label: "Foldable", value: "Yes, vertical storage" },
    ],
    warranty: "2-year frame warranty, 1-year parts.",
    images: ["/images/products/yesoul-r1m-rowing-machine.png"],
  },
  {
    slug: "yesoul-s3-spinning-bike",
    name: "Yesoul S3 Spinning Bike",
    category: "spinning-bike",
    brand: "Yesoul",
    model: "S3",
    sku: "SEQ-SB-S3",
    price: 8950,
    comparePrice: 10500,
    inStock: true,
    stock: 12,
    featured: true,
    bestSeller: true,
    shortDescription: "Quiet belt-drive indoor cycling bike with app connectivity.",
    description:
      "A studio-grade indoor cycling bike with a whisper-quiet belt drive and magnetic resistance. Connects to fitness apps for cadence and heart-rate tracking — perfect for home studios.",
    specifications: [
      { label: "Drive", value: "Belt drive" },
      { label: "Resistance", value: "Magnetic" },
      { label: "Flywheel", value: "8 kg" },
      { label: "Max User Weight", value: "120 kg" },
      { label: "Connectivity", value: "Bluetooth app" },
    ],
    warranty: "1-year warranty.",
    images: ["/images/products/yesoul-s3-spinning-bike.png"],
  },
  {
    slug: "sequoia-pro-air-bike",
    name: "Sequoia Pro Air Bike",
    category: "air-bike",
    brand: "Sequoia",
    model: "AB-Pro",
    sku: "SEQ-AB-PRO",
    price: 11200,
    inStock: true,
    stock: 6,
    featured: true,
    shortDescription: "Commercial-grade fan bike for high-intensity conditioning.",
    description:
      "A rugged air bike with unlimited air resistance that scales with your effort. Built for HIIT, conditioning and commercial gym use, with moving handlebars for a true full-body workout.",
    specifications: [
      { label: "Resistance", value: "Air, unlimited" },
      { label: "Max User Weight", value: "150 kg" },
      { label: "Frame", value: "Commercial steel" },
      { label: "Display", value: "LCD console" },
    ],
    warranty: "2-year commercial warranty.",
    images: ["/images/products/sequoia-pro-air-bike.png"],
  },
  {
    slug: "hc901-elliptical-trainer",
    name: "HC901 Magnetic Elliptical Trainer",
    category: "elliptical-trainer",
    brand: "Polco",
    model: "HC901",
    sku: "SEQ-EL-HC901",
    price: 6890,
    comparePrice: 7990,
    inStock: true,
    stock: 9,
    bestSeller: true,
    shortDescription: "Smooth, low-impact cross trainer for joint-friendly cardio.",
    description:
      "A compact magnetic elliptical trainer offering low-impact, full-body cardio. Adjustable resistance and a clear monitor make it ideal for homes and wellness rooms.",
    specifications: [
      { label: "Resistance", value: "8 levels, magnetic" },
      { label: "Max User Weight", value: "110 kg" },
      { label: "Stride", value: "Compact" },
      { label: "Monitor", value: "LCD" },
    ],
    warranty: "1-year warranty.",
    images: ["/images/products/hc901-elliptical-trainer.png"],
  },
  {
    slug: "foldable-ab-bench",
    name: "Foldable Multifunctional AB Bench",
    category: "workout-bench",
    brand: "Sequoia",
    model: "MB-Fold",
    sku: "SEQ-WB-FOLD",
    price: 3450,
    comparePrice: 4200,
    inStock: true,
    stock: 20,
    featured: true,
    newArrival: true,
    shortDescription: "Adjustable, foldable bench for sit-ups, presses and core work.",
    description:
      "A versatile foldable bench supporting decline sit-ups, dumbbell presses and core training. Folds flat for easy storage in apartments.",
    specifications: [
      { label: "Positions", value: "Multiple adjustable angles" },
      { label: "Max User Weight", value: "120 kg" },
      { label: "Foldable", value: "Yes" },
      { label: "Padding", value: "High-density foam" },
    ],
    warranty: "1-year warranty.",
    images: ["/images/products/foldable-ab-bench.png"],
  },
  {
    slug: "core-abdominal-trainer",
    name: "Core Abdominal Trainer",
    category: "abdominal-trainer",
    brand: "Sequoia",
    model: "CT-100",
    sku: "SEQ-AT-100",
    price: 2150,
    inStock: true,
    stock: 25,
    shortDescription: "Guided core trainer that supports the back during ab workouts.",
    description:
      "An assisted abdominal trainer that guides motion and supports the lower back, making core training accessible for all fitness levels.",
    specifications: [
      { label: "Max User Weight", value: "110 kg" },
      { label: "Foldable", value: "Yes" },
      { label: "Resistance", value: "Bodyweight + bands" },
    ],
    warranty: "1-year warranty.",
    images: ["/images/products/core-abdominal-trainer.png"],
  },
  {
    slug: "dual-abdominal-wheel",
    name: "Dual Abdominal Wheel",
    category: "abdominal-wheel",
    brand: "Sequoia",
    model: "AW-Dual",
    sku: "SEQ-AW-DUAL",
    price: 320,
    inStock: true,
    stock: 60,
    bestSeller: true,
    shortDescription: "Stable dual-wheel ab roller with comfortable grips.",
    description:
      "A dual-wheel ab roller offering extra stability for core and upper-body training, with cushioned non-slip grips.",
    specifications: [
      { label: "Wheels", value: "Dual" },
      { label: "Grips", value: "Non-slip foam" },
      { label: "Max User Weight", value: "120 kg" },
    ],
    warranty: "6-month warranty.",
    images: ["/images/products/dual-abdominal-wheel.png"],
  },
  {
    slug: "auto-rebound-ab-wheel",
    name: "Auto-Rebound Abdominal Wheel",
    category: "abdominal-wheel-rebound",
    brand: "Sequoia",
    model: "AW-Rebound",
    sku: "SEQ-AWR-01",
    price: 450,
    comparePrice: 590,
    inStock: true,
    stock: 40,
    newArrival: true,
    shortDescription: "Spring-assisted ab wheel that helps you roll back up.",
    description:
      "A spring-assisted rebound ab wheel that eases the return motion, reducing strain and helping beginners build core strength safely.",
    specifications: [
      { label: "Rebound", value: "Spring-assisted" },
      { label: "Grips", value: "Ergonomic foam" },
      { label: "Max User Weight", value: "120 kg" },
    ],
    warranty: "6-month warranty.",
    images: ["/images/products/auto-rebound-ab-wheel.png"],
  },
  {
    slug: "doorway-pullup-bar",
    name: "Doorway Pull-up Bar",
    category: "pullup-bar",
    brand: "Sequoia",
    model: "PB-Door",
    sku: "SEQ-PB-DOOR",
    price: 590,
    inStock: true,
    stock: 35,
    shortDescription: "No-screw doorway pull-up bar for upper-body training.",
    description:
      "A sturdy doorway pull-up bar with multiple grip positions. Installs without screws and supports pull-ups, chin-ups and hanging core work.",
    specifications: [
      { label: "Max User Weight", value: "100 kg" },
      { label: "Grips", value: "Multiple positions" },
      { label: "Fits", value: "Standard doorframes" },
    ],
    warranty: "6-month warranty.",
    images: ["/images/products/doorway-pullup-bar.png"],
  },
  {
    slug: "resistance-band-set",
    name: "Fabric Resistance Band Set",
    category: "resistance-band",
    brand: "Sequoia",
    model: "RB-Set3",
    sku: "SEQ-RB-SET3",
    price: 280,
    inStock: true,
    stock: 80,
    bestSeller: true,
    shortDescription: "Set of three fabric resistance bands for glutes and mobility.",
    description:
      "A set of three non-slip fabric resistance bands in light, medium and heavy tensions. Ideal for glute training, warm-ups and mobility.",
    specifications: [
      { label: "Bands", value: "3 (light / medium / heavy)" },
      { label: "Material", value: "Fabric, non-slip" },
      { label: "Carry Bag", value: "Included" },
    ],
    warranty: "3-month warranty.",
    images: ["/images/products/resistance-band-set.png"],
  },
  {
    slug: "anti-burst-yoga-ball",
    name: "Anti-Burst Yoga Ball",
    category: "yoga-ball",
    brand: "Sequoia",
    model: "YB-65",
    sku: "SEQ-YB-65",
    price: 240,
    inStock: true,
    stock: 50,
    shortDescription: "65 cm anti-burst exercise ball with pump.",
    description:
      "A durable anti-burst exercise ball for core stability, yoga and pilates. Includes a hand pump.",
    specifications: [
      { label: "Diameter", value: "65 cm" },
      { label: "Material", value: "Anti-burst PVC" },
      { label: "Pump", value: "Included" },
    ],
    warranty: "3-month warranty.",
    images: ["/images/products/anti-burst-yoga-ball.png"],
  },
  {
    slug: "premium-yoga-mat-bag",
    name: "Premium Yoga Mat Bag",
    category: "yoga-bag",
    brand: "Sequoia",
    model: "YBag-01",
    sku: "SEQ-YBAG-01",
    price: 350,
    inStock: true,
    stock: 30,
    newArrival: true,
    shortDescription: "Canvas yoga mat carrier with pocket and adjustable strap.",
    description:
      "A premium canvas yoga mat bag with a zip pocket and adjustable shoulder strap. Fits most standard yoga mats.",
    specifications: [
      { label: "Material", value: "Canvas" },
      { label: "Strap", value: "Adjustable" },
      { label: "Pocket", value: "Zip pocket" },
    ],
    warranty: "3-month warranty.",
    images: ["/images/products/premium-yoga-mat-bag.png"],
  },
  {
    slug: "shiatsu-foot-massager",
    name: "Shiatsu Foot Massager",
    category: "foot-massager",
    brand: "Sequoia",
    model: "FM-Shiatsu",
    sku: "SEQ-FM-01",
    price: 4200,
    comparePrice: 4990,
    inStock: true,
    stock: 10,
    featured: true,
    shortDescription: "Deep-kneading shiatsu foot massager with heat.",
    description:
      "A shiatsu foot massager combining deep kneading, air compression and soothing heat for recovery and everyday wellness.",
    specifications: [
      { label: "Modes", value: "Multiple intensity levels" },
      { label: "Heat", value: "Yes" },
      { label: "Timer", value: "Auto shut-off" },
    ],
    warranty: "1-year warranty.",
    images: ["/images/products/shiatsu-foot-massager.png"],
  },
  {
    slug: "treadmill-silicone-oil",
    name: "Treadmill Silicone Lubricant Oil",
    category: "silicone-oil",
    brand: "Sequoia",
    model: "SIL-100",
    sku: "SEQ-SIL-100",
    price: 180,
    inStock: true,
    stock: 100,
    shortDescription: "100 ml silicone lubricant for treadmill belt maintenance.",
    description:
      "Food-grade silicone lubricant for treadmill belts. Regular application reduces friction, noise and extends motor life.",
    specifications: [
      { label: "Volume", value: "100 ml" },
      { label: "Type", value: "Silicone, food-grade" },
      { label: "Applicator", value: "Precision nozzle" },
    ],
    warranty: "N/A",
    images: ["/images/products/treadmill-silicone-oil.png"],
  },
]

// A single active promotion powering Daily Deals + countdown on the homepage.
export const promotions: Promotion[] = [
  {
    id: "payday-sale",
    title: "Payday Sale",
    type: "Payday Sale",
    discountPercent: 15,
    productSlugs: [
      "yesoul-t3-treadmill",
      "vicx-foldable-treadmill",
      "yesoul-s3-spinning-bike",
      "hc901-elliptical-trainer",
      "foldable-ab-bench",
    ],
    startsAt: "2025-01-01T00:00:00Z",
    endsAt: "2099-12-31T23:59:59Z",
    countdown: true,
    showOnHome: true,
    active: true,
  },
]

export const lifestyleSegments = [
  {
    title: "Home Fitness",
    description: "Compact, quiet equipment for apartments and homes.",
    image: "/images/lifestyle-home.png",
    href: "/products",
  },
  {
    title: "Gyms & Studios",
    description: "Studio-grade cardio and strength for fitness businesses.",
    image: "/images/lifestyle-gym.png",
    href: "/products",
  },
  {
    title: "Offices",
    description: "Wellness rooms and active workspaces for teams.",
    image: "/images/lifestyle-office.png",
    href: "/products",
  },
  {
    title: "Hotels & Resorts",
    description: "Premium fitness centres for guests and staff.",
    image: "/images/lifestyle-resort.png",
    href: "/products",
  },
]

export const afterCareServices = [
  { title: "Installation", description: "Professional assembly and setup at your location." },
  { title: "Maintenance", description: "Scheduled servicing to keep equipment running smoothly." },
  { title: "Repair", description: "Diagnostics and repair by trained technicians." },
  { title: "Spare Parts", description: "Genuine replacement parts and accessories." },
  { title: "Warranty", description: "Warranty claims handled locally, without the wait." },
  { title: "Product Assistance", description: "Guidance on using and getting the most from your equipment." },
]

// ---- Derived helpers ----

export function getVisibleCategories() {
  return categories.filter((c) => !c.hidden).sort((a, b) => a.order - b.order)
}

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getActivePromotionForProduct(slug: string): Promotion | undefined {
  const now = Date.now()
  return promotions.find(
    (promo) =>
      promo.active &&
      promo.showOnHome !== undefined &&
      new Date(promo.startsAt).getTime() <= now &&
      new Date(promo.endsAt).getTime() >= now &&
      promo.productSlugs.includes(slug),
  )
}

export type PricedProduct = Product & {
  effectivePrice: number
  onSale: boolean
  promotion?: Promotion
  savings: number
}

export function withPricing(product: Product): PricedProduct {
  const promo = getActivePromotionForProduct(product.slug)
  let effectivePrice = product.price
  if (promo) {
    effectivePrice = Math.round(product.price * (1 - promo.discountPercent / 100))
  } else if (product.comparePrice && product.comparePrice > product.price) {
    // already-discounted base price
  }
  const reference = product.comparePrice ?? product.price
  const savings = Math.max(0, reference - effectivePrice)
  return {
    ...product,
    effectivePrice,
    onSale: !!promo || (!!product.comparePrice && product.comparePrice > product.price),
    promotion: promo,
    savings,
  }
}

export function getAllPricedProducts(): PricedProduct[] {
  return products.map(withPricing)
}

export function getFeaturedProducts() {
  return getAllPricedProducts().filter((p) => p.featured)
}

export function getBestSellers() {
  return getAllPricedProducts().filter((p) => p.bestSeller)
}

export function getDealProducts() {
  return getAllPricedProducts().filter((p) => p.promotion)
}

export function getRelatedProducts(product: Product, limit = 4) {
  return getAllPricedProducts()
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .concat(getAllPricedProducts().filter((p) => p.category !== product.category))
    .slice(0, limit)
}

export const activeHomePromotion = promotions.find((p) => p.active && p.showOnHome)
