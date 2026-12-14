import { COMPANY_INFO } from "@/data/company";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
} from "@/data/products";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  process.env.APP_URL ??
  "https://auyrcopharma-5.onrender.com";

export const B2B_CORE_KEYWORDS: string[] = [
  "Ayurco Pharma",
  "B2B Ayurvedic manufacturer India",
  "bulk Ayurvedic medicine supplier",
  "wholesale Ayurvedic formulations",
  "Ayurvedic products 5 kg MOQ",
  "bulk Ayurvedic supplier no maximum limit",
  "Ayurvedic contract manufacturing Hathras",
  "third party Ayurvedic manufacturing India",
  "private label Ayurvedic medicine supplier",
  "Shastrokt Ayurvedic wholesale supplier",
  "Bhasma bulk manufacturer",
  "Vati Gutika wholesale bulk",
  "Guggul tablets bulk supplier",
  "Parpati bulk manufacturer",
  "Churna bulk powder supplier 5 kg",
  "Kupipakva Rasayan wholesale",
  "Swarna Yukta Yog bulk supplier",
  "Bahumulya Bhasma wholesale",
  "Ras Rasayan bulk supplier",
  "Loh Mandur bulk manufacturer",
  "Pishti wholesale supplier",
  "Pak Avaleha bulk manufacturer",
  "Ayurvedic bulk supplier Uttar Pradesh",
  "Ayurvedic raw and classical bulk medicine",
  "hospital pharmacy Ayurvedic bulk supplier",
];

export const ALL_PRODUCT_KEYWORDS: string[] = [
  ...B2B_CORE_KEYWORDS,
  ...CATEGORIES.map((c) => `${c.name} bulk supplier`),
  ...OTHERS_SUBCATEGORIES.map((s) => `${s.name} wholesale supplier`),
  ...PRODUCTS.flatMap((p) => [
    p.name,
    `${p.name} bulk`,
    `${p.name} wholesale supplier`,
  ]),
];

export function buildOrganizationAndWebsiteJsonLd() {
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
          "B2B Shastrokt Ayurvedic manufacturer & bulk wholesale supplier since 1995. 200+ classical formulations with 5 kg minimum order quantity and no upper limit.",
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
          ...CATEGORIES.map((c) => `${c.name} (${c.hindiName})`),
          ...OTHERS_SUBCATEGORIES.map((s) => s.name),
          "Bulk Ayurvedic Supply (MOQ 5 kg)",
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

export function buildHomeB2BJsonLd() {
  const featuredB2BProducts = PRODUCTS.filter((p) => p.featured || p.image);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        name: "Ayurco Pharma B2B Bulk Classical Ayurvedic Formulations (MOQ 5 kg+)",
        description:
          "Wholesale and contract bulk supply of Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, and Swarna Yukta Yog. Minimum order 5 kg, no maximum limit.",
        numberOfItems: featuredB2BProducts.length,
        itemListElement: featuredB2BProducts.map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: product.name,
            category: product.subcategoryName ?? product.categoryName,
            description: `${product.name} bulk B2B supply (${product.categoryName}). Minimum order quantity 5 kg with no upper order limit. ${product.verifiedNote}`,
            image: `${SITE_URL}${product.image ?? "/images/brand/background-scene.webp"}`,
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
                minValue: 5,
                unitCode: "KGM",
                unitText: "kg (Minimum 5 kg, No Upper Limit)",
              },
              seller: {
                "@type": "Organization",
                name: "Ayurco Pharma",
              },
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is the minimum order quantity (MOQ) at Ayurco Pharma?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our B2B minimum order quantity is 5 kg per formulation, with no maximum order limit. Buyers can order from 5 kg pilot batches up to multi-ton commercial wholesale lots.",
            },
          },
          {
            "@type": "Question",
            name: "Which classical Ayurvedic products are available for bulk B2B order?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Ayurco Pharma supplies 200+ classical Shastrokt formulations across Bhasma (Abhrak Bhasma, Loh Bhasma, Swarna Makshik Bhasma), Vati-Gutika (Arogyavardhini Vati, Chandraprabha Vati), Guggul (Kanchanar Guggul, Yograj Guggul, Triphala Guggul), Parpati, Churna (Ashwagandha Churna, Triphala Churna, Avipattikar Churna), Kupipakva (Ras Sindur, Siddha Makardhwaj), and Swarna Yukta Yog (Rasraj Ras, Vasant Kusumakar Ras).",
            },
          },
          {
            "@type": "Question",
            name: "Does Ayurco Pharma offer bulk packaging and private-label contract manufacturing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We dispatch in bulk moisture-barrier foil pouches (5 kg+), 25 kg / 50 kg HDPE drums, loose tablets/powders, as well as turnkey private-label jars and cartons under your brand name.",
            },
          },
        ],
      },
    ],
  };
}

export function buildProductsCatalogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Ayurco Pharma Complete B2B Ayurvedic Bulk Catalogue (MOQ 5 kg+)",
    description:
      "Full wholesale B2B directory of Ayurco Pharma classical Ayurvedic formulations across 7 categories. Minimum quantity 5 kg, no maximum order limit.",
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((product, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        name: product.name,
        sku: product.id,
        category: product.subcategoryName ?? product.categoryName,
        description: `${product.name} wholesale bulk supply by Ayurco Pharma. Minimum order 5 kg with unlimited batch scalability. ${product.verifiedNote}`,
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
            minValue: 5,
            unitCode: "KGM",
            unitText: "kg (MOQ 5 kg, No Upper Limit)",
          },
        },
      },
    })),
  };
}
