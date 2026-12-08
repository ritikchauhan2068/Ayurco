import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Ayurco Pharma — Hathras, Uttar Pradesh",
  description:
    "Contact Ayurco Pharma at Nagla Sardar, Kachaura, Hathras (UP - 204211). Call +91 8433494225 or enquire via WhatsApp for Ayurvedic product details, pricing, and bulk orders.",
};

export default function ContactPage() {
  return <ContactSection />;
}
