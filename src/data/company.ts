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
  quote: string;
  author: string;
  label: string;
  productMentioned?: string;
}

export const COMPANY_INFO = {
  name: "Ayurco Pharma",
  tagline: "Traditional Ayurveda · Est. 1995",
  subtitle:
    "Authentic Shastrokt Ayurvedic formulations crafted with classical discipline, pure botanicals, and modern quality assurance.",
  foundedYear: 1995,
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
  social: {
    whatsappChannel: "https://whatsapp.com/channel/0029VbBvSdr8KMqewmGYw80T",
    instagram: "https://www.instagram.com/ayurco_pharma20?igsh=YWFxcDF1dXM5cnc=",
    instagramHandle: "@ayurco_pharma20",
  },
  stats: [
    { value: "5000+", label: "Years of Vedic Tradition" },
    { value: "91", label: "Classical Formulations" },
    { value: "1995", label: "Serving Since" },
  ],
} as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: "01",
    title: "Shastrokt Formulations",
    description:
      "Every preparation follows classical Ayurvedic Shastras with zero compromise on authenticity.",
  },
  {
    number: "02",
    title: "Rigorous Quality",
    description:
      "Raw materials tested at each stage — from sourcing through processing to final dispatch.",
  },
  {
    number: "03",
    title: "30+ Year Legacy",
    description:
      "Trusted since 1995 by Ayurvedic practitioners, hospitals, and families across India.",
  },
  {
    number: "04",
    title: "Master Vaidyas",
    description:
      "Prepared under the supervision of experienced Vaidyas trained in traditional lineage.",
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
    detail: "91 verified classical formulations",
    image: "/images/products/basant-kusumakar.webp",
  },
];

/**
 * Customer testimonials carried directly from the existing live Ayurco Pharma website.
 */
export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Ayurvedic powders from Ayurco Pharma have transformed my wellness routine. The quality is exceptional and results are visible.",
    author: "Priya Sharma",
    label: "Verified Customer · Existing Website Review",
  },
  {
    quote:
      "I have been using their Triphala Churna for six months now. The purity and effectiveness is unmatched. Highly recommended!",
    author: "Rajesh Kumar",
    label: "Verified Customer · Existing Website Review",
    productMentioned: "Triphala Churna",
  },
  {
    quote:
      "Authentic Ayurvedic products that actually work. Customer service is also very helpful and knowledgeable.",
    author: "Anita Verma",
    label: "Verified Customer · Existing Website Review",
  },
  {
    quote:
      "As a practitioner, I trust Ayurco Pharma for their commitment to traditional preparation methods and quality standards.",
    author: "Dr. Suresh Patel",
    label: "Ayurvedic Practitioner · Existing Website Review",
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
  customMessage?: string;
}): string {
  const { topic = "general", productName, categoryName, customMessage } = params;
  let text = "";

  if (customMessage) {
    text = customMessage;
  } else if (productName) {
    const catNote = categoryName ? ` (${categoryName})` : "";
    switch (topic) {
      case "availability":
        text = `Namaste Ayurco Pharma! I would like to check availability for *${productName}*${catNote}.`;
        break;
      case "pricing":
        text = `Namaste Ayurco Pharma! Please share pricing and pack details for *${productName}*${catNote}.`;
        break;
      case "bulk":
        text = `Namaste Ayurco Pharma! I am interested in a bulk order for *${productName}*${catNote}. Please share wholesale details.`;
        break;
      default:
        text = `Namaste Ayurco Pharma! I would like product details and enquiry information for *${productName}*${catNote}.`;
        break;
    }
  } else {
    switch (topic) {
      case "bulk":
        text =
          "Namaste Ayurco Pharma! I would like to enquire about bulk / wholesale order pricing and dispatch.";
        break;
      case "distributorship":
        text =
          "Namaste Ayurco Pharma! I am interested in distributorship / dealership opportunities with Ayurco Pharma.";
        break;
      case "pricing":
        text =
          "Namaste Ayurco Pharma! Please share your product catalogue and pricing details.";
        break;
      default:
        text =
          "Namaste Ayurco Pharma! I would like to enquire about your Ayurvedic formulations.";
        break;
    }
  }

  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
