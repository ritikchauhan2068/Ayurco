import { COMPANY_INFO } from "@/data/company";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from "@/data/products";
import type { PublicCatalogData } from "@/lib/catalog-mappers";

function normalizeSiteUrl(raw?: string): string {
  const fallback = "https://ayurcopharma.com";
  if (!raw || !raw.trim()) return fallback;
  const trimmed = raw.trim().replace(/\/+$/, "");
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return fallback;
    }
    return parsed.origin;
  } catch {
    return fallback;
  }
}

/**
 * Single central production URL configuration.
 * Set NEXT_PUBLIC_SITE_URL (preferred) or APP_URL to your live canonical domain.
 */
export const SITE_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.APP_URL
);

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

export const OPTIONAL_GA_ID = (() => {
  const raw = process.env.NEXT_PUBLIC_GA_ID?.trim();
  if (!raw) return undefined;
  return /^(G-[A-Z0-9]+|GT-[A-Z0-9]+)$/i.test(raw) ? raw : undefined;
})();

export const B2B_CORE_KEYWORDS: string[] = [
  "Ayurco Pharma",
  "Ayurvedic products wholesale",
  "Ayurvedic bulk product supplier",
  "Ayurvedic pharmaceutical products",
  "B2B Ayurvedic products",
  "Ayurvedic product supplier in Hathras",
  "Ayurvedic wholesale supplier in Uttar Pradesh",
  "Ayurvedic contract manufacturing Hathras",
  "third party Ayurvedic manufacturing India",
  "Shastrokt Ayurvedic wholesale supplier",
  "Bhasma bulk manufacturer",
  "Vati Gutika wholesale bulk",
  "Guggul tablets bulk supplier",
  "Parpati bulk manufacturer",
  "Churna bulk powder supplier 1 kg",
  "Kupipakva Rasayan wholesale",
  "Swarna Yukta bulk supplier",
  "Bahumulya Bhasma wholesale",
  "Ras Rasayan bulk supplier",
  "Loh Mandur bulk manufacturer",
  "Pishti wholesale supplier",
  "Pak Avaleha bulk manufacturer",
];

export const ALL_PRODUCT_KEYWORDS: string[] = [
  ...B2B_CORE_KEYWORDS,
  ...CATEGORIES.map((c) => `${c.name} bulk supplier`),
  ...OTHERS_SUBCATEGORIES.map((s) => `${s.name} wholesale supplier`),
  ...PRODUCTS.flatMap((p) => [
    p.name,
    ...(p.aliases ?? []),
    `${p.name} wholesale`,
  ]),
];

/** Safely serializes JSON-LD to prevent script-tag breakout. */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function resolveAbsoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}

export function resolveAbsoluteImageUrl(src?: string | null): string {
  if (!src) return `${SITE_URL}/images/brand/background-scene.webp`;
  if (/^https?:\/\//i.test(src)) return src;
  return `${SITE_URL}${src.startsWith("/") ? src : `/${src}`}`;
}

export function getProductCanonicalPath(product: Pick<Product, "id" | "slug">): string {
  return `/products/${encodeURIComponent(product.slug || product.id)}/`;
}

export function getCategoryCanonicalPath(category: Pick<ProductCategory, "slug">): string {
  return `/categories/${encodeURIComponent(category.slug)}/`;
}

export function getDefaultProductSeo(product: Product) {
  const categoryLabel = product.subcategoryName ?? product.categoryName;
  const rawTitle =
    product.seoTitle?.trim() ||
    `${product.name} Bulk Supplier | ${categoryLabel} — Ayurco Pharma`;
  const title = rawTitle.length > 72 ? `${product.name} | Ayurco Pharma` : rawTitle;

  const baseDesc =
    product.description?.trim() ||
    `${product.name} by Ayurco Pharma (${categoryLabel}). ${product.moqLabel}. ${product.verifiedNote}`;
  const description = (product.seoDescription?.trim() || baseDesc).slice(0, 160);

  const imageAlt =
    product.imageAlt?.trim() ||
    `${product.name} — Ayurco Pharma ${categoryLabel}`;

  const canonical =
    product.canonicalUrlOverride?.trim() || getProductCanonicalPath(product);

  const ogImage = resolveAbsoluteImageUrl(
    product.ogImage || product.image
  );

  return {
    title,
    description,
    imageAlt,
    canonical,
    ogImage,
    indexable: product.indexable !== false,
  };
}

export function getDefaultCategorySeo(category: ProductCategory) {
  const title =
    category.seoTitle?.trim() ||
    `${category.name} Wholesale & Bulk Supplier | Ayurco Pharma`;
  const baseDesc =
    category.description?.trim() ||
    `Browse Ayurco Pharma's ${category.name} B2B range manufactured in Hathras, Uttar Pradesh. ${category.moqSummary}. Request wholesale quotes.`;
  const description = (category.seoDescription?.trim() || baseDesc).slice(0, 160);
  const imageAlt =
    category.imageAlt?.trim() ||
    `${category.name} (${category.hindiName}) — Ayurco Pharma`;
  const canonical =
    category.canonicalUrlOverride?.trim() || getCategoryCanonicalPath(category);
  const ogImage = resolveAbsoluteImageUrl(category.ogImage || category.image);

  return {
    title,
    description,
    imageAlt,
    canonical,
    ogImage,
    indexable: category.indexable !== false,
  };
}

export function buildOrganizationAndWebsiteJsonLd(catalog?: PublicCatalogData) {
  const categories = catalog?.categories ?? CATEGORIES;
  const subcategories = catalog?.subcategories ?? OTHERS_SUBCATEGORIES;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "WholesaleStore"],
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_INFO.name,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/brand/logo.webp`,
        image: `${SITE_URL}/images/brand/background-scene.webp`,
        description:
          "Ayurvedic pharmaceutical manufacturer and B2B bulk wholesale supplier based in Hathras, Uttar Pradesh (Est. 1995). Supplying classical Shastrokt formulations across 11 categories with verified product-specific MOQs and bottle packaging options.",
        foundingDate: "1995",
        founder: {
          "@type": "Person",
          name: "Atalveer Singh",
        },
        email: COMPANY_INFO.email,
        telephone: COMPANY_INFO.primaryPhone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Nagla Sardar, Kachaura",
          addressLocality: "Hathras",
          addressRegion: "Uttar Pradesh",
          postalCode: "204211",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: COMPANY_INFO.coordinates.lat,
          longitude: COMPANY_INFO.coordinates.lng,
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        contactPoint: COMPANY_INFO.emails.map((emailAddr) => ({
          "@type": "ContactPoint",
          telephone: COMPANY_INFO.primaryPhone,
          email: emailAddr,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        })),
        knowsAbout: [
          ...categories.map((c) => `${c.name}${c.hindiName ? ` (${c.hindiName})` : ""}`),
          ...subcategories.map((s) => s.name),
          "Bulk Ayurvedic Supply",
          "B2B Ayurvedic Products",
          "Contract & Private Label Manufacturing",
        ],
        sameAs: [
          COMPANY_INFO.social.instagram,
          COMPANY_INFO.social.whatsappChannel,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Ayurco Pharma",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${SITE_URL}/products/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

/**
 * Home ItemList & FAQ JSON-LD.
 * Uses only verified product details; omits Offer/price fields for quote-only B2B products.
 */
export function buildHomeB2BJsonLd(catalog?: PublicCatalogData) {
  const products = catalog?.products ?? PRODUCTS;
  const featuredB2BProducts = products
    .filter((p) => (p.featured || p.image) && p.indexable !== false)
    .slice(0, 24);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Ayurco Pharma Classical Ayurvedic Formulations",
        description:
          "Bulk and wholesale Ayurvedic pharmaceutical formulations across 11 main categories.",
        numberOfItems: featuredB2BProducts.length,
        itemListElement: featuredB2BProducts.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: resolveAbsoluteUrl(getProductCanonicalPath(product)),
          name: product.name,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What are the minimum order quantities (MOQs) at Ayurco Pharma?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Standard bulk categories start at 1 kg minimum with no upper limit. Swarna Yukta formulations require a minimum of 1,000 tablets or 100 gm bulk per order. Bahumulya Bhasma products carry individual MOQs: Swarna Bhasma (10 gm), Rajat Bhasma (100 gm), Gomed Madi / Nilmadi / Panna / Pukhraj Bhasma (250 gm), and Mukta Bhasma (500 gm).",
            },
          },
          {
            "@type": "Question",
            name: "What is the minimum order quantity for bottle packaging?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our minimum packaging order is 100 bottles for 30, 40, 60, and 80 Tablets Bottle options on applicable tablet formulations (*Conditions apply).",
            },
          },
          {
            "@type": "Question",
            name: "Which main product categories are available for B2B wholesale?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ayurco Pharma offers 11 independent main categories: Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, Loh / Mandur, Ras - Rasayan, Bahumulya, Swarna Yukta, and Others (Pishti & Pak / Avaleha).",
            },
          },
        ],
      },
    ],
  };
}

/**
 * Catalogue page ItemList JSON-LD pointing to canonical product URLs.
 * No fabricated prices or Offer blocks for quote-only products.
 */
export function buildProductsCatalogJsonLd(catalog?: PublicCatalogData) {
  const products = (catalog?.products ?? PRODUCTS).filter(
    (p) => p.indexable !== false
  );
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Ayurco Pharma B2B Ayurvedic Bulk Catalogue",
    url: `${SITE_URL}/products/`,
    description:
      "Wholesale B2B directory of Ayurco Pharma classical Ayurvedic formulations across 11 main categories with product-specific MOQs and bottle packaging options.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: products.length,
      itemListElement: products.map((product, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: resolveAbsoluteUrl(getProductCanonicalPath(product)),
        name: product.name,
      })),
    },
  };
}

/**
 * Quote-only Product page structured data + BreadcrumbList.
 * Strictly avoids fabricating Offer, price, availability, ratings, or reviews.
 */
export function buildProductDetailJsonLd(
  product: Product,
  category?: ProductCategory
) {
  const seo = getDefaultProductSeo(product);
  const categoryName = product.subcategoryName ?? category?.name ?? product.categoryName;
  const categoryPath = getCategoryCanonicalPath({ slug: product.category });
  const productUrl = resolveAbsoluteUrl(getProductCanonicalPath(product));

  const additionalProperty: Array<{
    "@type": "PropertyValue";
    name: string;
    value: string;
  }> = [
    {
      "@type": "PropertyValue",
      name: "Minimum Order Quantity",
      value: product.moqLabel,
    },
  ];
  if (product.packSize) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Pack Size",
      value: product.packSize,
    });
  }
  if (product.hasGold) {
    additionalProperty.push({
      "@type": "PropertyValue",
      name: "Preparation Type",
      value: "Swarna Yukta",
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${SITE_URL}/products/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category?.name ?? product.categoryName,
            item: resolveAbsoluteUrl(categoryPath),
          },
          {
            "@type": "ListItem",
            position: 4,
            name: product.name,
            item: productUrl,
          },
        ],
      },
      {
        "@type": "Product",
        "@id": `${productUrl}#product`,
        name: product.name,
        sku: product.id,
        category: categoryName,
        description:
          product.description?.trim() ||
          `${product.name} (${categoryName}). ${product.moqLabel}. ${product.verifiedNote}`,
        image: [
          resolveAbsoluteImageUrl(product.image),
          ...(product.secondaryImage
            ? [resolveAbsoluteImageUrl(product.secondaryImage)]
            : []),
        ],
        url: productUrl,
        brand: {
          "@type": "Brand",
          name: COMPANY_INFO.name,
        },
        manufacturer: {
          "@id": `${SITE_URL}/#organization`,
        },
        additionalProperty,
      },
    ],
  };
}

export function buildCategoryDetailJsonLd(
  category: ProductCategory,
  products: Product[]
) {
  const categoryUrl = resolveAbsoluteUrl(getCategoryCanonicalPath(category));
  const indexableProducts = products.filter((p) => p.indexable !== false);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Products",
            item: `${SITE_URL}/products/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category.name,
            item: categoryUrl,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${categoryUrl}#collection`,
        name: `${category.name} — Ayurco Pharma`,
        description: category.description,
        url: categoryUrl,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: indexableProducts.length,
          itemListElement: indexableProducts.map((product, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: resolveAbsoluteUrl(getProductCanonicalPath(product)),
            name: product.name,
          })),
        },
      },
    ],
  };
}
