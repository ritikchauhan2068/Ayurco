export type KnownCategorySlug =
  | "bhasma"
  | "vati-gutika"
  | "guggul"
  | "parpati"
  | "churna"
  | "kupipakva"
  | "loh-mandur"
  | "ras-rasayan"
  | "bahumulya"
  | "swarna-yukta"
  | "others";

export type CategorySlug = KnownCategorySlug | (string & {});

export type SubcategorySlug = "pishti" | "pak-avaleha" | (string & {});

export type MoqUnit = "kg" | "gm" | "tablets" | "bottles";

export interface MoqOption {
  id: string;
  label: string;
  unit: MoqUnit;
  unitLabel: string;
  minQty: number;
  hasUpperLimit: boolean;
  presets: number[];
  description?: string;
}

export interface PackagingOption {
  id: "bottle-30" | "bottle-40" | "bottle-60" | "bottle-80";
  label: string;
  tabletsPerBottle: 30 | 40 | 60 | 80;
  minBottles: number;
  presets: number[];
}

export const BOTTLE_PACKAGING_MOQ = 100;

export const BOTTLE_PACKAGING_OPTIONS: PackagingOption[] = [
  {
    id: "bottle-30",
    label: "30 Tablets Bottle",
    tabletsPerBottle: 30,
    minBottles: BOTTLE_PACKAGING_MOQ,
    presets: [100, 250, 500, 1000],
  },
  {
    id: "bottle-40",
    label: "40 Tablets Bottle",
    tabletsPerBottle: 40,
    minBottles: BOTTLE_PACKAGING_MOQ,
    presets: [100, 250, 500, 1000],
  },
  {
    id: "bottle-60",
    label: "60 Tablets Bottle",
    tabletsPerBottle: 60,
    minBottles: BOTTLE_PACKAGING_MOQ,
    presets: [100, 250, 500, 1000],
  },
  {
    id: "bottle-80",
    label: "80 Tablets Bottle",
    tabletsPerBottle: 80,
    minBottles: BOTTLE_PACKAGING_MOQ,
    presets: [100, 250, 500, 1000],
  },
];

export interface ProductCategory {
  id?: string;
  slug: CategorySlug;
  name: string;
  hindiName: string;
  description: string;
  image: string;
  imageStoragePath?: string | null;
  count: number;
  moqSummary: string;
  sortOrder?: number;
  seoTitle?: string;
  seoDescription?: string;
  imageAlt?: string;
  ogImage?: string;
  canonicalUrlOverride?: string;
  indexable?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductSubcategory {
  slug: SubcategorySlug;
  categorySlug?: CategorySlug;
  name: string;
  hindiName: string;
  description: string;
  image?: string;
  sortOrder?: number;
}

export type ProductStatus = "published" | "draft";

export interface Product {
  id: string;
  slug?: string;
  name: string;
  category: CategorySlug;
  categoryName: string;
  subcategory?: SubcategorySlug;
  subcategoryName?: string;
  description?: string;
  image?: string;
  secondaryImage?: string;
  imageStoragePath?: string | null;
  secondaryImageStoragePath?: string | null;
  /** Strictly verified pack size printed on existing packshot image, if available */
  packSize?: string;
  /** Strictly verified short label from existing packshot image or category context */
  verifiedNote: string;
  featured?: boolean;
  hasGold?: boolean;
  /** Optional alternate spellings for search & SEO */
  aliases?: string[];
  /** Product-specific MOQ ordering options */
  moqOptions: MoqOption[];
  /** Concise MOQ label shown on cards, listings, and directory rows */
  moqLabel: string;
  /** Available bottle packaging options (30 / 60 Tablets Bottle, MOQ 100 Bottles) */
  bottlePackaging?: PackagingOption[];
  status?: ProductStatus;
  seoTitle?: string;
  seoDescription?: string;
  imageAlt?: string;
  ogImage?: string;
  canonicalUrlOverride?: string;
  indexable?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

const STANDARD_BULK_KG_OPTION: MoqOption = {
  id: "bulk-kg",
  label: "Bulk Supply (kg)",
  unit: "kg",
  unitLabel: "kg",
  minQty: 1,
  hasUpperLimit: false,
  presets: [1, 5, 25, 100],
  description: "Minimum 1 kg per formulation · No upper limit",
};

const SWARNA_YUKTA_MOQ_OPTIONS: MoqOption[] = [
  {
    id: "tablets",
    label: "Bulk Tablets",
    unit: "tablets",
    unitLabel: "tablets",
    minQty: 1000,
    hasUpperLimit: false,
    presets: [1000, 2500, 5000, 10000],
    description: "Minimum 1,000 tablets per order",
  },
  {
    id: "bulk-gm",
    label: "Bulk Weight (gm)",
    unit: "gm",
    unitLabel: "gm",
    minQty: 100,
    hasUpperLimit: false,
    presets: [100, 250, 500, 1000],
    description: "Minimum 100 gm for applicable bulk products",
  },
];

function makeBahumulyaMoq(minGm: number, presets: number[]): MoqOption[] {
  return [
    {
      id: "bulk-gm",
      label: "Precious Bhasma (gm)",
      unit: "gm",
      unitLabel: "gm",
      minQty: minGm,
      hasUpperLimit: false,
      presets,
      description: `Product-specific minimum order quantity: ${minGm} gm`,
    },
  ];
}

export const CATEGORIES: ProductCategory[] = [
  {
    slug: "bhasma",
    name: "Bhasma",
    hindiName: "भस्म",
    description: "Traditional calcined mineral and metal preparations.",
    image: "/images/categories/bhasma.webp",
    count: 9,
    moqSummary: "MOQ: 1 kg+ Bulk",
  },
  {
    slug: "vati-gutika",
    name: "Vati-Gutika",
    hindiName: "वटी-गुटिका",
    description: "Classical Ayurvedic tablets and pellets.",
    image: "/images/categories/vati-gutika.webp",
    count: 12,
    moqSummary: "MOQ: 1 kg / 100 Bottles",
  },
  {
    slug: "guggul",
    name: "Guggul",
    hindiName: "गुग्गुल",
    description: "Natural Guggul resin based classical preparations.",
    image: "/images/categories/guggul.webp",
    count: 7,
    moqSummary: "MOQ: 1 kg / 100 Bottles",
  },
  {
    slug: "parpati",
    name: "Parpati",
    hindiName: "पर्पटी",
    description: "Thin flaky layered classical Ayurvedic preparations.",
    image: "/images/categories/parpati.webp",
    count: 5,
    moqSummary: "MOQ: 1 kg+ Bulk",
  },
  {
    slug: "churna",
    name: "Churna",
    hindiName: "चूर्ण",
    description: "Finely ground single and polyherbal powder formulations.",
    image: "/images/categories/churna.webp",
    count: 11,
    moqSummary: "MOQ: 1 kg+ Bulk",
  },
  {
    slug: "kupipakva",
    name: "Kupipakva",
    hindiName: "कुपिपाक्व",
    description: "Classical glass-flask (Kupi) processed formulations.",
    image: "/images/categories/kupipakva.webp",
    count: 5,
    moqSummary: "MOQ: 1 kg+ Bulk",
  },
  {
    slug: "loh-mandur",
    name: "Loh / Mandur",
    hindiName: "लोह / मण्डूर",
    description: "Classical iron-based Ayurvedic preparations.",
    image: "/images/categories/bhasma.webp",
    count: 8,
    moqSummary: "MOQ: 1 kg / 100 Bottles",
  },
  {
    slug: "ras-rasayan",
    name: "Ras - Rasayan",
    hindiName: "रस रसायन",
    description: "Mineral-based classical rejuvenating formulations.",
    image: "/images/categories/kupipakva.webp",
    count: 7,
    moqSummary: "MOQ: 1 kg / 100 Bottles",
  },
  {
    slug: "bahumulya",
    name: "Bahumulya",
    hindiName: "बहुमूल्य भस्म",
    description:
      "Precious gem and noble metal Bhasma preparations with product-specific gram MOQs.",
    image: "/images/products/vr-vat-chintamani.webp",
    count: 7,
    moqSummary: "Product-wise MOQ (10–500 gm)",
  },
  {
    slug: "swarna-yukta",
    name: "Swarna Yukta",
    hindiName: "स्वर्ण युक्त योग",
    description:
      "Gold-enriched classical Ayurvedic formulations (1,000 tablets / 100 gm bulk min).",
    image: "/images/products/swarnyukt-rasraj-ras.webp",
    count: 8,
    moqSummary: "MOQ: 1,000 Tab / 100 gm",
  },
  {
    slug: "others",
    name: "Others",
    hindiName: "अन्य",
    description: "Specialized Pishti and Pak / Avaleha classical preparations.",
    image: "/images/brand/background-scene.webp",
    count: 12,
    moqSummary: "MOQ: 1 kg+ Bulk",
  },
];

export const OTHERS_SUBCATEGORIES: ProductSubcategory[] = [
  {
    slug: "pishti",
    name: "Pishti",
    hindiName: "पिष्टी",
    description: "Finely ground gem and mineral preparations.",
  },
  {
    slug: "pak-avaleha",
    name: "Pak / Avaleha",
    hindiName: "पाक / अवलेह",
    description: "Classical herbal paste and confection preparations.",
  },
];

/** Legacy subcategory query links mapped to the new independent main categories */
export const LEGACY_SUBCATEGORY_REDIRECTS: Record<string, CategorySlug> = {
  "loh-mandur": "loh-mandur",
  "ras-rasayan": "ras-rasayan",
  "bahumulya-bhasma": "bahumulya",
  bahumulya: "bahumulya",
  "swarna-yukta-yog": "swarna-yukta",
  "swarna-yukta": "swarna-yukta",
};

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function makeProducts(
  names: string[],
  category: CategorySlug,
  categoryName: string,
  defaultNote: string,
  opts?: {
    subcategory?: SubcategorySlug;
    subcategoryName?: string;
    hasGold?: boolean;
    moqOptions?: MoqOption[];
    moqLabel?: string;
    bottlePackaging?: PackagingOption[];
  }
): Product[] {
  const moqOptions = opts?.moqOptions ?? [STANDARD_BULK_KG_OPTION];
  const moqLabel = opts?.moqLabel ?? "MOQ: 1 kg+ · No Limit";

  return names.map((name) => ({
    id: slugify(name),
    name,
    category,
    categoryName,
    subcategory: opts?.subcategory,
    subcategoryName: opts?.subcategoryName,
    verifiedNote: defaultNote,
    hasGold: opts?.hasGold,
    moqOptions,
    moqLabel,
    bottlePackaging: opts?.bottlePackaging,
  }));
}

const RAW_PRODUCTS: Product[] = [
  // 1. Bhasma (9)
  ...makeProducts(
    [
      "Abhrak Bhasma",
      "Loh Bhasma",
      "Swarna Makshik Bhasma",
      "Vanga Bhasma",
      "Tamra Bhasma",
      "Yashada Bhasma",
      "Kapardika Bhasma",
      "Praval Bhasma",
      "Vaikrant Bhasma",
    ],
    "bhasma",
    "Bhasma",
    "Classical calcined mineral and metal preparation."
  ),

  // 2. Vati-Gutika (12) — bottle packaging eligible (30 / 60 Tablets Bottle, MOQ 100 Bottles)
  {
    id: "arogyavardhini-vati",
    name: "Arogyavardhini Vati",
    category: "vati-gutika",
    categoryName: "Vati-Gutika",
    image: "/images/products/arogyavardhani-vati.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Classical Ayurvedic tablet · Packshot label: Improve digestion & liver care.",
    featured: true,
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "chandraprabha-vati",
    name: "Chandraprabha Vati",
    category: "vati-gutika",
    categoryName: "Vati-Gutika",
    image: "/images/products/chandraprabha-vati.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Classical Ayurvedic tablet · Packshot label: Used for urinary tract wellness.",
    featured: true,
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "shoolvarjani-vati",
    name: "Shoolvarjani Vati",
    category: "vati-gutika",
    categoryName: "Vati-Gutika",
    image: "/images/products/shoolvarjani-vati.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Classical Ayurvedic tablet · Packshot label: Pain relieving & digestive support.",
    featured: false,
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  ...makeProducts(
    [
      "Amar Sundari Vati",
      "Khadiradi Vati",
      "Gandhak Vati",
      "Chitrakadi Vati",
      "Vriddhivardhak Vati",
      "Brahmi Vati",
      "Makardhwaj Vati",
      "Shilajitvadi Vati",
      "Sanjivani Vati",
    ],
    "vati-gutika",
    "Vati-Gutika",
    "Classical Ayurvedic tablet and gutika formulation.",
    {
      moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
      bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
    }
  ),

  // 3. Guggul (7) — bottle packaging eligible (30 / 60 Tablets Bottle, MOQ 100 Bottles)
  {
    id: "kanchanar-guggul",
    name: "Kanchanar Guggul",
    category: "guggul",
    categoryName: "Guggul",
    image: "/images/products/kanchnar-guggul.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Natural Guggul resin formulation · Packshot label: Glandular & hormonal support.",
    featured: true,
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "kaishor-guggul",
    name: "Kaishor Guggul",
    category: "guggul",
    categoryName: "Guggul",
    image: "/images/products/kaishore-guggul.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Natural Guggul resin formulation · Packshot label: Blood cleanser & anti-inflammatory support.",
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "gokshuradi-guggul",
    name: "Gokshuradi Guggul",
    category: "guggul",
    categoryName: "Guggul",
    image: "/images/products/gokshuradi-guggul.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Natural Guggul resin formulation · Packshot label: Urinary wellness support.",
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "triphala-guggul",
    name: "Triphala Guggul",
    category: "guggul",
    categoryName: "Guggul",
    image: "/images/products/triphala-guggul.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Natural Guggul resin formulation · Packshot label: Digestive & metabolic support.",
    featured: true,
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "trayodashang-guggul",
    name: "Trayodashang Guggul",
    category: "guggul",
    categoryName: "Guggul",
    image: "/images/products/triyodashang-guggul.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Natural Guggul resin formulation · Packshot label: Musculoskeletal & nervous system support.",
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "yograj-guggul",
    name: "Yograj Guggul",
    category: "guggul",
    categoryName: "Guggul",
    image: "/images/products/yograj-guggul.webp",
    packSize: "60 Tablets",
    verifiedNote:
      "Natural Guggul resin formulation · Packshot label: Joint & arthritis support.",
    featured: true,
    moqOptions: [STANDARD_BULK_KG_OPTION],
    moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  ...makeProducts(
    ["Mahayograj Guggul"],
    "guggul",
    "Guggul",
    "Natural Guggul resin based classical preparation.",
    {
      moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
      bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
    }
  ),

  // 4. Parpati (5)
  ...makeProducts(
    [
      "Bol Parpati",
      "Panchamrit Parpati",
      "Swet Parpati",
      "Tamra Parpati",
      "Ras Parpati",
    ],
    "parpati",
    "Parpati",
    "Thin flaky layered classical Ayurvedic preparation."
  ),

  // 5. Churna (11)
  ...makeProducts(
    [
      "Ashwagandha Churna",
      "Avipattikar Churna",
      "Talisadi Churna",
      "Triphala Churna",
      "Dhatu Poshak Churna",
      "Panchaskar Churna",
      "Bilvadi Churna",
      "Mahasudarshan Churna",
      "Lavana Bhaskar Churna",
      "Sitopaladi Churna",
      "Hingvashtak Churna",
    ],
    "churna",
    "Churna",
    "Finely ground classical herbal powder formulation."
  ),

  // 6. Kupipakva (5)
  ...makeProducts(
    [
      "Ras Sindur",
      "Siddha Makardhwaj",
      "Ras Manikya",
      "Samir Pannag Ras",
      "Swarna Vanga",
    ],
    "kupipakva",
    "Kupipakva",
    "Classical Kupi-processed Ayurvedic formulation."
  ),

  // 7. Loh / Mandur (8) — Independent Main Category (moved from Others)
  ...makeProducts(
    [
      "Amal Pittantak Loh",
      "Dhatri Loh",
      "Navayasa Mandur",
      "Pradarantak Loh",
      "Punarnavadi Mandur",
      "Visham Jwarantak Loh",
      "Yakrit Plihari Loh",
      "Sarvjwarhar Loh",
    ],
    "loh-mandur",
    "Loh / Mandur",
    "Classical iron-based therapeutic preparation.",
    {
      moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
      bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
    }
  ),

  // 8. Ras - Rasayan (7) — Independent Main Category (moved from Others)
  ...makeProducts(
    [
      "Anand Bhairav Ras",
      "Ekangveer Ras",
      "Push Dhanva Ras",
      "Garbhpal Ras",
      "Lakshmivilas Ras",
      "Sutshekhar Ras",
      "Laghumalini Basant Ras",
    ],
    "ras-rasayan",
    "Ras - Rasayan",
    "Mineral-based classical rejuvenating formulation.",
    {
      moqLabel: "MOQ: 1 kg Bulk · 100 Bottles",
      bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
    }
  ),

  // 9. Bahumulya (7) — Independent Main Category with exact product-wise MOQ (moved from Others)
  {
    id: "swarn-bhasma",
    name: "Swarna Bhasma",
    category: "bahumulya",
    categoryName: "Bahumulya",
    verifiedNote:
      "Precious gem and noble metal classical Bhasma preparation (Swarn Bhasma).",
    hasGold: true,
    aliases: ["Swarn Bhasma"],
    moqOptions: makeBahumulyaMoq(10, [10, 25, 50, 100]),
    moqLabel: "MOQ: 10 gm",
  },
  {
    id: "rajat-bhasma",
    name: "Rajat Bhasma",
    category: "bahumulya",
    categoryName: "Bahumulya",
    verifiedNote:
      "Precious gem and noble metal classical Bhasma preparation.",
    hasGold: true,
    moqOptions: makeBahumulyaMoq(100, [100, 250, 500, 1000]),
    moqLabel: "MOQ: 100 gm",
  },
  {
    id: "gomedmadi-bhasma",
    name: "Gomed Madi Bhasma",
    category: "bahumulya",
    categoryName: "Bahumulya",
    verifiedNote:
      "Precious gem and noble metal classical Bhasma preparation (Gomedmadi Bhasma).",
    hasGold: true,
    aliases: ["Gomedmadi Bhasma"],
    moqOptions: makeBahumulyaMoq(250, [250, 500, 1000]),
    moqLabel: "MOQ: 250 gm",
  },
  {
    id: "nilmadi-bhasma",
    name: "Nilmadi Bhasma",
    category: "bahumulya",
    categoryName: "Bahumulya",
    verifiedNote:
      "Precious gem and noble metal classical Bhasma preparation.",
    hasGold: true,
    moqOptions: makeBahumulyaMoq(250, [250, 500, 1000]),
    moqLabel: "MOQ: 250 gm",
  },
  {
    id: "panna-bhasma",
    name: "Panna Bhasma",
    category: "bahumulya",
    categoryName: "Bahumulya",
    verifiedNote:
      "Precious gem and noble metal classical Bhasma preparation.",
    hasGold: true,
    moqOptions: makeBahumulyaMoq(250, [250, 500, 1000]),
    moqLabel: "MOQ: 250 gm",
  },
  {
    id: "mukta-moti-bhasma",
    name: "Mukta Bhasma",
    category: "bahumulya",
    categoryName: "Bahumulya",
    verifiedNote:
      "Precious gem and noble metal classical Bhasma preparation (Mukta / Moti Bhasma).",
    hasGold: true,
    aliases: ["Mukta (Moti) Bhasma", "Moti Bhasma"],
    moqOptions: makeBahumulyaMoq(500, [500, 1000, 2000]),
    moqLabel: "MOQ: 500 gm",
  },
  {
    id: "pukhraj-bhasma",
    name: "Pukhraj Bhasma",
    category: "bahumulya",
    categoryName: "Bahumulya",
    verifiedNote:
      "Precious gem and noble metal classical Bhasma preparation.",
    hasGold: true,
    moqOptions: makeBahumulyaMoq(250, [250, 500, 1000]),
    moqLabel: "MOQ: 250 gm",
  },

  // 10. Swarna Yukta (8) — Independent Main Category (moved from Others)
  // MOQ: Minimum 1,000 tablets per order OR 100 gm for applicable bulk products;
  // Bottle packaging: 30 / 60 Tablets Bottle (MOQ 100 Bottles).
  {
    id: "rasraj-ras",
    name: "Rasraj Ras",
    category: "swarna-yukta",
    categoryName: "Swarna Yukta",
    image: "/images/products/swarnyukt-rasraj-ras.webp",
    secondaryImage: "/images/products/ras-raj-ras.webp",
    packSize: "30 Tablets / 10 Tablets",
    verifiedNote:
      "Classical gold-enriched Rasayana · Packshot label: Vata disorders & vitality support.",
    featured: true,
    hasGold: true,
    moqOptions: SWARNA_YUKTA_MOQ_OPTIONS,
    moqLabel: "MOQ: 1,000 Tablets / 100 gm Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "vasant-kusumakar-ras",
    name: "Vasant Kusumakar Ras",
    category: "swarna-yukta",
    categoryName: "Swarna Yukta",
    image: "/images/products/basant-kusumakar.webp",
    packSize: "10 Tablets",
    verifiedNote:
      "Classical gold preparation · Packshot label: Blood sugar & strength support.",
    featured: true,
    hasGold: true,
    moqOptions: SWARNA_YUKTA_MOQ_OPTIONS,
    moqLabel: "MOQ: 1,000 Tablets / 100 gm Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  {
    id: "vrhat-vat-chintamani-ras",
    name: "Vrhat Vat Chintamani Ras",
    category: "swarna-yukta",
    categoryName: "Swarna Yukta",
    image: "/images/products/vr-vat-chintamani.webp",
    packSize: "10 Tablets",
    verifiedNote:
      "Classical gold preparation · Packshot label: Vata balance & nervous system support.",
    featured: true,
    hasGold: true,
    moqOptions: SWARNA_YUKTA_MOQ_OPTIONS,
    moqLabel: "MOQ: 1,000 Tablets / 100 gm Bulk · 100 Bottles",
    bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
  },
  ...makeProducts(
    [
      "Kumar Kalyan Ras",
      "Lakshmi Vilas Ras (Swarna Yukta)",
      "Yogendra Ras",
      "Brahmi Vati (Swarna Yukta)",
      "Swarna Malini Vasant Ras",
    ],
    "swarna-yukta",
    "Swarna Yukta",
    "Gold-enriched classical Ayurvedic formulation.",
    {
      hasGold: true,
      moqOptions: SWARNA_YUKTA_MOQ_OPTIONS,
      moqLabel: "MOQ: 1,000 Tablets / 100 gm Bulk · 100 Bottles",
      bottlePackaging: BOTTLE_PACKAGING_OPTIONS,
    }
  ),

  // 11. Others (12 remaining: Pishti 4 + Pak / Avaleha 8)
  ...makeProducts(
    [
      "Praval Pishti",
      "Mukta Shukti Pishti",
      "Jaharmohra Pishti",
      "Kahrva Pishti",
    ],
    "others",
    "Others",
    "Finely ground classical gem and mineral preparation.",
    {
      subcategory: "pishti",
      subcategoryName: "Pishti",
    }
  ),

  ...makeProducts(
    [
      "Arand Paak",
      "Gulkand",
      "Chyawanprash Avaleh",
      "Badam Paak",
      "Vasa Avaleh",
      "Musli Paak",
      "Supari Paak",
      "Haridrakhand",
    ],
    "others",
    "Others",
    "Classical herbal paste and confection preparation.",
    {
      subcategory: "pak-avaleha",
      subcategoryName: "Pak / Avaleha",
    }
  ),
];

export const PRODUCTS: Product[] = RAW_PRODUCTS;

export const FEATURED_PRODUCTS: Product[] = PRODUCTS.filter((p) => p.featured);

export function getCategoryBySlug(slug?: string): ProductCategory | undefined {
  if (!slug) return undefined;
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductImage(
  product: Product,
  categoriesList?: ProductCategory[]
): string {
  if (product.image) return product.image;
  const sourceCategories = categoriesList ?? CATEGORIES;
  const cat = sourceCategories.find((c) => c.slug === product.category);
  return cat?.image ?? "/images/brand/background-scene.webp";
}

export function getPrimaryMoq(product: Product): MoqOption {
  return product.moqOptions[0] ?? STANDARD_BULK_KG_OPTION;
}

export function formatMoqUnitValue(qty: number, unit: MoqUnit): string {
  return `${qty.toLocaleString("en-IN")} ${unit}`;
}

export function matchesProductSearch(product: Product, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const aliases = product.aliases?.join(" ") ?? "";
  const hay = `${product.name} ${aliases} ${product.categoryName} ${product.subcategoryName ?? ""}`.toLowerCase();
  return hay.includes(q);
}
