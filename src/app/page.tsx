import type { Metadata } from "next";
import { CinematicHero } from "@/components/CinematicHero";
import { HomeShowcase } from "@/components/HomeShowcase";

export const metadata: Metadata = {
  title: "Ayurco Pharma | Authentic Shastrokt Ayurveda Since 1995",
  description:
    "Explore Ayurco Pharma's 91 classical Ayurvedic formulations — Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, and Swarna Yukta Yog. Crafted in Hathras since 1995.",
};

export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <HomeShowcase />
    </>
  );
}
