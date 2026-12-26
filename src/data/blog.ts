export interface BlogSection {
  heading: string;
  paragraphs: string[];
  highlightNote?: string;
}

export interface BlogComparisonRow {
  parameter: string;
  optionA: string;
  optionB: string;
  optionC?: string;
}

export interface BlogComparisonTable {
  title: string;
  colALabel: string;
  colBLabel: string;
  colCLabel?: string;
  rows: BlogComparisonRow[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | "Rasa Shastra & Formulations"
    | "Formulation Comparisons"
    | "Raw Material & Shodhana"
    | "Quality & Bulk Buying";
  publishedDate: string;
  readTime: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  summary: string;
  keyTakeaways: string[];
  comparisonTable?: BlogComparisonTable;
  sections: BlogSection[];
  relatedCategorySlug?: string;
  relatedProductName?: string;
  coverImageStoragePath?: string | null;
  status?: "published" | "draft";
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export const BLOG_CATEGORIES = [
  "All Articles",
  "Rasa Shastra & Formulations",
  "Formulation Comparisons",
  "Raw Material & Shodhana",
  "Quality & Bulk Buying",
] as const;

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "what-is-ras-rasayan-kajjali-processing-classical-ayurveda",
    title:
      "What Is Ras Rasayan? Mercury-Sulphur Kajjali Processing in Classical Ayurveda",
    subtitle:
      "Understanding purified Parada-Gandhak Kajjali, classical Shodhana discipline, and quality expectations for Ras Rasayan formulations.",
    category: "Rasa Shastra & Formulations",
    publishedDate: "December 2026",
    readTime: "6 min read",
    author: "Ayurco Editorial · Rasa Shastra Desk",
    coverImage: "/images/products/swarnyukt-rasraj-ras.webp",
    coverAlt: "Ayurco Pharma Swarna Yukta Rasraj Ras classical formulation",
    summary:
      "Ras Rasayan occupies the pinnacle of classical Shastrokt Ayurveda. Built upon thoroughly purified Kajjali, these herbo-mineral formulations require strict Shodhana protocols, controlled trituration, and disciplined Vaidya oversight.",
    keyTakeaways: [
      "Ras Rasayan preparations rely on Kajjali — an ultra-fine jet-black compound formed by grinding purified Parada and purified Gandhak without metallic shine.",
      "Every raw mineral and metal must pass classical Shodhana before entering Bhavana herbal-juice trituration.",
      "Bulk buyers and clinics should source Ras Rasayan lines exclusively from traditional manufacturers with verifiable batch discipline.",
    ],
    sections: [
      {
        heading: "Why Kajjali Is the Foundation of Classical Ras Rasayan",
        paragraphs: [
          "In classical Ayurvedic pharmacology (Rasa Shastra), Ras Rasayan formulations differ sharply from pure herbal tablets or Churna powders. Rather than delivering bulky herbal fiber alone, Ras Rasayan medicines combine botanical decoctions with purified mineral-herb complexes.",
          "The central binding matrix is Kajjali — prepared by prolonged trituration (Mardana) of Shuddha Parada and Shuddha Gandhak inside a stone Kharal until the mixture turns uniformly lusterless matte black, with zero visible metallic particles remaining under sunlight (Nishchandratva).",
        ],
      },
      {
        heading: "Key Verification Markers When Sourcing Ras Rasayan Formulations",
        paragraphs: [
          "Formulations such as Anand Bhairav Ras, Ekangveer Ras, Lakshmivilas Ras, Sutshekhar Ras, and Swarna-enriched Rasraj Ras or Vasant Kusumakar Ras require exact ingredient ratios and unhurried herbal Bhavana drying.",
          "Institutional pharmacies and brand partners evaluate physical tablet uniformity, absence of sulfur grit, authentic herbal-juice aroma, and clear batch logging back to raw Shodhana stages.",
        ],
        highlightNote:
          "Ayurco Pharma prepares classical Ras Rasayan and Swarna Yukta Yog formulations in Hathras under experienced Vaidya supervision since 1995.",
      },
    ],
    relatedCategorySlug: "others",
    relatedProductName: "Ras Rasayan & Swarna Yog",
  },
  {
    slug: "what-is-parpati-classical-thin-flake-rasashastra-process",
    title:
      "What Is Parpati? Classical Thin-Flake Rasashastra Craft vs Bhasma & Pishti",
    subtitle:
      "How melted Kajjali-mineral mixtures are pressed into brittle sheet-like Parpati Kalpas, and how they differ from Bhasma and Pishti preparations.",
    category: "Rasa Shastra & Formulations",
    publishedDate: "November 2026",
    readTime: "6 min read",
    author: "Ayurco Editorial · Rasa Shastra Desk",
    coverImage: "/images/categories/parpati.webp",
    coverAlt: "Classical Ayurvedic Parpati flake preparation",
    summary:
      "Parpati Kalpas — including Panchamrit Parpati, Bol Parpati, Swet Parpati, Tamra Parpati, and Ras Parpati — are delicate thin-flake Rasashastra formulations formed through controlled melting and rapid leaf-press cooling.",
    keyTakeaways: [
      "Parpati gets its name from its crisp, thin, papad-like flaky sheets produced during cooling.",
      "Controlled flame timing prevents burning sulfur while achieving cohesive molten fusion.",
      "Unlike slow-calcined Bhasmas or heat-free Pishtis, Parpati requires split-second pouring and pressing mastery.",
    ],
    comparisonTable: {
      title: "Parpati vs Bhasma vs Pishti: Manufacturing Comparison",
      colALabel: "Parpati Kalpa",
      colBLabel: "Bhasma",
      colCLabel: "Pishti",
      rows: [
        {
          parameter: "Primary Method",
          optionA: "Gentle melting & rapid cooling/pressing into thin flakes",
          optionB: "Repeated Bhavana wet-grinding & high-heat Puta calcination",
          optionC: "Heat-free wet trituration in rose water or herbal Swarasa",
        },
        {
          parameter: "Thermal Profile",
          optionA: "Low-heat controlled Mridu Agni fusion",
          optionB: "Intense sealed furnace cycles (Sharava Samputa Puta)",
          optionC: "Ambient temperature · zero fire applied",
        },
        {
          parameter: "Physical Form",
          optionA: "Crisp dark flakes milled cleanly before bottling",
          optionB: "Micro-fine floating calcined ash (Varitara)",
          optionC: "Ultra-soft cooling paste dried into fine powder",
        },
        {
          parameter: "Classical Examples",
          optionA: "Panchamrit Parpati, Bol Parpati, Ras Parpati",
          optionB: "Abhrak Bhasma, Loh Bhasma, Swarna Makshik Bhasma",
          optionC: "Praval Pishti, Mukta Pishti, Jaharmohra Pishti",
        },
      ],
    },
    sections: [
      {
        heading: "Inside the Classical Parpati Preparation Sequence",
        paragraphs: [
          "To prepare authentic Ras Parpati or Panchamrit Parpati, purified Kajjali (and companion mineral Bhasmas where prescribed) is heated steadily in a ghee-smeared iron vessel over mild heat until it reaches a smooth molten consistency.",
          "The molten mass is immediately poured onto a clean banana leaf spread over a fresh cooling bed and pressed evenly with another wrapped pad, snapping upon cooling into crisp, dark metallic-free flakes ready for fine powdering.",
        ],
      },
      {
        heading: "Packaging & Moisture Protection for Parpati Stock",
        paragraphs: [
          "Because Parpati formulations absorb ambient humidity easily once milled, light-resistant glass containers or airtight barrier jars are essential to keep clinic and bulk inventory crisp and free-flowing.",
        ],
        highlightNote:
          "Explore Ayurco Pharma's complete 5-product Parpati portfolio including Panchamrit Parpati, Swet Parpati, and Tamra Parpati.",
      },
    ],
    relatedCategorySlug: "parpati",
    relatedProductName: "All 5 Parpati Formulations",
  },
  {
    slug: "panchaskar-vs-avipattikar-churna-classical-comparison",
    title:
      "Panchaskar vs Avipattikar Churna: Choosing the Right Classical Formula for Your Brand",
    subtitle:
      "Head-to-head B2B formulation guide comparing botanical composition, taste profile, sieve mesh fineness, hygroscopic packing, and wholesale demand.",
    category: "Formulation Comparisons",
    publishedDate: "December 2026",
    readTime: "5 min read",
    author: "Ayurco Editorial · Classical Formulations Desk",
    coverImage: "/images/categories/churna.webp",
    coverAlt: "Classical Ayurvedic Churna herbal powder preparation",
    summary:
      "Both Panchaskar Churna and Avipattikar Churna are flagship digestive Churnas across Ayurvedic dispensaries and wellness labels — yet each serves distinct classical digestive roles and packaging needs.",
    keyTakeaways: [
      "Panchaskar Churna focuses on Swarnapatri (Senna), Haritaki, Saunf, Shunti, and Saindhav Lavana.",
      "Avipattikar Churna combines Trikatu, Triphala, Lavanga, Trivrit, Vida Lavana, and cooling Sharkara.",
      "Both demand uniform 80-mesh dry sieving and moisture-locked closures to preserve potency.",
    ],
    comparisonTable: {
      title: "Panchaskar Churna vs Avipattikar Churna Breakdown",
      colALabel: "Panchaskar Churna",
      colBLabel: "Avipattikar Churna",
      rows: [
        {
          parameter: "Primary Classical Focus",
          optionA: "Evening bowel motility & Vata downward alignment",
          optionB: "Post-meal comfort, Pitta acidity balance & digestion",
        },
        {
          parameter: "Core Botanical Matrix",
          optionA: "Swarnapatri, Haritaki, Mishreya (Saunf), Shunti, Saindhav",
          optionB: "Trikatu, Triphala, Musta, Lavanga, Trivrit, Vida Lavana, Sharkara",
        },
        {
          parameter: "Sensory & Color Profile",
          optionA: "Warm olive-brown powder; saline-herbal aroma",
          optionB: "Light tan spice blend with clove & cardamom notes",
        },
        {
          parameter: "Packaging Priority",
          optionA: "Tamper-sealed HDPE jars (60g / 100g / 500g)",
          optionB: "High moisture-barrier jars with induction seal for Sharkara stability",
        },
      ],
    },
    sections: [
      {
        heading: "Why Brands Carry Both SKUs Side by Side",
        paragraphs: [
          "Rather than cannibalizing sales, Panchaskar Churna and Avipattikar Churna solve distinct everyday buyer queries. Retail digestive lines frequently anchor evening motility with Panchaskar Churna while positioning Avipattikar Churna for soothing post-meal comfort.",
        ],
      },
      {
        heading: "Controlling Clumping During Commercial Packing",
        paragraphs: [
          "Because Avipattikar Churna blends crystalline Sharkara with salts and aromatic clove buds, low-humidity packing rooms and induction-sealed caps prevent moisture caking during summer and monsoon shipping.",
        ],
        highlightNote:
          "Available for wholesale trade supply and private-label jars from Ayurco Pharma's Hathras facility.",
      },
    ],
    relatedCategorySlug: "churna",
    relatedProductName: "Classical Churnas (11 Formulas)",
  },
  {
    slug: "yograj-vs-mahayograj-guggul-formulation-guide",
    title:
      "Yograj Guggul vs Mahayograj Guggul: Choosing the Right Classical Formula",
    subtitle:
      "Compare herbal vs Bhasma-enriched composition, Vaidya positioning, manufacturing stages, and private-label demand.",
    category: "Formulation Comparisons",
    publishedDate: "November 2026",
    readTime: "4 min read",
    author: "Ayurco Editorial · Classical Formulations Desk",
    coverImage: "/images/products/yograj-guggul.webp",
    coverAlt: "Ayurco Pharma Yograj Guggul classical bottle",
    summary:
      "Yograj Guggul and Mahayograj Guggul share an iconic poly-herbal Guggulu base — yet adding classical Bhasmas and Ras Sindur transforms Mahayograj Guggul into a specialized practitioner-grade formulation.",
    keyTakeaways: [
      "Yograj Guggul is primarily poly-herbal + purified Guggulu resin + Mandur/spices.",
      "Mahayograj Guggul layers Vanga, Raupya, Naga, Loh, Abhrak, and Mandur Bhasma alongside Ras Sindur.",
      "Retail wellness labels often launch with Yograj Guggul, while clinic brands stock both.",
    ],
    comparisonTable: {
      title: "Yograj vs Mahayograj Guggul Comparison",
      colALabel: "Yograj Guggul",
      colBLabel: "Mahayograj Guggul",
      rows: [
        {
          parameter: "Formulation Profile",
          optionA: "Shuddha Guggulu, Triphala, Trikatu, Chitrak & warming carminatives",
          optionB: "Yograj botanical core + 6 calcined Bhasmas & Ras Sindur",
        },
        {
          parameter: "Primary Buyer Segment",
          optionA: "Everyday joint wellness consumers & broad retail distribution",
          optionB: "Ayurvedic physicians, hospitals & specialized Rasa dispensaries",
        },
        {
          parameter: "Batch Lead Considerations",
          optionA: "Fast resin Shodhana, herb blending & Kuttana compression",
          optionB: "Requires multi-month pre-finished Bhasma & Kupipakva stocks",
        },
      ],
    },
    sections: [
      {
        heading: "Positioning Joint & Musculoskeletal SKUs Clearly",
        paragraphs: [
          "Across our 7 classical Guggul offerings — including Yograj Guggul, Mahayograj Guggul, Trayodashang Guggul, Triphala Guggul, Kaishor Guggul, Kanchanar Guggul, and Gokshuradi Guggul — clear positioning helps practitioners select precise potency matching patient constitution.",
        ],
      },
    ],
    relatedCategorySlug: "guggul",
    relatedProductName: "All 7 Guggul Formulations",
  },
  {
    slug: "buying-shodhit-dravya-in-bulk-classical-purification",
    title:
      "Buying Shodhit Dravya in Bulk: Shuddha vs Crude Material Procurement Guide",
    subtitle:
      "Why authentic Ayurvedic Shodhana using milk, Triphala Kwath, and Dola Yantra separates clinical-grade material from raw powders.",
    category: "Raw Material & Shodhana",
    publishedDate: "October 2026",
    readTime: "6 min read",
    author: "Ayurco Editorial · Vaidya Lineage Desk",
    coverImage: "/images/brand/background-scene.webp",
    coverAlt: "Traditional Ayurvedic stone mortar and raw botanicals for Shodhana",
    summary:
      "In Shastrokt Ayurveda, raw minerals, gums, and potent botanicals must undergo Shodhana detoxification before entering medicines. Learn what wholesale buyers and private-label brands should verify before purchasing bulk stock.",
    keyTakeaways: [
      "Shodhana modulates sharp or dense raw traits while infusing gentle herbal properties.",
      "Different Dravyas require specific classical media such as cow's milk, Gomutra, or Triphala decoction.",
      "Request documented Shodhana batch logs rather than assuming crude grinding equals purified material.",
    ],
    sections: [
      {
        heading: "Why Crude Grinding Never Replaces Shodhana Vidhi",
        paragraphs: [
          "Many low-cost suppliers skip time-consuming Shodhana boiling and quenching cycles, relying solely on mechanical sieving to remove visible dirt. Under classical texts, however, unpurified resins, sulfur, and mineral ores retain unwanted irritants.",
          "Genuine Shodhana takes patience: heating mica sheets and quenching in herbal decoctions repeatedly, purifying Gandhak in warm milk and ghee, or simmering Guggulu resin suspended in cloth inside Triphala Kwath.",
        ],
      },
      {
        heading: "What B2B Buyers Should Ask Manufacturers",
        paragraphs: [
          "Confirm whether raw herbs and resins are screened and purified in-house, inspect batch consistency across repeat shipments, and verify gentle aroma and texture rather than harsh synthetic odor.",
        ],
        highlightNote:
          "All Shodhana protocols at Ayurco Pharma follow classical textual media under trained Vaidya oversight.",
      },
    ],
    relatedCategorySlug: "bhasma",
    relatedProductName: "Classical Bhasma & Shodhit Line",
  },
  {
    slug: "what-is-guggulu-raw-resin-to-purified-vati",
    title:
      "What Is Guggulu? From Raw Commiphora Mukul Resin to Purified Tablet",
    subtitle:
      "Tracing oleo-gum resin grading, Triphala Kwath purification, warm ghee Kuttana pounding, and moisture-barrier bottling.",
    category: "Raw Material & Shodhana",
    publishedDate: "September 2026",
    readTime: "5 min read",
    author: "Ayurco Editorial · Botanical Studies",
    coverImage: "/images/categories/guggul.webp",
    coverAlt: "Classical Guggul resin formulation jars and raw herbs",
    summary:
      "Commiphora mukul resin drives Ayurveda's revered Guggulu Kalpas. Discover how sorting, hot herbal decoction purification, and Kuttana blending deliver smooth, potent Vatis.",
    keyTakeaways: [
      "Wild-harvested Guggulu requires manual debarking and filtration via Dola Yantra decoctions.",
      "Traditional Kuttana pounding with small ghee quantities keeps Guggulu tablets smooth and cohesive.",
      "Airtight induction sealing protects resinous Vatis from hardening or clumping across climates.",
    ],
    sections: [
      {
        heading: "Grading Raw Exudate Before Processing",
        paragraphs: [
          "Authentic Guggulu exudate feels slightly pliable and yields a rich balsamic scent when warmed. Sorting out foreign bark and mineral dust prior to Triphala Kwath boiling prevents gritty residue in finished tablets.",
        ],
      },
      {
        heading: "Balancing Hardness and Disintegration Time",
        paragraphs: [
          "Resin tablets compressed poorly either crumble in transit or turn stone-hard inside the jar. Proper moisture conditioning during granulation ensures reliable tablet integrity and digestive breakdown.",
        ],
      },
    ],
    relatedCategorySlug: "guggul",
    relatedProductName: "Guggul Formulations",
  },
  {
    slug: "buying-bulk-loh-bhasma-and-mineral-formulations",
    title:
      "Buying Bulk Loh Bhasma & Mineral Tablets: Puta, Pariksha & Batch Specs",
    subtitle:
      "Essential buyer checklist covering Rekhapurnatva, Varitara water flotation, Nishchandratva luster checks, and amber glass protection.",
    category: "Quality & Bulk Buying",
    publishedDate: "August 2026",
    readTime: "6 min read",
    author: "Ayurco Editorial · Quality Desk",
    coverImage: "/images/categories/bhasma.webp",
    coverAlt: "Classical Ayurvedic Bhasma preparation in brass vessel",
    summary:
      "Calcined preparations like Loh Bhasma, Abhrak Bhasma, Swarna Makshik Bhasma, and Vanga Bhasma demand multiple Puta furnace cycles. Verify authentic classical Pariksha markers before placing institutional bulk orders.",
    keyTakeaways: [
      "Rekhapurnatva confirms particles settle deep inside fingertip skin lines without grit.",
      "Varitara proves authentic lightness by floating gently across still water tension.",
      "Nishchandratva confirms complete transformation with zero sparkling raw metal specks.",
    ],
    sections: [
      {
        heading: "How Classical Pariksha Protects Clinical Outcomes",
        paragraphs: [
          "Incomplete calcination leaves dense, reactive particles that fail both Varitara flotation and sunlight Nishchandratva inspection. Across our 9 Bhasmas — including Abhrak, Loh, Swarna Makshik, Vanga, Tamra, Yashada, Kapardika, Praval, and Vaikrant Bhasma — every Puta lot is verified against classical physical checks before dispatch.",
        ],
      },
      {
        heading: "Bulk Container Sizing & Transit Handling",
        paragraphs: [
          "Bhasmas are shipped in airtight moisture-locked jars or amber vials cushioned inside master cartons so ultra-fine powder bulk weights arrive intact.",
        ],
      },
    ],
    relatedCategorySlug: "bhasma",
    relatedProductName: "Bhasma Portfolio (9 Formulas)",
  },
  {
    slug: "ashwagandha-churna-sattvic-rasayana-grade-guide",
    title:
      "Ashwagandha Churna & Sattvic Rasayanas: Root Selection, Mesh & Carrier Guide",
    subtitle:
      "Evaluating mature root harvest color, woody fiber removal, 80-mesh powdering, and pairing with traditional Anupana carriers.",
    category: "Rasa Shastra & Formulations",
    publishedDate: "July 2026",
    readTime: "4 min read",
    author: "Ayurco Editorial · Botanical Studies",
    coverImage: "/images/brand/hero-herbs.webp",
    coverAlt: "Fresh Ayurvedic herbs, roots, and aromatic spices",
    summary:
      "Ashwagandha Churna (Withania somnifera) stands among Ayurveda's foremost Balya and Rasayana botanicals. Learn what separates pale starch-rich root powder from stem-heavy bulk grades.",
    keyTakeaways: [
      "True cultivated Ashwagandha roots appear creamy off-white inside rather than dark fibrous brown.",
      "Removing upper root crowns and woody stems improves palatability and classical consistency.",
      "Low-heat grinding retains mild earthy aroma for single-herb retail and clinic packs.",
    ],
    sections: [
      {
        heading: "Visual & Sensory Indicators of Mature Ashwagandha Root",
        paragraphs: [
          "High-grade Ashwagandha Churna mills to a soft creamy beige powder that disperses smoothly in warm milk or water (Anupana) without bitter bark grit. Excess outer skin or woody stalks darken color and coarsen mouthfeel.",
        ],
      },
    ],
    relatedCategorySlug: "churna",
    relatedProductName: "Ashwagandha & Classical Churnas",
  },
  {
    slug: "verify-genuine-herbal-churnas-mesh-moisture-adulterants",
    title:
      "Verify Genuine Herbal Churnas: 80-Mesh Sieving, Moisture & Adulterants",
    subtitle:
      "Simple visual, aroma, and batch-log checks to evaluate Sitopaladi, Triphala, Hingvashtak, and Mahasudarshan Churna lots.",
    category: "Quality & Bulk Buying",
    publishedDate: "June 2026",
    readTime: "5 min read",
    author: "Ayurco Editorial · Quality Desk",
    coverImage: "/images/brand/dhanvantari.webp",
    coverAlt: "Classical Ayurvedic botanical craft heritage",
    summary:
      "Because poly-herbal Churnas blend multiple roots, seeds, and spices, cutting corners with exhausted husks or burnt high-RPM grinding immediately weakens clinical fidelity. Use this B2B inspection checklist.",
    keyTakeaways: [
      "Verify natural bright spice aroma in Hingvashtak and Sitopaladi Churnas rather than stale flat dust.",
      "Check 80–100 mesh smooth particle dispersion free of coarse fibrous splinters.",
      "Confirm batch packing dates and airtight moisture seals for 12–24 month shelf stability.",
    ],
    sections: [
      {
        heading: "Spotting Exhausted Material & Overheated Milling",
        paragraphs: [
          "Botanicals whose essential oils have been extracted or over-heated during fast grinding turn pale-grey and lose unmistakable flavor — whether the cooling ginger-cardamom-pippali profile of Sitopaladi Churna or the sharp asafoetida warmth of Hingvashtak Churna.",
        ],
      },
    ],
    relatedCategorySlug: "churna",
    relatedProductName: "All 11 Churnas",
  },
  {
    slug: "partnering-for-authentic-ayurvedic-contract-manufacturing",
    title:
      "Contract Manufacturing Guide: MOQs, Evaluation Samples & Private Labeling",
    subtitle:
      "A clear 4-step workflow for clinics, startups, and distributors scaling classical or custom formulations under their own brand label.",
    category: "Quality & Bulk Buying",
    publishedDate: "December 2026",
    readTime: "5 min read",
    author: "Ayurco Editorial · Manufacturing Desk",
    coverImage: "/images/categories/vati-gutika.webp",
    coverAlt: "Ayurvedic tablets ready for private-label packaging",
    summary:
      "Turnkey private labeling lets you launch authentic Shastrokt Ayurvedic medicines quickly without building manufacturing plants. Review how Ayurco Pharma structures sampling, batch minimums, and pan-India dispatch.",
    keyTakeaways: [
      "Request physical evaluation samples (standard herbal lines) before locking commercial batch volumes.",
      "Swarna-yukta preparations follow transparent billed pilot terms reflecting gold bullion value.",
      "In-house filling, induction sealing, batch coding, and label finishing prevent multi-vendor delays.",
    ],
    sections: [
      {
        heading: "From Formulation Brief to Branded Dispatch in Four Steps",
        paragraphs: [
          "1. Share your formulation scope, target dosage forms, and pack sizes. 2. Review formal pricing and evaluate physical samples. 3. Approve artwork for private-label manufacturing under Vaidya oversight. 4. Receive pan-India dispatch from Hathras, UP with archived batch logs for smooth reorders.",
        ],
        highlightNote:
          "Visit our Manufacturing page to request a tailored third-party production quotation and sample kit.",
      },
    ],
    relatedCategorySlug: "vati-gutika",
    relatedProductName: "Vati-Gutika Range (12 Formulas)",
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
