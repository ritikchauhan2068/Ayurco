import type { Metadata } from "next";
import { CinematicHero } from "@/components/CinematicHero";
import { HomeShowcase } from "@/components/HomeShowcase";
import { getPublicCatalog } from "@/lib/catalog";
import { ALL_PRODUCT_KEYWORDS, buildHomeB2BJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Ayurco Pharma | B2B Bulk Ayurvedic Manufacturer & Wholesale Supplier (1 kg MOQ, No Limit)",
  description:
    "Order bulk Shastrokt Ayurvedic formulations direct from Ayurco Pharma (Hathras, Est. 1995) across 11 main categories including Loh / Mandur, Ras - Rasayan, Bahumulya (10–500 gm MOQ), and Swarna Yukta (1,000 tablets / 100 gm MOQ). Standard bulk MOQ 1 kg, 100-bottle packaging available.",
  keywords: ALL_PRODUCT_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Ayurco Pharma | B2B Bulk Ayurvedic Wholesale & Manufacturing (MOQ 1 kg+)",
    description:
      "Direct factory bulk supply of 350+ classical Ayurvedic formulations (30+ years since 1995) with standard 1 kg bulk MOQ and product-specific MOQs.",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <CinematicHero />
      <HomeShowcase />
    </>
  );
}
