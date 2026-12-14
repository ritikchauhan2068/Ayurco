import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalogue } from "@/components/ProductsCatalogue";
import { ALL_PRODUCT_KEYWORDS, buildProductsCatalogJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "B2B Bulk Ayurvedic Products (MOQ 5 kg+ · No Limit) | 200+ Formulations — Ayurco Pharma",
  description:
    "Browse Ayurco Pharma's wholesale B2B Ayurvedic catalogue: Abhrak Bhasma, Arogyavardhini Vati, Kanchanar Guggul, Triphala Churna, Rasraj Ras, and 200+ classical formulations. Minimum order 5 kg, no maximum order limit.",
  keywords: ALL_PRODUCT_KEYWORDS,
  alternates: {
    canonical: "/products/",
  },
  openGraph: {
    title:
      "B2B Wholesale Ayurvedic Catalogue (5 kg MOQ, No Limit) | Ayurco Pharma",
    description:
      "Bulk factory supply across 7 classical Ayurvedic categories starting at 5 kg minimum order quantity.",
    url: "/products/",
    type: "website",
  },
};

export default function ProductsPage() {
  const catalogJsonLd = buildProductsCatalogJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd) }}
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
