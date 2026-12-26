import type { Metadata } from "next";
import { CinematicHero } from "@/components/CinematicHero";
import { HomeShowcase } from "@/components/HomeShowcase";
import { getPublicCatalog } from "@/lib/catalog";
import { ALL_PRODUCT_KEYWORDS, buildHomeB2BJsonLd, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Ayurco Pharma | Ayurvedic Products Wholesale & Bulk Supplier (Hathras, UP)",
  description:
    "Ayurco Pharma is a B2B Ayurvedic pharmaceutical manufacturer and bulk wholesale supplier in Hathras, Uttar Pradesh since 1995. Order across 11 classical categories with verified product-specific MOQs and bottle packaging options.",
  keywords: ALL_PRODUCT_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Ayurco Pharma | Ayurvedic Products Wholesale & Bulk Supplier",
    description:
      "Direct factory supply of classical Ayurvedic formulations from Hathras, Uttar Pradesh (Est. 1995) with standard 1 kg bulk MOQ and product-specific MOQs.",
    url: "/",
    type: "website",
  },
};

export default async function HomePage() {
  const catalog = await getPublicCatalog();
  const homeJsonLd = buildHomeB2BJsonLd(catalog);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(homeJsonLd) }}
      />
      <CinematicHero />
      <HomeShowcase />
    </>
  );
}
