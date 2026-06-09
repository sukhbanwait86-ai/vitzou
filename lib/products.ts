/* CXLLAB LDN — Vitzou Pitch Build. Proprietary. © 2026 CXLLAB LDN.
   Single source of truth for the product catalogue. Shared by shop, PDP, cart,
   checkout, portal and HQ so every surface talks to the same data.
   Prices/claims marked VERIFY are illustrative for the pitch. */

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  sku: string;
  gtin?: string;
  tagline: string;
  size: string;
  supply: string;
  doseD3: string;
  doseK2: string;
  priceOnce: number; // GBP
  priceSubscription: number; // GBP / month
  image: string;
  imageAlt: string;
  gallery: string[];
  rating: number;
  reviewCount: number;
  badges: string[];
  inStock: boolean;
  description: string;
};

export const CURRENCY = "GBP";
export const FREE_SHIPPING_THRESHOLD = 30;
export const STANDARD_SHIPPING = 2.95;

export const PRODUCTS: Product[] = [
  {
    slug: "vitzou-liposomal-d3-k2",
    name: "Vitzou Liposomal Vitamin D3 + K2 Spray",
    shortName: "D3 + K2 Spray",
    sku: "VTZ-D3K2-30",
    gtin: "5060000000017", // VERIFY WITH CLIENT
    tagline: "Vitamin D3 + K2 that actually absorbs.",
    size: "30ml bottle",
    supply: "60 days supply",
    doseD3: "2000 IU",
    doseK2: "75µg",
    priceOnce: 60,
    priceSubscription: 54,
    image: "/img/product/vitzou-d3k2-bottle.png",
    imageAlt: "Vitzou Liposomal Vitamin D3 + K2 spray bottle",
    gallery: [
      "/img/product/vitzou-d3k2-bottle.png",
      "/img/product/vitzou-d3k2-box.png",
      "/img/product/vitzou-premium-pack.jpg",
    ],
    rating: 4.8,
    reviewCount: 214,
    badges: ["Vegan Society Registered", "Made in the UK", "Sugar-free"],
    inStock: true,
    description:
      "A vegan liposomal oral spray delivering vitamin D3 and K2 in their most bioavailable forms. Each daily dose provides 2000 IU of algae-derived D3 and 75µg of K2 (MK-7), encapsulated for absorption through the buccal membrane and protected through the digestive tract.",
  },
  {
    slug: "vitzou-duo-pack",
    name: "Vitzou Liposomal D3 + K2 — Duo Pack",
    shortName: "Duo Pack",
    sku: "VTZ-D3K2-DUO",
    gtin: "5060000000024", // VERIFY WITH CLIENT
    tagline: "Two bottles. Four months. Better value.",
    size: "2 × 30ml bottles",
    supply: "120 days supply",
    doseD3: "2000 IU",
    doseK2: "75µg",
    priceOnce: 108,
    priceSubscription: 96,
    image: "/img/product/vitzou-duo-pack.png",
    imageAlt: "Vitzou Vitamin D3 + K2 twin pack of two bottles",
    gallery: [
      "/img/product/vitzou-duo-pack.png",
      "/img/product/vitzou-duo-pack-alt.png",
    ],
    rating: 4.9,
    reviewCount: 86,
    badges: ["Vegan Society Registered", "Made in the UK", "Best value"],
    inStock: true,
    description:
      "The same liposomal D3 + K2 spray, in a two-bottle pack that covers four months at the daily dose. Ideal for households, or for locking in winter-long supplementation at a lower per-bottle price.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function formatGBP(amount: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}
