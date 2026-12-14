import type { Metadata } from "next";
import { CinematicHero } from "@/components/CinematicHero";
import { HomeShowcase } from "@/components/HomeShowcase";
import { ALL_PRODUCT_KEYWORDS, buildHomeB2BJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Ayurco Pharma | B2B Bulk Ayurvedic Manufacturer & Wholesale Supplier (5 kg MOQ, No Limit)",
  description:
    "Order bulk Shastrokt Ayurvedic formulations direct from Ayurco Pharma (Hathras, Est. 1995). Minimum quantity 5 kg with no upper limit across 200+ Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, and Swarna Yukta Yog.",
  keywords: ALL_PRODUCT_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Ayurco Pharma | B2B Bulk Ayurvedic Wholesale & Manufacturing (MOQ 5 kg+)",
    description:
      "Direct factory bulk supply of 200+ classical Ayurvedic formulations starting at 5 kg minimum order with unlimited commercial scale.",
    url: "/",
    type: "website",
  },
};

export default function HomePage() {
  const homeJsonLd = buildHomeB2BJsonLd();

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
