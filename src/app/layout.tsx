import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { CatalogProvider } from "@/components/CatalogProvider";
import { FloatingActionDock } from "@/components/FloatingActionDock";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import PublicChrome from "@/components/PublicChrome";
import { WelcomeLoader } from "@/components/WelcomeLoader";
import { getPublicCatalog } from "@/lib/catalog";
import {
  B2B_CORE_KEYWORDS,
  GOOGLE_SITE_VERIFICATION,
  OPTIONAL_GA_ID,
  SITE_URL,
  buildOrganizationAndWebsiteJsonLd,
  safeJsonLd,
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
      "Ayurco Pharma | B2B Bulk Ayurvedic Manufacturer & Wholesale Supplier (MOQ 1 kg+)",
    template: "%s",
  },
  description:
    "Direct B2B manufacturer & wholesale supplier of 350+ classical Shastrokt Ayurvedic formulations in Hathras (30+ years since 1995) across 11 main categories including Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, Loh / Mandur, Ras - Rasayan, Bahumulya, and Swarna Yukta. Standard bulk MOQ 1 kg, product-specific MOQs & 100-bottle packaging.",
  keywords: B2B_CORE_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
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
      "Ayurco Pharma | B2B Bulk Ayurvedic Manufacturer & Wholesale (MOQ 1 kg+)",
    description:
      "Wholesale & third-party contract supply of 350+ classical Ayurvedic formulations (30+ years legacy). Standard bulk MOQ 1 kg with product-specific MOQs.",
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
    title: "Ayurco Pharma | B2B Bulk Ayurveda (MOQ 1 kg+ · No Limit)",
    description:
      "350+ classical Ayurvedic formulations for wholesale, hospital pharmacies, and contract manufacturing (30+ years since 1995).",
    images: ["/images/brand/background-scene.webp"],
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const catalog = await getPublicCatalog();
  const structuredData = buildOrganizationAndWebsiteJsonLd(catalog);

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
          dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }}
        />

        {OPTIONAL_GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${OPTIONAL_GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${OPTIONAL_GA_ID}');`}
            </Script>
          </>
        )}

        <MotionProvider>
          <CatalogProvider catalog={catalog}>
            <PublicChrome>
              <WelcomeLoader />
              <Navbar />
            </PublicChrome>
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <PublicChrome>
              <Footer />
              <FloatingActionDock />
            </PublicChrome>
          </CatalogProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
