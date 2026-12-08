export type CategorySlug =
  | "bhasma"
  | "vati-gutika"
  | "guggul"
  | "parpati"
  | "churna"
  | "kupipakva"
  | "others";

export type SubcategorySlug =
  | "ras-rasayan"
  | "loh-mandur"
  | "pishti"
  | "pak-avaleha"
  | "swarna-yukta-yog"
  | "bahumulya-bhasma";

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  hindiName: string;
  description: string;
  image: string;
  count: number;
}

export interface ProductSubcategory {
  slug: SubcategorySlug;
  name: string;
  hindiName: string;
  description: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  categoryName: string;
  subcategory?: SubcategorySlug;
  subcategoryName?: string;
  image?: string;
  secondaryImage?: string;
  /** Strictly verified pack size printed on existing packshot image, if available */
  packSize?: string;
  /** Strictly verified short label from existing packshot image or category context */
  verifiedNote: string;
  featured?: boolean;
  hasGold?: boolean;
}

export const CATEGORIES: ProductCategory[] = [
  {
    slug: "bhasma",
    name: "Bhasma",
    hindiName: "भस्म",
    description: "Traditional calcined mineral and metal preparations.",
    image: "/images/categories/bhasma.webp",
    count: 9,
  },
  {
    slug: "vati-gutika",
    name: "Vati-Gutika",
    hindiName: "वटी-गुटिका",
    description: "Classical Ayurvedic tablets and pellets.",
    image: "/images/categories/vati-gutika.webp",
    count: 12,
  },
  {
    slug: "guggul",
    name: "Guggul",
    hindiName: "गुग्गुल",
    description: "Natural Guggul resin based classical preparations.",
    image: "/images/categories/guggul.webp",
    count: 7,
  },
  {
    slug: "parpati",
    name: "Parpati",
    hindiName: "पर्पटी",
    description: "Thin flaky layered classical Ayurvedic preparations.",
    image: "/images/categories/parpati.webp",
    count: 5,
  },
  {
    slug: "churna",
    name: "Churna",
    hindiName: "चूर्ण",
    description: "Finely ground single and polyherbal powder formulations.",
    image: "/images/categories/churna.webp",
    count: 11,
  },
  {
    slug: "kupipakva",
    name: "Kupipakva",
    hindiName: "कुपिपाक्व",
    description: "Classical glass-flask (Kupi) processed formulations.",
    image: "/images/categories/kupipakva.webp",
    count: 5,
  },
  {
    slug: "others",
    name: "Others",
    hindiName: "अन्य",
    description:
      "Specialized Ras Rasayan, Loh-Mandur, Pishti, Pak-Avaleha, Swarna Yukta Yog & Bahumulya Bhasma.",
    image: "/images/brand/background-scene.webp",
    count: 42,
  },
];

export const OTHERS_SUBCATEGORIES: ProductSubcategory[] = [
  {
    slug: "ras-rasayan",
    name: "Ras Rasayan",
    hindiName: "रस रसायन",
    description: "Mineral-based classical rejuvenating formulations.",
  },
  {
    slug: "loh-mandur",
    name: "Loh / Mandur",
    hindiName: "लोह / मण्डूर",
    description: "Classical iron-based Ayurvedic preparations.",
  },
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
  {
    slug: "swarna-yukta-yog",
    name: "Swarna Yukta Yog",
    hindiName: "स्वर्ण युक्त योग",
    description: "Gold-enriched classical Ayurvedic formulations.",
    image: "/images/products/swarnyukt-rasraj-ras.webp",
  },
  {
    slug: "bahumulya-bhasma",
    name: "Bahumulya Bhasma",
    hindiName: "बहुमूल्य भस्म",
    description: "Precious gem and noble metal Bhasma preparations.",
  },
];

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
  subcategory?: SubcategorySlug,
  subcategoryName?: string,
  hasGold?: boolean
): Product[] {
  return names.map((name) => ({
    id: slugify(name),
    name,
    category,
    categoryName,
    subcategory,
    subcategoryName,
    verifiedNote: defaultNote,
    hasGold,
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

  // 2. Vati-Gutika (11 live-site + Shoolvarjani Vati from local packshot = 12)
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
    "Classical Ayurvedic tablet and gutika formulation."
  ),

  // 3. Guggul (7)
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
  },
  ...makeProducts(
    ["Mahayograj Guggul"],
    "guggul",
    "Guggul",
    "Natural Guggul resin based classical preparation."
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

  // 7. Others (42 across 6 subcategories)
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
    "others",
    "Others",
    "Mineral-based classical rejuvenating formulation.",
    "ras-rasayan",
    "Ras Rasayan"
  ),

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
    "others",
    "Others",
    "Classical iron-based therapeutic preparation.",
    "loh-mandur",
    "Loh / Mandur"
  ),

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
    "pishti",
    "Pishti"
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
    "pak-avaleha",
    "Pak / Avaleha"
  ),

  // Swarna Yukta Yog (8) - with verified packshots for Rasraj Ras, Vasant Kusumakar Ras, Vrhat Vat Chintamani Ras
  {
    id: "rasraj-ras",
    name: "Rasraj Ras",
    category: "others",
    categoryName: "Others",
    subcategory: "swarna-yukta-yog",
    subcategoryName: "Swarna Yukta Yog",
    image: "/images/products/swarnyukt-rasraj-ras.webp",
    secondaryImage: "/images/products/ras-raj-ras.webp",
    packSize: "30 Tablets / 10 Tablets",
    verifiedNote:
      "Classical gold-enriched Rasayana · Packshot label: Vata disorders & vitality support.",
    featured: true,
    hasGold: true,
  },
  {
    id: "vasant-kusumakar-ras",
    name: "Vasant Kusumakar Ras",
    category: "others",
    categoryName: "Others",
    subcategory: "swarna-yukta-yog",
    subcategoryName: "Swarna Yukta Yog",
    image: "/images/products/basant-kusumakar.webp",
    packSize: "10 Tablets",
    verifiedNote:
      "Classical gold preparation · Packshot label: Blood sugar & strength support.",
    featured: true,
    hasGold: true,
  },
  {
    id: "vrhat-vat-chintamani-ras",
    name: "Vrhat Vat Chintamani Ras",
    category: "others",
    categoryName: "Others",
    subcategory: "swarna-yukta-yog",
    subcategoryName: "Swarna Yukta Yog",
    image: "/images/products/vr-vat-chintamani.webp",
    packSize: "10 Tablets",
    verifiedNote:
      "Classical gold preparation · Packshot label: Vata balance & nervous system support.",
    featured: true,
    hasGold: true,
  },
  ...makeProducts(
    [
      "Kumar Kalyan Ras",
      "Lakshmi Vilas Ras (Swarna Yukta)",
      "Yogendra Ras",
      "Brahmi Vati (Swarna Yukta)",
      "Swarna Malini Vasant Ras",
    ],
    "others",
    "Others",
    "Gold-enriched classical Ayurvedic formulation.",
    "swarna-yukta-yog",
    "Swarna Yukta Yog",
    true
  ),

  // Bahumulya Bhasma (7)
  ...makeProducts(
    [
      "Gomedmadi Bhasma",
      "Nilmadi Bhasma",
      "Panna Bhasma",
      "Pukhraj Bhasma",
      "Mukta (Moti) Bhasma",
      "Swarn Bhasma",
      "Rajat Bhasma",
    ],
    "others",
    "Others",
    "Precious gem and noble metal classical Bhasma preparation.",
    "bahumulya-bhasma",
    "Bahumulya Bhasma",
    true
  ),
];

export const PRODUCTS: Product[] = RAW_PRODUCTS;

export const FEATURED_PRODUCTS: Product[] = PRODUCTS.filter((p) => p.featured);

export function getCategoryBySlug(slug?: string): ProductCategory | undefined {
  if (!slug) return undefined;
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getProductImage(product: Product): string {
  if (product.image) return product.image;
  const cat = getCategoryBySlug(product.category);
  return cat?.image ?? "/images/brand/background-scene.webp";
}
