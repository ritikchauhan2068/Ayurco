import type { Metadata } from "next";
import { BlogCatalogue } from "@/components/BlogCatalogue";

export const metadata: Metadata = {
  title:
    "Blog | Ayurvedic Formulations, Shodhana & Bulk Guides — Ayurco Pharma",
  description:
    "Technical guides from Ayurco Pharma covering classical Ayurvedic formulations, Shodhit Dravya purification, Bhasma Pariksha checks, and B2B bulk buying.",
  alternates: {
    canonical: "/blog/",
  },
  openGraph: {
    title: "Ayurco Pharma Blog | Ayurvedic Formulations & Shodhana Guides",
    description:
      "Classical formulation comparisons, raw material purification notes, and B2B procurement guides from our Hathras unit.",
    url: "/blog/",
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogCatalogue />;
}
