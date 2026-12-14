import {
  COMPANY_INFO,
  DIRECTORS,
  DOSHAS,
  FOUNDER,
  MANUFACTURING_STAGES,
  buildWhatsAppUrl,
} from "@/data/company";
import {
  CATEGORIES,
  OTHERS_SUBCATEGORIES,
  PRODUCTS,
  type Product,
  getCategoryBySlug,
  getProductImage,
} from "@/data/products";

export interface AssistantReply {
  title?: string;
  text: string;
  highlights?: string[];
  matchedProducts?: Array<Product & { thumbnail: string }>;
  followUpChips?: string[];
  whatsappLabel?: string;
  whatsappUrl?: string;
  pageLink?: { label: string; href: string };
}

function normalize(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9\s]/g, " ").trim();
}

function attachThumbnails(
  products: Product[]
): Array<Product & { thumbnail: string }> {
  return products.map((p) => ({
    ...p,
    thumbnail: getProductImage(p),
  }));
}

export function generateGroundedReply(rawInput: string): AssistantReply {
  const q = normalize(rawInput);

  if (!q) {
    return {
      title: "Namaste! Welcome to Ayurco Pharma B2B Desk",
      text: "Ask me about any of our 200+ classical Ayurvedic formulations for wholesale & contract supply (5 kg minimum order, no maximum limit), or tap below to connect on WhatsApp.",
      followUpChips: [
        "View Products",
        "About Us",
        "Bulk & Pricing",
        "Tell me about Abhrak Bhasma",
      ],
    };
  }

  // 0. Greetings
  if (/^(hi|hello|hey|namaste|namaskar|good morning|good evening|hii+)$/.test(q)) {
    return {
      title: "Namaste! 🙏 Welcome to Ayurco Pharma B2B",
      text: "How may we assist your clinic, pharmacy, or brand today? Minimum B2B order is 5 kg per formulation with no upper quantity limit across all 200+ classical products.",
      highlights: [
        "B2B Wholesale MOQ: 5 kg Minimum · No Maximum Limit",
        "200+ Classical Formulations across 7 Categories (Est. 1995)",
        `Direct B2B WhatsApp Desk: ${COMPANY_INFO.primaryPhone}`,
      ],
      followUpChips: [
        "View Products",
        "About Us",
        "Bulk & Pricing",
        "Get Consultation",
      ],
      whatsappLabel: "Chat with B2B Desk on WhatsApp",
      whatsappUrl: buildWhatsAppUrl({ topic: "bulk" }),
    };
  }

  // 1. Consultation / Vaidya request (mirrors previous site's "Get Consultation" quick reply)
  if (
    /\b(get consultation|consultation|consult|vaidya|doctor|advice|guidance)\b/.test(
      q
    ) &&
    findMatchingProducts(q).length === 0
  ) {
    return {
      title: "Ayurvedic Consultation & Product Guidance",
      text: `Ayurco Pharma does not provide medical prescriptions automatically in chat. For personalized Ayurvedic guidance, product availability, or practitioner consultation, connect directly with our team on WhatsApp (${COMPANY_INFO.primaryPhone}) or call us.`,
      highlights: [
        `WhatsApp & Primary Phone: ${COMPANY_INFO.primaryPhone}`,
        `Additional Lines: ${COMPANY_INFO.phones.slice(0, 3).join(", ")}`,
        `Location: ${COMPANY_INFO.address}`,
      ],
      followUpChips: ["View Products", "About Us", "Bulk & Pricing"],
      whatsappLabel: "Connect for Consultation on WhatsApp",
      whatsappUrl: buildWhatsAppUrl({
        topic: "general",
        customMessage:
          "Namaste Ayurco Pharma! I would like Ayurvedic product guidance / consultation.",
      }),
      pageLink: { label: "Contact Us & Map", href: "/contact" },
    };
  }

  // 2. Medical advice / dosage guardrail (returns product card safely + Vaidya/WhatsApp guidance)
  if (
    /\b(dose|dosage|prescribe|prescription|cure|treat|medicine for|symptom|disease|diabetes|bp|blood pressure|fever|cough|pain|infection|side effect|pregnant|pregnancy)\b/.test(
      q
    )
  ) {
    const matched = findMatchingProducts(q);
    const firstMatch = matched[0];
    return {
      title: firstMatch
        ? `${firstMatch.name} · Qualified Guidance Recommended`
        : "Qualified Guidance Recommended",
      text: "Ayurco Pharma does not provide medical diagnoses, treatment claims, or dosage prescriptions online. Please consult a qualified Ayurvedic Vaidya or physician, or message our Hathras desk on WhatsApp for verified packaging and product details.",
      matchedProducts: attachThumbnails(matched.slice(0, 3)),
      followUpChips: ["View Products", "Get Consultation"],
      whatsappLabel: firstMatch
        ? `Enquire about ${firstMatch.name} on WhatsApp`
        : "Connect on WhatsApp (+91 8433494225)",
      whatsappUrl: firstMatch
        ? buildWhatsAppUrl({
            topic: "product",
            productName: firstMatch.name,
            categoryName: firstMatch.subcategoryName ?? firstMatch.categoryName,
          })
        : buildWhatsAppUrl({ topic: "general" }),
    };
  }

  // 3. Pricing / stock availability / ordering guardrail
  if (
    /\b(price|cost|rate|mrp|rupee|rs|stock|available|availability|buy|order|purchase|bulk|wholesale|distribut|dealer)\b/.test(
      q
    )
  ) {
    const matched = findMatchingProducts(q);
    const isBulk = /\b(bulk|wholesale|institutional)\b/.test(q);
    const isDist = /\b(distribut|dealer|franchise)\b/.test(q);
    const firstMatch = matched[0];

    if (firstMatch) {
      return {
        title: `B2B Bulk Quote · ${firstMatch.name}`,
        text: `Wholesale per-kg pricing and batch availability for ${firstMatch.name} (${firstMatch.categoryName}) are shared directly from our Hathras factory. Minimum order quantity is 5 kg with no maximum limit.`,
        matchedProducts: attachThumbnails(matched.slice(0, 3)),
        whatsappLabel: `Get Bulk Quote for ${firstMatch.name} (5 kg+)`,
        whatsappUrl: buildWhatsAppUrl({
          topic: isBulk ? "bulk" : "pricing",
          productName: firstMatch.name,
          categoryName: firstMatch.subcategoryName ?? firstMatch.categoryName,
          quantityKg: "5",
        }),
      };
    }

    return {
      title: isDist
        ? "Distributorship & Institutional Supply"
        : isBulk
          ? "B2B Bulk Orders (MOQ 5 kg+ · No Limit)"
          : "Wholesale Rate Card & Availability Desk",
      text: `We offer direct-factory B2B rates starting at 5 kg minimum order per product with unlimited bulk tonnage capacity. For ${
        isDist
          ? "distributorship or hospital supply terms"
          : isBulk
            ? "bulk commercial quotation and drum/pouch dispatch"
            : "current wholesale rate cards and batch availability"
      }, connect directly on WhatsApp at ${COMPANY_INFO.primaryPhone}.`,
      highlights: [
        "MOQ: 5 kg minimum · No maximum order limit",
        `B2B WhatsApp Desk: ${COMPANY_INFO.primaryPhone}`,
        `Email: ${COMPANY_INFO.email}`,
      ],
      whatsappLabel: isDist
        ? "Distributorship Enquiry on WhatsApp"
        : isBulk
          ? "Bulk Order Quote (5 kg+) on WhatsApp"
          : "Request Wholesale Rates on WhatsApp",
      whatsappUrl: buildWhatsAppUrl({
        topic: isDist ? "distributorship" : isBulk ? "bulk" : "pricing",
      }),
      pageLink: { label: "Browse All 200+ B2B Products", href: "/products" },
    };
  }

  // 4. Specific Product Match — structured like previous chatbot (Category + Hindi name + Classical description + WhatsApp Enquiry)
  const matchedProducts = findMatchingProducts(q);
  if (matchedProducts.length > 0) {
    const top = matchedProducts[0];
    const catObj = getCategoryBySlug(top.category);
    const catLabel = top.subcategoryName
      ? `${top.categoryName} (${catObj?.hindiName ?? ""}) → ${top.subcategoryName}`
      : `${top.categoryName} (${catObj?.hindiName ?? ""})`;

    return {
      title: top.name,
      text: `${top.name} is available for B2B bulk supply under Category: ${catLabel} (MOQ 5 kg minimum, no upper limit). ${top.verifiedNote} Tap below to request bulk wholesale pricing.`,
      highlights: [
        `Category: ${catLabel}`,
        "B2B Minimum Order: 5 kg · Maximum Order: No Limit",
        "Available in bulk pouches, HDPE drums & private-label packs",
      ],
      matchedProducts: attachThumbnails(matchedProducts.slice(0, 4)),
      followUpChips: [
        `Explore ${top.categoryName}`,
        "Bulk & Pricing",
        "Contract Manufacturing",
      ],
      whatsappLabel: `Get Bulk Quote for ${top.name} (5 kg+)`,
      whatsappUrl: buildWhatsAppUrl({
        topic: "bulk",
        productName: top.name,
        categoryName: top.subcategoryName ?? top.categoryName,
        quantityKg: "5",
      }),
      pageLink: {
        label: `View ${top.categoryName} Category`,
        href: `/products?category=${top.category}`,
      },
    };
  }

  // 5. View Products / All Categories overview
  if (
    /\b(view products|all 7 categories|all categories|categories|catalog|catalogue|list products|product range)\b/.test(
      q
    ) ||
    q === "products"
  ) {
    return {
      title: "Ayurco Pharma · 7 Classical Categories (200+ Products)",
      text: "Explore our authentic Shastrokt Ayurvedic catalogue across 7 classical categories:",
      highlights: CATEGORIES.map(
        (c) => `${c.name} (${c.hindiName}) — ${c.count} formulations`
      ),
      followUpChips: [
        "Bhasma",
        "Vati-Gutika",
        "Guggul",
        "Churna",
        "Gold (Swarna) Range",
      ],
      pageLink: { label: "Open Products Page", href: "/products" },
      whatsappLabel: "Request Full Catalogue on WhatsApp",
      whatsappUrl: buildWhatsAppUrl({ topic: "general" }),
    };
  }

  // 6. Gold / Swarna Yukta Range
  if (/\b(gold|swarna|swarnyukt|bahumulya)\b/.test(q)) {
    const goldItems = PRODUCTS.filter((p) => p.hasGold);
    return {
      title: "Swarna Yukta Yog & Bahumulya Bhasma",
      text: `Ayurco Pharma prepares ${goldItems.length} gold and precious gem-enriched classical formulations:`,
      matchedProducts: attachThumbnails(goldItems.slice(0, 4)),
      followUpChips: [
        "Rasraj Ras",
        "Vasant Kusumakar Ras",
        "Vrhat Vat Chintamani Ras",
      ],
      pageLink: {
        label: "Explore Swarna Yukta Yog",
        href: "/products?category=others&subcategory=swarna-yukta-yog",
      },
      whatsappLabel: "Enquire About Gold Formulations",
      whatsappUrl: buildWhatsAppUrl({
        topic: "general",
        customMessage:
          "Namaste Ayurco Pharma! Please share details about your Swarna Yukta Yog formulations.",
      }),
    };
  }

  // 6b. Third-Party / Private Label Contract Manufacturing
  if (
    /\b(contract|third party|private label|white label|oem|own brand|custom formulation)\b/.test(
      q
    )
  ) {
    return {
      title: "Third-Party & Private-Label Contract Manufacturing",
      text: "Ayurco Pharma manufactures classical Shastrokt and custom Ayurvedic formulations under your brand label from our Hathras unit — across Bhasma, Vati-Gutika, Guggul, Parpati, Churna, and Kupipakva lines.",
      highlights: [
        "Turnkey private labeling, batch coding & in-house packing",
        "Sample evaluation available (Swarna items quoted on pilot terms)",
        "4-step workflow from requirement brief to pan-India dispatch",
      ],
      followUpChips: ["View Products", "Bulk & Pricing", "About Us"],
      pageLink: {
        label: "Open Contract Manufacturing Page",
        href: "/contract-manufacturing",
      },
      whatsappLabel: "Discuss Contract Manufacturing on WhatsApp",
      whatsappUrl: buildWhatsAppUrl({
        customMessage:
          "Namaste Ayurco Pharma! I would like to discuss Third-Party / Private-Label Contract Manufacturing.",
      }),
    };
  }

  // 6c. Blog & Ayurvedic Journal
  if (/\b(blog|journal|article|articles|read|guide|guides|knowledge)\b/.test(q)) {
    return {
      title: "Ayurco Pharma Journal · Ayurvedic Articles",
      text: "Explore educational essays on Shodhana Vidhi purification, Bhasma Pariksha tests, Kupipakva sublimation, Guggulu Kalpas, seasonal Ritucharya habits, and private-label readiness.",
      highlights: [
        "Rasa Shastra & Classical Purification notes",
        "Botanical & Tridosha seasonal lifestyle insights",
        "Quality verification & partner manufacturing guides",
      ],
      followUpChips: ["View Products", "Contract Manufacturing", "About Us"],
      pageLink: {
        label: "Open Ayurvedic Blog",
        href: "/blog",
      },
    };
  }

  // 7. Manufacturing Process
  if (
    /\b(manufactur|process|how made|quality|shodhana|puta|lab|prepare)\b/.test(
      q
    )
  ) {
    return {
      title: "6-Stage Shastrokt Manufacturing Process",
      text: "Every formulation is prepared under experienced Vaidya supervision across six disciplined stages:",
      highlights: MANUFACTURING_STAGES.map(
        (s) => `${s.step}. ${s.title} (${s.sanskritLabel})`
      ),
      followUpChips: ["About Us", "Contract Manufacturing", "View Products"],
      pageLink: { label: "See Manufacturing Story", href: "/about" },
      whatsappLabel: "Connect With Our Team",
      whatsappUrl: buildWhatsAppUrl({ topic: "general" }),
    };
  }

  // 8. Ayurveda & Tridosha Philosophy
  if (/\b(ayurveda|dosha|vata|pitta|kapha|dhanvantari|philosophy)\b/.test(q)) {
    return {
      title: "Ayurvedic Heritage & Tridosha Science",
      text: "Originating over 5,000 years ago under the sacred lineage of Lord Dhanvantari, Ayurveda balances three fundamental energies:",
      highlights: DOSHAS.map((d) => `${d.name} (${d.elements}): ${d.summary}`),
      followUpChips: ["Manufacturing Process", "View Products"],
      pageLink: { label: "Explore Our Heritage", href: "/about" },
    };
  }

  // 9. Company / Founder / Directors ("About Us")
  if (
    /\b(about ayurco|about us|about|company|history|founder|atalveer|director|vivek|bhanu|1995|heritage|story)\b/.test(
      q
    )
  ) {
    return {
      title: "Ayurco Pharma · Est. 1995",
      text: `Founded in ${COMPANY_INFO.foundedYear} by ${FOUNDER.name} (${FOUNDER.role}) in Hathras, Uttar Pradesh, Ayurco Pharma is a partnership firm led today by Directors ${DIRECTORS[0].name} and ${DIRECTORS[1].name}.`,
      highlights: [
        `Founder: ${FOUNDER.name} (Est. 1995)`,
        `Directors: ${DIRECTORS[0].name} & ${DIRECTORS[1].name}`,
        "200+ Classical Shastrokt Formulations",
      ],
      followUpChips: ["Manufacturing Process", "Contact & Address"],
      pageLink: { label: "Read Our Brand Story", href: "/about" },
      whatsappLabel: "Connect with Ayurco Pharma",
      whatsappUrl: buildWhatsAppUrl({ topic: "general" }),
    };
  }

  // 10. Contact / Address / Phones
  if (
    /\b(contact|address|location|where|hathras|phone|number|call|email|whatsapp|map)\b/.test(
      q
    )
  ) {
    return {
      title: "Contact & Registered Address",
      text: `Reach Ayurco Pharma in Hathras, Uttar Pradesh:`,
      highlights: [
        `Address: ${COMPANY_INFO.address}`,
        `WhatsApp: ${COMPANY_INFO.primaryPhone}`,
        `Phones: ${COMPANY_INFO.phones.join(" · ")}`,
        `Email: ${COMPANY_INFO.email}`,
      ],
      pageLink: { label: "Open Contact & Map Page", href: "/contact" },
      whatsappLabel: "Chat on WhatsApp Now",
      whatsappUrl: buildWhatsAppUrl({ topic: "general" }),
    };
  }

  // 11. Category or Subcategory Match
  const matchedCat = CATEGORIES.find((c) => {
    const catKey = normalize(c.name);
    return q.includes(catKey) || (c.slug === "vati-gutika" && q.includes("vati"));
  });

  if (matchedCat) {
    const catItems = PRODUCTS.filter((p) => p.category === matchedCat.slug);
    return {
      title: `${matchedCat.name} (${matchedCat.hindiName}) · ${matchedCat.count} Formulations`,
      text: `${matchedCat.description} Available formulations include:`,
      matchedProducts: attachThumbnails(catItems.slice(0, 4)),
      followUpChips: catItems.slice(0, 3).map((p) => p.name),
      pageLink: {
        label: `View All ${matchedCat.count} ${matchedCat.name}`,
        href: `/products?category=${matchedCat.slug}`,
      },
      whatsappLabel: `Enquire About ${matchedCat.name}`,
      whatsappUrl: buildWhatsAppUrl({
        topic: "general",
        customMessage: `Namaste Ayurco Pharma! I would like details on your ${matchedCat.name} formulations.`,
      }),
    };
  }

  const matchedSub = OTHERS_SUBCATEGORIES.find((s) =>
    q.includes(normalize(s.name).split(" ")[0])
  );
  if (matchedSub) {
    const subItems = PRODUCTS.filter((p) => p.subcategory === matchedSub.slug);
    return {
      title: `${matchedSub.name} (${matchedSub.hindiName})`,
      text: `${matchedSub.description} Includes ${subItems.length} classical formulations:`,
      matchedProducts: attachThumbnails(subItems.slice(0, 4)),
      pageLink: {
        label: `View ${matchedSub.name}`,
        href: `/products?category=others&subcategory=${matchedSub.slug}`,
      },
      whatsappLabel: `Enquire About ${matchedSub.name}`,
      whatsappUrl: buildWhatsAppUrl({ topic: "general" }),
    };
  }

  // 12. Helpful fallback
  return {
    title: "Explore Ayurco Pharma",
    text: `I can share verified details on our 200+ Ayurvedic formulations, our 7 categories, our 6-stage manufacturing process, and company contact details. Tap a quick option below or type any product name:`,
    followUpChips: [
      "View Products",
      "About Us",
      "Get Consultation",
      "Tell me about Abhrak Bhasma",
    ],
    pageLink: { label: "Explore Full Catalogue", href: "/products" },
    whatsappLabel: "Ask Our Team on WhatsApp",
    whatsappUrl: buildWhatsAppUrl({ topic: "general" }),
  };
}

function findMatchingProducts(normalizedQuery: string): Product[] {
  const words = normalizedQuery
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
  if (words.length === 0) return [];

  const scored = PRODUCTS.map((product) => {
    const nameLower = normalize(product.name);
    const catLower = normalize(
      `${product.categoryName} ${product.subcategoryName ?? ""}`
    );
    let score = 0;

    if (nameLower === normalizedQuery) score += 100;
    else if (nameLower.includes(normalizedQuery)) score += 60;

    for (const word of words) {
      if (nameLower.includes(word)) score += 20;
      else if (catLower.includes(word)) score += 5;
    }

    return { product, score };
  })
    .filter((entry) => entry.score >= 20)
    .sort((a, b) => b.score - a.score);

  return scored.map((entry) => entry.product);
}

const STOP_WORDS = new Set([
  "about",
  "tell",
  "what",
  "which",
  "price",
  "cost",
  "have",
  "your",
  "ayurco",
  "pharma",
  "product",
  "products",
  "available",
  "want",
  "need",
  "please",
  "share",
  "details",
  "explore",
  "show",
  "for",
  "the",
  "and",
  "with",
]);
