import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { B2B_CORE_KEYWORDS } from "@/lib/seo";

export const metadata: Metadata = {
  title: "B2B Bulk Orders & Wholesale Desk | Ayurco Pharma — Hathras, UP",
  description:
    "Contact Ayurco Pharma's B2B wholesale desk in Hathras (UP - 204211) for bulk orders starting at 5 kg with no upper limit, per-kg rate sheets, and third-party contract manufacturing.",
  keywords: B2B_CORE_KEYWORDS,
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
