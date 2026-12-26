import type { Metadata } from "next";
import { ContractManufacturingView } from "@/components/ContractManufacturingView";
import { B2B_CORE_KEYWORDS } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "B2B Contract Manufacturing & Private Label (MOQ 1 kg+) | Ayurco Pharma",
  description:
    "Third-party and private-label Ayurvedic contract manufacturing since 1995. Start at 1 kg minimum batch size with no maximum limit across Bhasma, Vati-Gutika, Guggul, Parpati, Churna, and Kupipakva.",
  keywords: [
    ...B2B_CORE_KEYWORDS,
    "Ayurvedic third party contract manufacturer 1 kg MOQ",
    "private label Ayurvedic manufacturing Hathras",
  ],
  alternates: {
    canonical: "/contract-manufacturing/",
  },
};

export default function ContractManufacturingPage() {
  return <ContractManufacturingView />;
}
