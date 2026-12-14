import type { Metadata } from "next";
import { BlogCatalogue } from "@/components/BlogCatalogue";

export const metadata: Metadata = {
  title:
    "Blog | Ayurvedic Formulations, Shodhana & Manufacturing Guides — Ayurco Pharma",
  description:
    "Read Ayurco Pharma's B2B and classical Ayurvedic blog covering Churna and Guggul comparisons, Shodhit Dravya guides, Bhasma Pariksha quality checks, and third-party manufacturing.",
};

export default function BlogPage() {
  return <BlogCatalogue />;
}
