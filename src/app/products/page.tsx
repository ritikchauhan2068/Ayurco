import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalogue } from "@/components/ProductsCatalogue";
import { getPublicCatalog } from "@/lib/catalog";
import { ALL_PRODUCT_KEYWORDS, buildProductsCatalogJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "B2B Bulk Ayurvedic Products (MOQ 1 kg+ · No Limit) | 350+ Formulations — Ayurco Pharma",
  description:
    "Browse Ayurco Pharma's wholesale B2B Ayurvedic catalogue across 11 independent main categories including Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, Loh / Mandur, Ras - Rasayan, Bahumulya, and Swarna Yukta. Standard 1 kg bulk MOQ, product-wise gram/tablet MOQs, and 100-bottle packaging.",
  keywords: ALL_PRODUCT_KEYWORDS,
  alternates: {
    canonical: "/products/",
  },
  openGraph: {
    title:
      "B2B Wholesale Ayurvedic Catalogue (11 Categories · Product-Wise MOQ) | Ayurco Pharma",
    description:
      "Bulk factory supply across 11 independent classical Ayurvedic categories with standard 1 kg bulk MOQ, Bahumulya gram MOQs, Swarna Yukta rules, and 100-bottle packaging.",
    url: "/products/",
    type: "website",
  },
};

export default async function ProductsPage() {
  const catalog = await getPublicCatalog();
  const catalogJsonLd = buildProductsCatalogJsonLd(catalog);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(catalogJsonLd) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-ivory-linen pt-36 text-center text-sm text-ink-500">
            Loading Ayurco Pharma B2B catalogue...
          </div>
        }
      >
        <ProductsCatalogue />
      </Suspense>
    </>
  );
}
