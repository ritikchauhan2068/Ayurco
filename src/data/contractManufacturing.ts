export interface ContractPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ContractCapability {
  id: string;
  title: string;
  sanskritLabel: string;
  summary: string;
  examples: string[];
  packagingFormats: string;
  image: string;
  catalogueHref: string;
}

export interface ContractWorkflowStep {
  step: string;
  title: string;
  sanskritLabel: string;
  description: string;
  deliverable: string;
}

export interface PackagingStandard {
  title: string;
  description: string;
  formats: string;
}

export interface ContractFaqItem {
  question: string;
  answer: string;
}

export interface PrivateLabelBottle {
  id: string;
  title: string;
  subtitle: string;
  moq: string;
  finish: string;
  idealFor: string;
  image: string;
  alt: string;
  prefillCategory: string;
}

export const TABLET_PER_BOTTLE_MIN = 40;
export const TABLET_PER_BOTTLE_MAX = 80;
export const TABLET_PER_BOTTLE_RULE = "40–80 Tablets / Bottle*";
export const TABLET_PER_BOTTLE_CONDITION =
  "*Conditions apply — final tablet count per bottle (minimum 40, maximum 80) depends on tablet size, formulation density, and container volume.";

export const PRIVATE_LABEL_SHOWCASE: PrivateLabelBottle[] = [
  {
    id: "hdpe-60-vati",
    title: "60 Tablets HDPE Bottle",
    subtitle: "Vati-Gutika · Classical Tablets",
    moq: "MOQ 100 Bottles · 40–80 Tabs/Bottle*",
    finish: "Induction seal · Ribbed child-safe cap · Custom wrap label · *Conditions apply",
    idealFor: "Arogyavardhini Vati, Chandraprabha Vati, Loh / Mandur & daily tablets",
    image: "/images/private-label/hdpe-60-vati.jpg",
    alt: "White 60-tablet HDPE bottle with private-label mockup reading Your Brand Name",
    prefillCategory: "Vati & Gutika",
  },
  {
    id: "pet-30-swarna",
    title: "Gold-Cap PET Bottle & Box (40–80 Tabs*)",
    subtitle: "Swarna Yukta · Ras Rasayan",
    moq: "MOQ 100 Bottles · 40–80 Tabs/Bottle*",
    finish: "Clear PET jar · Metallic gold cap · Embossed outer carton · *Conditions apply",
    idealFor: "Rasraj Ras, Vasant Kusumakar Ras, Yogendra Ras & premium lines",
    image: "/images/private-label/pet-30-swarna.jpg",
    alt: "Clear PET bottle with gold cap and carton box reading Your Brand Name",
    prefillCategory: "Kupipakva & Swarna Yog",
  },
  {
    id: "hdpe-60-guggul",
    title: "60 Tablets Guggulu Bottle",
    subtitle: "Guggulu Kalpa · Herbal Resins",
    moq: "MOQ 100 Bottles · 40–80 Tabs/Bottle*",
    finish: "Moisture-lock HDPE · Matte or gloss print · Batch & MRP coding · *Conditions apply",
    idealFor: "Yograj Guggul, Kanchnar Guggul, Triphala Guggul & Kaishore Guggul",
    image: "/images/private-label/hdpe-60-guggul.jpg",
    alt: "White 60-tablet Guggulu HDPE bottle with private-label mockup reading Your Brand Name",
    prefillCategory: "Guggulu Kalpa",
  },
];

export const CONTRACT_PILLARS: ContractPillar[] = [
  {
    number: "01",
    title: "Shastrokt Discipline Since 1995",
    subtitle: "Authentic Classical Texts",
    description:
      "Every batch manufactured for your brand adheres strictly to classical Ayurvedic texts — from authentic botanical sourcing to traditional Shodhana and Puta protocols.",
  },
  {
    number: "02",
    title: "End-to-End Private Labeling",
    subtitle: "Your Brand · Our Craftsmanship",
    description:
      "Launch or expand your Ayurvedic brand with turnkey formulation, filling, sealing, carton finishing, and batch-coded labeling executed under one roof in Hathras.",
  },
  {
    number: "03",
    title: "Vaidya-Supervised Batch Purity",
    subtitle: "Multi-Stage Pariksha",
    description:
      "Guided by Founder Atalveer Singh's Vaidya lineage and Directors Vivek & Bhanu Pratap Singh, every lot passes raw material screening, in-process checks, and final verification.",
  },
  {
    number: "04",
    title: "Scalable Commercial Batches",
    subtitle: "Clinics · Brands · Institutions",
    description:
      "Consistent batch records make reorders predictable — supporting emerging D2C Ayurveda startups, regional distributors, hospitals, and established wellness houses.",
  },
];

export const CONTRACT_CAPABILITIES: ContractCapability[] = [
  {
    id: "bhasma-pishti",
    title: "Bhasma & Pishti",
    sanskritLabel: "भस्म एवं पिष्टी",
    summary:
      "Calcinated mineral, shell, and herbo-mineral preparations processed through traditional Shodhana, Bhavana, and calibrated Puta cycles for classical fineness.",
    examples: [
      "Abhrak Bhasma",
      "Praval Pishti",
      "Godanti Bhasma",
      "Mukta Shukti Bhasma",
    ],
    packagingFormats: "Amber glass vials, moisture-locked HDPE jars (5g–100g+)",
    image: "/images/categories/bhasma.webp",
    catalogueHref: "/products?category=bhasma",
  },
  {
    id: "vati-gutika",
    title: "Vati & Gutika",
    sanskritLabel: "वटी एवं गुटिका",
    summary:
      "Precision herbal and herbo-mineral tablets bound using traditional decoctions and natural excipients for uniform weight, hardness, and disintegration.",
    examples: [
      "Chandraprabha Vati",
      "Arogyavardhani Vati",
      "Sanjeevani Vati",
      "Shoolvarjani Vati",
    ],
    packagingFormats: "HDPE bottles, blister packs, bulk dispensary jars",
    image: "/images/categories/vati-gutika.webp",
    catalogueHref: "/products?category=vati-gutika",
  },
  {
    id: "guggulu-kalpa",
    title: "Guggulu Kalpa",
    sanskritLabel: "गुग्गुलु कल्प",
    summary:
      "Purified Commiphora mukul resin formulations blended seamlessly with classical botanicals through slow-trituration techniques.",
    examples: [
      "Yograj Guggul",
      "Kanchnar Guggul",
      "Triphala Guggul",
      "Kaishore Guggul",
    ],
    packagingFormats: "Tamper-evident HDPE containers, retail cartons, bulk tins",
    image: "/images/categories/guggul.webp",
    catalogueHref: "/products?category=guggul",
  },
  {
    id: "kupipakva-rasayan",
    title: "Kupipakva & Swarna Yog",
    sanskritLabel: "कूपीपक्व एवं स्वर्ण योग",
    summary:
      "Specialized glass-flask sublimated Rasayanas and Swarna-yukta precious metal/gem preparations crafted under strict thermal curves by seasoned specialists.",
    examples: [
      "Makaradhwaj",
      "Ras Sindoor",
      "Vasant Kusumakar Ras",
      "Rasraj Ras (Swarna)",
    ],
    packagingFormats: "Airtight protective vials, tamper-sealed luxury cartons",
    image: "/images/categories/kupipakva.webp",
    catalogueHref: "/products?category=kupipakva",
  },
  {
    id: "parpati-kalpa",
    title: "Parpati Kalpa",
    sanskritLabel: "पर्पटी कल्प",
    summary:
      "Delicate flake-formulation mercurial and sulfur preparations cooked on controlled low heat and pressed using classical cooling methods.",
    examples: [
      "Panchamrit Parpati",
      "Lauh Parpati",
      "Swarna Parpati",
      "Ras Parpati",
    ],
    packagingFormats: "Light-resistant glass bottles, moisture-barrier foil pouches",
    image: "/images/categories/parpati.webp",
    catalogueHref: "/products?category=parpati",
  },
  {
    id: "churna-avaleha",
    title: "Churna, Pak & Ras Rasayan",
    sanskritLabel: "चूर्ण, पाक एवं रस रसायन",
    summary:
      "Fine-milled single herbs, compound poly-herbal powders, slow-cooked Avaleha/Pak preparations, and high-potency Ras Rasayan blends.",
    examples: [
      "Triphala Churna",
      "Sitopaladi Churna",
      "Musli Pak",
      "Vrihat Vat Chintamani Ras",
    ],
    packagingFormats: "Food-grade pet jars, laminated pouches, bulk Kraft sacks",
    image: "/images/categories/churna.webp",
    catalogueHref: "/products?category=churna",
  },
  {
    id: "capsule-filling-third-party",
    title: "Capsule Filling (Third-Party)",
    sanskritLabel: "कैप्सूल फिलिंग",
    summary:
      "Third-party hard gelatin and vegetarian HPMC capsule filling for classical powders, proprietary herbal blends, and Rasayan formulas with uniform fill weight and moisture protection.",
    examples: [
      "HPMC Veg Capsules",
      "Hard Gelatin Capsules",
      "Classical Herbal Blends",
      "Custom Proprietary Formulas",
    ],
    packagingFormats: "HDPE bottles (MOQ 100), blister strips, bulk sealed packs",
    image: "/images/private-label/capsule-filling.jpg",
    catalogueHref: "/products",
  },
  {
    id: "blister-packing-custom",
    title: "Blister Packing (Client Requirement)",
    sanskritLabel: "ब्लिस्टर पैकिंग",
    summary:
      "Custom Alu-Alu and clear PVC-Alu blister packing for tablets and capsules tailored to your strip layout, cavity count, foil branding, and outer carton specifications.",
    examples: [
      "Alu-Alu Moisture Barrier",
      "Clear PVC-Alu Strips",
      "Tablet & Capsule Blisters",
      "Custom Printed Foil & Cartons",
    ],
    packagingFormats: "Client-specified strip count, foil printing & mono cartons",
    image: "/images/private-label/blister-packing.jpg",
    catalogueHref: "/products",
  },
];

export const CONTRACT_WORKFLOW: ContractWorkflowStep[] = [
  {
    step: "01",
    title: "Share Your Requirements",
    sanskritLabel: "Prarambh · Brief",
    description:
      "Tell us your target dosage forms, classical Shastrokt or custom formula brief, batch volumes, and private-label packaging preferences.",
    deliverable: "Formulation scope & feasibility check",
  },
  {
    step: "02",
    title: "Quote & Sample Evaluation",
    sanskritLabel: "Parikshan · Sampling",
    description:
      "We prepare a transparent commercial quotation and supply physical evaluation samples (excluding high-value Swarna-yukta items, which are quoted on actual gold assay).",
    deliverable: "Formal quote, timelines & sample dispatch",
  },
  {
    step: "03",
    title: "Production Under Your Label",
    sanskritLabel: "Nirman · Branded Packing",
    description:
      "Once approved, our Hathras team manufactures, conducts multi-stage quality Pariksha, fills protective containers, and applies your custom artwork and batch codes.",
    deliverable: "Finished branded inventory & batch records",
  },
  {
    step: "04",
    title: "Pan-India Dispatch & Reorders",
    sanskritLabel: "Vitaran · Scale",
    description:
      "Your consignment ships safely from Hathras, Uttar Pradesh with master batch logs archived for seamless repeat manufacturing at consistent quality.",
    deliverable: "Tracked logistics & repeat-order continuity",
  },
];

export const PACKAGING_STANDARDS: PackagingStandard[] = [
  {
    title: "Custom Bottle Fills (40–80 Tablets/Bottle*)",
    description:
      "HDPE pharmaceutical bottles, amber glass vials, and food-grade PET containers with induction-sealed closures. Tablet bottle packing supports minimum 40 to maximum 80 tablets per bottle* (*Conditions apply based on tablet size and container volume).",
    formats: "40–80 Tabs/Bottle* · MOQ 100 Bottles · Amber glass & HDPE",
  },
  {
    title: "Third-Party Capsule Filling & Blister Packing",
    description:
      "Dedicated third-party capsule filling (HPMC veg and hard gelatin) alongside Alu-Alu and PVC-Alu blister packing executed strictly as per client strip layout, cavity count, and foil branding requirements.",
    formats: "Capsule Filling · Alu-Alu / PVC-Alu Blisters · Custom Strips",
  },
  {
    title: "In-House Labeling & Batch Traceability",
    description:
      "Label application, batch coding, MRP/MFD stamping, and secondary carton folding take place inside our Hathras unit with raw herb sourcing logs, Shodhana/Mardana milestones, and Pariksha sheets.",
    formats: "Custom printed labels · Shrink sleeves · Lot traceability",
  },
];

export const CONTRACT_FAQS: ContractFaqItem[] = [
  {
    question: "Can we manufacture classical Shastrokt medicines under our own brand name?",
    answer:
      "Yes. We manufacture classical formulations across Bhasma, Vati-Gutika, Guggul, Parpati, Churna, Kupipakva, and Ras Rasayan under private-label agreements. Your brand artwork and label details are applied in-house alongside compliant batch coding.",
  },
  {
    question: "Do you support custom or proprietary Ayurvedic formulations?",
    answer:
      "Yes. Alongside our 350+ classical Shastrokt preparations, our Vaidya-supervised team can evaluate proprietary poly-herbal or Vati/Churna briefs, conduct pilot trial batches, and standardize taste, texture, and granulation for commercial scale.",
  },
  {
    question: "Are evaluation samples available before confirming a commercial batch?",
    answer:
      "Yes, physical evaluation samples are provided for standard Churnas, Vati-Gutikas, and Guggulu formulations once specifications are reviewed. Due to raw bullion valuation, Swarna-yukta (gold-containing) formulations are sampled on billed pilot terms.",
  },
  {
    question: "What are the minimum order quantities (MOQs) and bottle tablet limits?",
    answer:
      "Standard bulk categories start at 1 kg per formulation with no maximum limit. Swarna Yukta formulations carry a minimum of 1,000 tablets or 100 gm bulk per order. Bahumulya Bhasma items carry individual MOQs (Swarna Bhasma: 10 gm; Rajat Bhasma: 100 gm; Gomed Madi, Nilmadi, Panna & Pukhraj Bhasma: 250 gm; Mukta Bhasma: 500 gm). Bottle packaging requires a minimum of 100 bottles with a minimum of 40 and maximum of 80 tablets per bottle* (*Conditions apply based on tablet size, formulation density, and container volume). We also offer third-party capsule filling and custom blister packing as per client requirement.",
  },
  {
    question: "Do you provide third-party capsule filling and custom blister packing?",
    answer:
      "Yes. Alongside tablets and classical preparations, we offer third-party capsule filling (HPMC vegetarian and hard gelatin capsules) as well as Alu-Alu and PVC-Alu blister packing configured to your required cavity count, strip layout, and foil artwork.",
  },
  {
    question: "Do I need to supply packaging artwork and jars, or do you handle everything?",
    answer:
      "We can work either way. We source standard HDPE jars, amber glass vials, PET containers, blister foils, and tamper-evident closures on a turnkey basis, or pack into client-supplied custom vessels once dimensions and seal compatibility are verified.",
  },
  {
    question: "Where is manufacturing located and how is pan-India delivery managed?",
    answer:
      "All manufacturing and finishing take place at Ayurco Pharma's facility at Nagla Sardar, Kachaura, Hathras, Uttar Pradesh (204211). Finished consignments are palletized or master-cartoned and dispatched pan-India via trusted surface and express transport partners.",
  },
];
