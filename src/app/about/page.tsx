import type { Metadata } from "next";
import { AboutStory } from "@/components/AboutStory";

export const metadata: Metadata = {
  title: "About Us | Ayurco Pharma Heritage, Founder & Manufacturing",
  description:
    "Discover the story of Ayurco Pharma since 1995 — Founder Atalveer Singh, Directors Vivek & Bhanu Pratap Singh, our 6-stage Shastrokt manufacturing process, and timeless Ayurvedic values.",
};

export default function AboutPage() {
  return <AboutStory />;
}
