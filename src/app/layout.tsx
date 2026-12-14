import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { FloatingActionDock } from "@/components/FloatingActionDock";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { WelcomeLoader } from "@/components/WelcomeLoader";
import {
  B2B_CORE_KEYWORDS,
  SITE_URL,
  buildOrganizationAndWebsiteJsonLd,
} from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#112f22",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Ayurco Pharma | B2B Bulk Ayurvedic Manufacturer & Wholesale Supplier (MOQ 5 kg+)",
    template: "%s",
  },
  description:
    "Direct B2B manufacturer & wholesale supplier of 200+ classical Shastrokt Ayurvedic formulations in Hathras since 1995. Minimum order 5 kg per formulation with no maximum limit across Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, and Swarna Yukta Yog.",
  keywords: B2B_CORE_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Ayurco Pharma",
    title:
      "Ayurco Pharma | B2B Bulk Ayurvedic Manufacturer & Wholesale (MOQ 5 kg+)",
    description:
      "Wholesale & third-party contract supply of 200+ classical Ayurvedic formulations. Minimum quantity 5 kg, unlimited bulk capacity.",
    images: [
      {
        url: "/images/brand/background-scene.webp",
        width: 1600,
        height: 900,
        alt: "Ayurco Pharma — B2B Bulk Shastrokt Ayurveda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayurco Pharma | B2B Bulk Ayurveda (MOQ 5 kg+ · No Limit)",
    description:
      "200+ classical Ayurvedic formulations for wholesale, hospital pharmacies, and contract manufacturing since 1995.",
    images: ["/images/brand/background-scene.webp"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = buildOrganizationAndWebsiteJsonLd();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-ivory-50 text-ink-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest-900 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-ivory-50"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <MotionProvider>
          <WelcomeLoader />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActionDock />
        </MotionProvider>
      </body>
    </html>
  );
}
