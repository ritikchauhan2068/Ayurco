export interface TimelineMilestone {
  year: string;
  title: string;
  description: string;
}

export interface LeadershipProfile {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedIn?: string;
  quote?: string;
  since?: string;
}

export interface ManufacturingStage {
  step: string;
  title: string;
  sanskritLabel: string;
  description: string;
  detail: string;
  image: string;
}

export interface TestimonialItem {
  id?: string;
  quote: string;
  author: string;
  label: string;
  productMentioned?: string;
  rating?: number;
  sortOrder?: number;
  status?: "published" | "draft";
  createdAt?: string;
  updatedAt?: string;
}

export const COMPANY_INFO = {
  name: "Ayurco Pharma",
  tagline: "B2B Bulk Ayurveda · Est. 1995",
  subtitle:
    "Direct B2B manufacturer & wholesale supplier of 350+ authentic Shastrokt Ayurvedic formulations. Standard bulk MOQ 1 kg with product-specific MOQs for Swarna Yukta & Bahumulya.",
  foundedYear: 1995,
  moqKg: 1,
  moqLabel: "1 kg Minimum · No Upper Limit",
  address: "Nagla Sardar, Kachaura, Hathras, Uttar Pradesh - 204211",
  coordinates: {
    lat: 27.685788076194918,
    lng: 78.47778397546656,
    dms: '27°41\'08.8"N 78°28\'49.3"E',
  },
  phones: [
    "+91 7895938835",
    "+91 9568055562",
    "+91 7017275834",
    "+91 8433494225",
  ],
  primaryPhone: "+91 8433494225",
  primaryPhoneRaw: "918433494225",
  whatsappNumber: "918433494225",
  email: "Ayurcopharma@gmail.com",
  emails: ["Ayurcopharma@gmail.com", "bhanuparmar@ayurcopharma.com"],
  social: {
    whatsappChannel: "https://whatsapp.com/channel/0029VbBvSdr8KMqewmGYw80T",
    instagram: "https://www.instagram.com/ayurco_pharma20?igsh=YWFxcDF1dXM5cnc=",
    instagramHandle: "@ayurco_pharma20",
  },
  stats: [
    { value: "1 kg+", label: "Minimum Order" },
    { value: "30+", label: "Years Legacy" },
    { value: "350+", label: "B2B Formulations" },
  ],
} as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "1 kg MOQ · No Upper Limit",
    description:
      "Start from a flexible 1 kg minimum batch or scale directly to multi-ton commercial wholesale orders with zero quantity ceiling.",
  },
  {
    number: "02",
    title: "Shastrokt Formulations",
    description:
      "Every bulk preparation follows classical Ayurvedic Shastras under Vaidya supervision for dependable clinical potency.",
  },
  {
    number: "03",
    title: "Batch Quality Pariksha",
    description:
      "Raw botanicals and minerals are screened at intake, during Shodhana/Mardana, and prior to drum or bulk carton dispatch.",
  },
  {
    number: "04",
    title: "Direct Factory Supply",
    description:
      "Partnering since 1995 with 30+ companies, 150+ doctors, 20+ startups, Ayurvedic pharmacies, and pan-India wholesalers.",
  },
] as const;

export const DOSHAS = [
  {
    name: "Vata",
    elements: "Air · Space",
    summary: "Governs movement, breath, circulation, and the nervous system.",
  },
  {
    name: "Pitta",
    elements: "Fire · Water",
    summary: "Governs digestion, metabolism, clarity, and transformation.",
  },
  {
    name: "Kapha",
    elements: "Earth · Water",
    summary: "Governs structure, strength, stability, and natural immunity.",
  },
] as const;

export const FOUNDER: LeadershipProfile = {
  name: "Atalveer Singh",
  role: "Founder & Chief Vaidya",
  since: "Est. 1995",
  image: "/images/brand/founder-atalveer.webp",
  bio: "In 1995, Atalveer Singh began his journey in Ayurveda, driven by a deep passion for traditional healing and holistic wellness. Over the years, he overcame challenges and connected with renowned Vaidyas across India, enriching his mastery of authentic Shastrokt Ayurvedic practices.",
  quote:
    "Ayurveda is not just medicine — it is a way of living in harmony with nature.",
};

export const DIRECTORS: LeadershipProfile[] = [
  {
    name: "Vivek Pratap Singh",
    role: "Director",
    image: "/images/brand/director-vivek.webp",
    bio: "Continuing the legacy of Ayurco Pharma, Vivek Pratap Singh leads the partnership firm with a commitment to blending traditional Ayurvedic wisdom with modern manufacturing standards.",
    linkedIn:
      "https://www.linkedin.com/in/vivek-parmar-1173833b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  },
  {
    name: "Bhanu Pratap Singh",
    role: "Director",
    image: "/images/brand/director-bhanu.webp",
    bio: "Working alongside his brother as Director at Ayurco Pharma, Bhanu Pratap Singh oversees quality-first operations to deliver safe, reliable, and authentic Ayurvedic formulations.",
    linkedIn: "https://www.linkedin.com/in/bhanu-pratap-singh-34a884193/",
  },
];

export const TIMELINE: TimelineMilestone[] = [
  {
    year: "1995",
    title: "Foundation",
    description:
      "Atalveer Singh founded Ayurco Pharma in Hathras with a dedicated vision to revive and preserve authentic Shastrokt Ayurveda.",
  },
  {
    year: "2000",
    title: "Classical Expansion",
    description:
      "Expanded the classical formulation line to encompass specialized Bhasma, Parpati, and Kupipakva Rasayan preparations.",
  },
  {
    year: "2010",
    title: "Pan-India Trust",
    description:
      "Earned the deep trust of Ayurvedic practitioners, Vaidyas, and families across India through consistent purity.",
  },
  {
    year: "2024",
    title: "Next-Generation Stewardship",
    description:
      "Second-generation leadership under Directors Vivek Pratap Singh and Bhanu Pratap Singh carries the heritage forward with modern precision.",
  },
];

export const MANUFACTURING_STAGES: ManufacturingStage[] = [
  {
    step: "01",
    title: "Botanical Sourcing & Selection",
    sanskritLabel: "Dravya Sangraha",
    description:
      "Pure raw herbs, Guggulu resins, and classical minerals are sourced directly from trusted origins and inspected for authenticity.",
    detail: "Zero adulteration · Raw material screening",
    image: "/images/brand/hero-herbs.webp",
  },
  {
    step: "02",
    title: "Purification & Preparation",
    sanskritLabel: "Shodhana Vidhi",
    description:
      "Ingredients undergo traditional Ayurvedic Shodhana (purification) and careful cleaning before entering classical processing.",
    detail: "Shastrokt purification protocols",
    image: "/images/brand/background-scene.webp",
  },
  {
    step: "03",
    title: "Classical Formulation Processing",
    sanskritLabel: "Mardana & Puta",
    description:
      "Controlled grinding, bhavana, calcination, and kupi preparation supervised by experienced Vaidyas following classical texts.",
    detail: "Bhasma · Kupipakva · Vati · Guggul",
    image: "/images/categories/bhasma.webp",
  },
  {
    step: "04",
    title: "Multi-Stage Quality Checks",
    sanskritLabel: "Pariksha",
    description:
      "Every batch undergoes disciplined quality verification from raw material intake through in-process checks to final formulation.",
    detail: "Purity, consistency & batch verification",
    image: "/images/categories/kupipakva.webp",
  },
  {
    step: "05",
    title: "Protective Packaging",
    sanskritLabel: "Sanrakshan",
    description:
      "Formulations are hygienically filled into protective pharmaceutical-grade containers and labelled with clear formulation details.",
    detail: "Moisture-protected sealed jars & cartons",
    image: "/images/products/swarnyukt-rasraj-ras.webp",
  },
  {
    step: "06",
    title: "Finished Classical Products",
    sanskritLabel: "Shastrokt Siddhi",
    description:
      "Ready for Ayurvedic practitioners, clinics, wholesale partners, and families across India with direct dispatch support.",
    detail: "350+ verified classical formulations",
    image: "/images/products/basant-kusumakar.webp",
  },
];

/**
 * Customer testimonials carried directly from the existing live Ayurco Pharma website.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "We started with 1 kg trial lots of Guggul and Churna and scaled smoothly to 250 kg+ monthly reorders. Purity and dispatch consistency remain unmatched.",
    author: "Dr. Suresh Patel",
    label: "Medical Director · Ayurvedic Hospital Chain",
  },
  {
    quote:
      "Their bulk Triphala Churna and Arogyavardhini Vati arrive in moisture-sealed packs with consistent texture across every 50 kg commercial drum.",
    author: "Rajesh Sharma",
    label: "Procurement Head · Regional Ayurvedic Wholesale",
    productMentioned: "Triphala Churna",
  },
  {
    quote:
      "As a D2C Ayurveda startup, having a 1 kg MOQ with zero upper limit let us test six formulations quickly before scaling national inventory.",
    author: "Ananya Verma",
    label: "Co-Founder · Wellness Brand Partner",
  },
  {
    quote:
      "From Abhrak Bhasma to Swarna-yukta Rasraj Ras, our clinic dispensary relies exclusively on Ayurco Pharma for authentic Vaidya-supervised batches.",
    author: "Vaidya Mahendra Joshi",
    label: "Chief Vaidya · Classical Dispensary & Pharmacy",
  },
];

export type WhatsAppEnquiryTopic =
  | "general"
  | "product"
  | "availability"
  | "pricing"
  | "bulk"
  | "distributorship";

export function buildWhatsAppUrl(params: {
  topic?: WhatsAppEnquiryTopic;
  productName?: string;
  categoryName?: string;
  quantityKg?: string;
  quantityLabel?: string;
  packaging?: string;
  moqSummary?: string;
  customMessage?: string;
}): string {
  const {
    topic = "bulk",
    productName,
    categoryName,
    quantityKg,
    quantityLabel,
    packaging,
    moqSummary,
    customMessage,
  } = params;
  let text = "";
  const qtyText = quantityLabel
    ? ` — Quantity: *${quantityLabel}*`
    : quantityKg
      ? ` — Quantity: *${quantityKg} kg*`
      : moqSummary
        ? ` (${moqSummary})`
        : " (MOQ 1 kg+, No Limit)";
  const packText = packaging ? ` · Packaging: ${packaging}` : "";

  if (customMessage) {
    text = customMessage;
  } else if (productName) {
    const catNote = categoryName ? ` (${categoryName})` : "";
    switch (topic) {
      case "availability":
        text = `Namaste Ayurco Pharma! B2B Batch Availability Enquiry for *${productName}*${catNote}${qtyText}${packText}.`;
        break;
      case "pricing":
        text = `Namaste Ayurco Pharma! Please share B2B wholesale rate card and dispatch details for *${productName}*${catNote}${qtyText}${packText}.`;
        break;
      case "bulk":
        text = `Namaste Ayurco Pharma! B2B Order Enquiry for *${productName}*${catNote}${qtyText}${packText}. Please share wholesale quotation.`;
        break;
      default:
        text = `Namaste Ayurco Pharma! B2B Trade Enquiry for *${productName}*${catNote}${qtyText}${packText}.`;
        break;
    }
  } else {
    switch (topic) {
      case "bulk":
        text =
          "Namaste Ayurco Pharma! I would like a B2B bulk wholesale quote (1 kg minimum for standard bulk; product-specific MOQ for Swarna Yukta & Bahumulya; 100 bottles min for bottle packaging). Please share your wholesale rate list and dispatch terms.";
        break;
      case "distributorship":
        text =
          "Namaste Ayurco Pharma! I am interested in B2B wholesale distributorship / bulk institutional supply with Ayurco Pharma.";
        break;
      case "pricing":
        text =
          "Namaste Ayurco Pharma! Please share your B2B bulk catalogue and wholesale rate sheet with applicable MOQs.";
        break;
      default:
        text =
          "Namaste Ayurco Pharma! I have a B2B order enquiry. Please share product availability and wholesale terms.";
        break;
    }
  }

  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
