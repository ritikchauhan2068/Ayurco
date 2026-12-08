import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalogue } from "@/components/ProductsCatalogue";

export const metadata: Metadata = {
  title: "Products | 91 Classical Ayurvedic Formulations — Ayurco Pharma",
  description:
    "Browse Ayurco Pharma's complete catalogue of 91 Ayurvedic formulations across Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, and Swarna Yukta Yog.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-ivory-linen pt-36 text-center text-sm text-ink-500">
          Loading Ayurco Pharma catalogue...
        </div>
      }
    >
      <ProductsCatalogue />
    </Suspense>
  );
}
