import { COMPANY_INFO } from "@/data/company";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
  getPrimaryMoq,
} from "@/data/products";
import type { PublicCatalogData } from "@/lib/catalog-mappers";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.APP_URL ??
  "https://auyrcopharma-5.onrender.com";

export const B2B_CORE_KEYWORDS: string[] = [
  "Ayurco Pharma",
  "B2B Ayurvedic manufacturer India",
  "bulk Ayurvedic medicine supplier",
  "wholesale Ayurvedic formulations",
  "Ayurvedic products 1 kg MOQ",
  "bulk Ayurvedic supplier no maximum limit",
  "Ayurvedic contract manufacturing Hathras",
  "third party Ayurvedic manufacturing India",
  "private label Ayurvedic medicine supplier",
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
  "Ayurvedic 30 tablets bottle 100 MOQ",
  "Ayurvedic 60 tablets bottle 100 MOQ",
  "Ayurvedic bulk supplier Uttar Pradesh",
  "hospital pharmacy Ayurvedic bulk supplier",
];

export const ALL_PRODUCT_KEYWORDS: string[] = [
  ...B2B_CORE_KEYWORDS,
  ...CATEGORIES.map((c) => `${c.name} bulk supplier`),
  ...OTHERS_SUBCATEGORIES.map((s) => `${s.name} wholesale supplier`),
  ...PRODUCTS.flatMap((p) => [
    p.name,
    ...(p.aliases ?? []),
    `${p.name} bulk`,
    `${p.name} wholesale supplier`,
  ]),
];

function getUnitCode(unit: string): string {
  switch (unit) {
    case "gm":
      return "GRM";
    case "kg":
      return "KGM";
    case "tablets":
      return "TAB";
    case "bottles":
      return "BO";
    default:
      return "KGM";
  }
}

function resolveAbsoluteImageUrl(src?: string): string {
  if (!src) return `${SITE_URL}/images/brand/background-scene.webp`;
  if (src.startsWith("http://") || src.startsWith("https://")) return src;
  return `${SITE_URL}${src.startsWith("/") ? src : `/${src}`}`;
}

export function buildOrganizationAndWebsiteJsonLd(catalog?: PublicCatalogData) {
  const categories = catalog?.categories ?? CATEGORIES;
  const subcategories = catalog?.subcategories ?? OTHERS_SUBCATEGORIES;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "WholesaleStore", "Manufacturer"],
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_INFO.name,
        url: SITE_URL,
        logo: `${SITE_URL}/images/brand/logo.webp`,
        image: `${SITE_URL}/images/brand/background-scene.webp`,
        description:
          "B2B Shastrokt Ayurvedic manufacturer & bulk wholesale supplier (30+ years legacy since 1995). 350+ classical formulations across 11 categories with product-specific MOQs and bottle packaging options.",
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
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: COMPANY_INFO.primaryPhone,
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        knowsAbout: [
          ...categories.map((c) => `${c.name} (${c.hindiName})`),
          ...subcategories.map((s) => s.name),
          "Bulk Ayurvedic Supply & Product-Specific MOQs",
          "Bottle Packaging (30 / 60 Tablets Bottle, MOQ 100 Bottles)",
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
        url: SITE_URL,
        name: "Ayurco Pharma B2B Bulk Ayurveda",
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

export function buildHomeB2BJsonLd(catalog?: PublicCatalogData) {
  const products = catalog?.products ?? PRODUCTS;
  const featuredB2BProducts = products.filter((p) => p.featured || p.image);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Ayurco Pharma B2B Bulk Classical Ayurvedic Formulations",
        description:
          "Wholesale and contract bulk supply across 11 main categories: Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, Loh / Mandur, Ras - Rasayan, Bahumulya, Swarna Yukta, and Others.",
        numberOfItems: featuredB2BProducts.length,
        itemListElement: featuredB2BProducts.map((product, index) => {
          const primaryMoq = getPrimaryMoq(product);
          return {
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Product",
              name: product.name,
              category: product.subcategoryName ?? product.categoryName,
              description: `${product.name} bulk B2B supply (${product.categoryName}). ${product.moqLabel}. ${product.verifiedNote}`,
              image: resolveAbsoluteImageUrl(product.image),
              url: `${SITE_URL}/products/?q=${encodeURIComponent(product.name)}`,
              brand: {
                "@type": "Brand",
                name: "Ayurco Pharma",
              },
              offers: {
                "@type": "Offer",
                businessFunction: "http://purl.org/goodrelations/v1#Sell",
                availability: "https://schema.org/InStock",
                priceCurrency: "INR",
                eligibleQuantity: {
                  "@type": "QuantitativeValue",
                  minValue: primaryMoq.minQty,
                  unitCode: getUnitCode(primaryMoq.unit),
                  unitText: product.moqLabel,
                },
                seller: {
                  "@type": "Organization",
                  name: "Ayurco Pharma",
                },
              },
            },
          };
        }),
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
              text: "Our minimum packaging order is 100 bottles for both 30 Tablets Bottle and 60 Tablets Bottle options on applicable tablet formulations.",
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

export function buildProductsCatalogJsonLd(catalog?: PublicCatalogData) {
  const products = catalog?.products ?? PRODUCTS;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ayurco Pharma Complete B2B Ayurvedic Bulk Catalogue (11 Categories)",
    description:
      "Full wholesale B2B directory of Ayurco Pharma classical Ayurvedic formulations across 11 main categories with product-specific MOQs and bottle packaging rules.",
    numberOfItems: products.length,
    itemListElement: products.map((product, idx) => {
      const primaryMoq = getPrimaryMoq(product);
      return {
        "@type": "ListItem",
        position: idx + 1,
        item: {
          "@type": "Product",
          name: product.name,
          sku: product.id,
          category: product.subcategoryName ?? product.categoryName,
          description: `${product.name} wholesale bulk supply by Ayurco Pharma. ${product.moqLabel}. ${product.verifiedNote}`,
          image: resolveAbsoluteImageUrl(product.image),
          url: `${SITE_URL}/products/?q=${encodeURIComponent(product.name)}`,
          brand: {
            "@type": "Brand",
            name: "Ayurco Pharma",
          },
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            businessFunction: "http://purl.org/goodrelations/v1#Sell",
            priceCurrency: "INR",
            eligibleQuantity: {
              "@type": "QuantitativeValue",
              minValue: primaryMoq.minQty,
              unitCode: getUnitCode(primaryMoq.unit),
              unitText: product.moqLabel,
            },
          },
        },
      };
    }),
  };
}
