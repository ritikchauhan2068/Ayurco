import type { Metadata } from "next";
import { AboutStory } from "@/components/AboutStory";

export const metadata: Metadata = {
  title: "About Ayurco Pharma | Heritage & Ayurvedic Manufacturing Since 1995",
  description:
    "Learn about Ayurco Pharma in Hathras, Uttar Pradesh — Founder Atalveer Singh, Directors Vivek & Bhanu Pratap Singh, and our 6-stage classical Shastrokt manufacturing process.",
  alternates: {
    canonical: "/about/",
  },
  openGraph: {
    title: "About Ayurco Pharma | Est. 1995, Hathras",
    description:
      "30+ years of classical Ayurvedic pharmaceutical manufacturing and B2B wholesale supply in Uttar Pradesh.",
    url: "/about/",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutStory />;
}
