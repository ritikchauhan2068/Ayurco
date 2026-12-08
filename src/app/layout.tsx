import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { FloatingActionDock } from "@/components/FloatingActionDock";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { Navbar } from "@/components/Navbar";
import { COMPANY_INFO } from "@/data/company";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://auyrcopharma-5.onrender.com";

export const viewport: Viewport = {
  themeColor: "#112f22",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ayurco Pharma | Authentic Shastrokt Ayurveda Since 1995",
    template: "%s",
  },
  description:
    "Ayurco Pharma crafts 91 classical Shastrokt Ayurvedic formulations in Hathras, Uttar Pradesh since 1995. Explore Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, and Swarna Yukta Yog.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Ayurco Pharma",
    title: "Ayurco Pharma | Authentic Shastrokt Ayurveda Since 1995",
    description:
      "Classical Ayurvedic formulations prepared with traditional Vaidya supervision and disciplined quality standards since 1995.",
    images: [
      {
        url: "/images/brand/background-scene.webp",
        width: 1600,
        height: 900,
        alt: "Ayurco Pharma — Authentic Ayurveda",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayurco Pharma | Authentic Shastrokt Ayurveda",
    description:
      "91 classical Ayurvedic formulations crafted in Hathras since 1995.",
    images: ["/images/brand/background-scene.webp"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY_INFO.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/brand/logo.webp`,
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
    sameAs: [
      COMPANY_INFO.social.instagram,
      COMPANY_INFO.social.whatsappChannel,
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory-50 text-ink-900 antialiased">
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
