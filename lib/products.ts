import type { Product } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "haldiram-bhujia-150",
    name: "Haldiram Bhujia Sev 150g",
    brand: "Haldiram",
    category: "namkeen",
    aliases: ["haldiram bhujia", "bhujia", "हल्दीराम भुजिया", "भुजिया", "sev"],
    unit: "pack",
    pricePerUnit: 45,
    packSize: "150g",
    frequentlyBoughtWith: ["parle-g-250", "amul-butter-100", "maggi-70"],
    upsellSuggestQty: 6,
  },
  {
    id: "parle-g-250",
    name: "Parle-G Biscuits 250g",
    brand: "Parle",
    category: "biscuits",
    aliases: ["parle g", "parle-g", "पारले जी", "parle biscuit", "biscuit"],
    unit: "pack",
    pricePerUnit: 25,
    packSize: "250g",
    frequentlyBoughtWith: ["amul-taaza-500", "tata-tea-250"],
    upsellSuggestQty: 12,
  },
  {
    id: "maggi-70",
    name: "Maggi 2-minute Noodles 70g",
    brand: "Nestle",
    category: "noodles",
    aliases: ["maggi", "मैगी", "noodles", "nestle maggi"],
    unit: "pack",
    pricePerUnit: 14,
    packSize: "70g",
    frequentlyBoughtWith: ["tata-salt-1kg", "haldiram-bhujia-150"],
    upsellSuggestQty: 24,
  },
  {
    id: "kurkure-90",
    name: "Kurkure Masala Munch 90g",
    brand: "PepsiCo",
    category: "namkeen",
    aliases: ["kurkure", "कुरकुरे", "masala munch"],
    unit: "pack",
    pricePerUnit: 20,
    packSize: "90g",
    frequentlyBoughtWith: ["lays-52", "thums-up-750"],
    upsellSuggestQty: 10,
  },
  {
    id: "lays-52",
    name: "Lay's Classic Salted 52g",
    brand: "PepsiCo",
    category: "chips",
    aliases: ["lays", "लेज़", "chips", "lay's"],
    unit: "pack",
    pricePerUnit: 20,
    packSize: "52g",
    frequentlyBoughtWith: ["kurkure-90", "thums-up-750"],
    upsellSuggestQty: 10,
  },
  {
    id: "shampoo-sachet-clinic-plus",
    name: "Clinic Plus Shampoo Sachet (ladi of 16)",
    brand: "HUL",
    category: "personal care",
    aliases: ["clinic plus", "shampoo", "शैम्पू", "shampoo ladi", "shampoo sachet"],
    unit: "ladi",
    pricePerUnit: 45,
    packSize: "16 sachets",
    frequentlyBoughtWith: ["lifebuoy-soap-100"],
    upsellSuggestQty: 4,
  },
  {
    id: "lifebuoy-soap-100",
    name: "Lifebuoy Total Soap 100g",
    brand: "HUL",
    category: "personal care",
    aliases: ["lifebuoy", "soap", "साबुन", "lifebuoy soap"],
    unit: "pack",
    pricePerUnit: 32,
    packSize: "100g",
    frequentlyBoughtWith: ["shampoo-sachet-clinic-plus"],
    upsellSuggestQty: 12,
  },
  {
    id: "amul-butter-100",
    name: "Amul Butter 100g",
    brand: "Amul",
    category: "dairy",
    aliases: ["amul butter", "butter", "मक्खन", "अमूल बटर"],
    unit: "pack",
    pricePerUnit: 58,
    packSize: "100g",
    frequentlyBoughtWith: ["britannia-rusk-200", "parle-g-250"],
    upsellSuggestQty: 6,
  },
  {
    id: "amul-taaza-500",
    name: "Amul Taaza Milk 500ml",
    brand: "Amul",
    category: "dairy",
    aliases: ["amul taaza", "milk", "दूध", "taaza"],
    unit: "pack",
    pricePerUnit: 29,
    packSize: "500ml",
    frequentlyBoughtWith: ["parle-g-250", "britannia-rusk-200"],
    upsellSuggestQty: 20,
  },
  {
    id: "britannia-rusk-200",
    name: "Britannia Premium Bake Rusk 200g",
    brand: "Britannia",
    category: "bakery",
    aliases: ["rusk", "टोस्ट", "britannia rusk", "toast"],
    unit: "pack",
    pricePerUnit: 40,
    packSize: "200g",
    frequentlyBoughtWith: ["tata-tea-250", "amul-taaza-500"],
    upsellSuggestQty: 6,
  },
  {
    id: "tata-salt-1kg",
    name: "Tata Salt 1kg",
    brand: "Tata",
    category: "staples",
    aliases: ["tata salt", "salt", "नमक", "tata namak"],
    unit: "pack",
    pricePerUnit: 28,
    packSize: "1kg",
    frequentlyBoughtWith: ["aashirvaad-atta-5", "maggi-70"],
    upsellSuggestQty: 6,
  },
  {
    id: "aashirvaad-atta-5",
    name: "Aashirvaad Atta 5kg",
    brand: "ITC",
    category: "staples",
    aliases: ["aashirvaad", "atta", "आटा", "ashirwad atta", "wheat flour"],
    unit: "pack",
    pricePerUnit: 295,
    packSize: "5kg",
    frequentlyBoughtWith: ["tata-salt-1kg"],
    upsellSuggestQty: 3,
  },
  {
    id: "tata-tea-250",
    name: "Tata Tea Premium 250g",
    brand: "Tata",
    category: "beverages",
    aliases: ["tata tea", "chai patti", "चाय", "tea"],
    unit: "pack",
    pricePerUnit: 145,
    packSize: "250g",
    frequentlyBoughtWith: ["britannia-rusk-200", "amul-taaza-500"],
    upsellSuggestQty: 4,
  },
  {
    id: "thums-up-750",
    name: "Thums Up 750ml",
    brand: "Coca-Cola",
    category: "beverages",
    aliases: ["thums up", "थम्स अप", "cold drink", "soft drink"],
    unit: "pack",
    pricePerUnit: 40,
    packSize: "750ml",
    frequentlyBoughtWith: ["lays-52", "kurkure-90"],
    upsellSuggestQty: 12,
  },
];

export function findProduct(query: string): Product | null {
  if (!query) return null;
  const q = query.toLowerCase().trim();
  let best: { p: Product; score: number } | null = null;
  for (const p of PRODUCTS) {
    const haystack = [p.id, p.name, p.brand, ...p.aliases].map((s) => s.toLowerCase());
    let score = 0;
    for (const h of haystack) {
      if (h === q) score = Math.max(score, 100);
      else if (h.includes(q) || q.includes(h)) score = Math.max(score, 60);
      else {
        const words = q.split(/\s+/).filter(Boolean);
        const hit = words.filter((w) => h.includes(w)).length;
        if (hit) score = Math.max(score, 20 + hit * 10);
      }
    }
    if (score && (!best || score > best.score)) best = { p, score };
  }
  return best?.p ?? null;
}

export function getById(id: string): Product | null {
  return PRODUCTS.find((p) => p.id === id) ?? null;
}

// Mock: past orders for this retailer (for recommendations)
export const PAST_ORDER_PRODUCT_IDS = [
  "parle-g-250",
  "amul-butter-100",
  "tata-salt-1kg",
  "lifebuoy-soap-100",
];

// Mock: trending with similar retailers
export const TRENDING_PRODUCT_IDS = [
  "maggi-70",
  "kurkure-90",
  "thums-up-750",
  "britannia-rusk-200",
];
