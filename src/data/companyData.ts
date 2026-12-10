import type { CompanyData } from "@/types/company";
import { brandConfig } from "@/data/brandConfig";

const derivedSiteBaseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://asili-aqua.vercel.app");

const {
  name: brandName,
  wordmark: brandWordmark,
  mark: brandMark,
  slug: brandSlug,
  domainSlug: brandDomainSlug,
  faviconPath,
} = brandConfig;

export const companyData: CompanyData = {
  brand: {
    name: brandName,
    tagline: "Where time becomes character.",
    description:
      "A fictional independent Scotch whisky house devoted to slow maturation, quiet restraint, and unhurried craft.",
    philosophy:
      "Time is not an ingredient we accelerate. Every cask is left to speak at its own pace in stone silence.",
    originLabel: "Glenvoor Valley · Fictional Placeholder Estate",
    logo: {
      mark: brandMark,
      wordmark: brandWordmark,
      submark: "SCOTCH WHISKY HOUSE",
      alt: `${brandName} Scotch Whisky House Crest`,
    },
    favicon: faviconPath,
    socialLinks: [
      {
        platform: "Instagram",
        label: "Instagram",
        href: `https://instagram.com/${brandSlug}-placeholder`,
        handle: `@${brandDomainSlug}.house`,
      },
      {
        platform: "Journal",
        label: "Editorial Journal",
        href: "/about",
        handle: "House Notes",
      },
      {
        platform: "LinkedIn",
        label: "LinkedIn",
        href: `https://linkedin.com/company/${brandSlug}-placeholder`,
        handle: `${brandName} House`,
      },
    ],
  },
  theme: {
    visualSettings: {
      enableFilmGrain: true,
      enableSubtleVignette: true,
    },
  },
  navigation: {
    items: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Collection", href: "/collection" },
      { label: "Contact", href: "/contact" },
    ],
    cta: {
      label: "The Collection",
      href: "/collection",
    },
    mobileOpenLabel: "Open navigation menu",
    mobileCloseLabel: "Close navigation menu",
  },
  home: {
    hero: {
      eyebrow: "Single Malt Reserve",
      headlineLines: ["THE ART", "OF TIME"],
      supportingHeadline: "Some spirits are made to be remembered.",
      description: `Shaped in stone warehouses and patient oak, ${brandName} honours stillness above haste.`,
      image: "/images/hero-home-wide.webp",
      mobileImage: "/images/hero-home-stage.webp",
      imageAlt:
        "Mambo Waragi Gin, Oui Kifaru Gold whiskey and Kitoko Tangawizi in a lit crimson arch on black",
      primaryCta: {
        label: "Explore Collection",
        href: "/collection",
      },
      secondaryCta: {
        label: "Our Craft",
        href: "/about",
      },
    },
    brandIntroduction: {
      eyebrow: "The House Philosophy",
      heading: "Some things cannot be rushed.",
      statement:
        "Crafted with patience. Defined by character. Drawn only when the wood has finished its quiet work.",
      body: "Inside dark stone walls, spirit and oak enter a slow conversation measured in seasons rather than schedules. Our fictional house exists to celebrate measured restraint, natural colour, and unhurried balance.",
      image: "/images/intro-mambo-portrait.webp",
      imageAlt:
        "Mambo Waragi Gin bottle with its crowned lion label in a crimson arch",
      caption: "Oak char & crystal · Illustrative house study",
      cta: {
        label: "Read the House Story",
        href: "/about",
      },
    },
    signatureCollection: {
      eyebrow: "Signature Expressions",
      heading: "A quiet study in amber and oak.",
      description:
        "Each release represents a distinct dialogue between spirit weight, cask wood, and time in warehouse silence.",
      cta: {
        label: "View Full Collection",
        href: "/collection",
      },
      exploreActionLabel: "Explore Expression",
    },
    tastingExperience: {
      eyebrow: "The Tasting Experience",
      heading: "Measured in warmth, texture, and lingering silence.",
      description:
        "True character reveals itself gradually in the glass—first as toasted cedar and orchard honey, then unfolding across silk spice and dark cocoa.",
      image: "/images/tasting-oui-portrait.webp",
      imageAlt:
        "Oui Kifaru Gold 90 ml whiskey flask glowing amber in a crimson arch",
      noteLabel: "House Sensory Profile",
      pillars: [
        {
          title: "Aroma",
          subtitle: "The First Invitation",
          description:
            "Warm heather honey, Seville orange peel, antique leather, and faint hearth ember.",
        },
        {
          title: "Palate",
          subtitle: "Weight & Structure",
          description:
            "Velvety malt sweetness layered with roasted fig, dark cacao, and toasted walnut.",
        },
        {
          title: "Finish",
          subtitle: "The Quiet Echo",
          description:
            "Long, poised warmth with dry oak spice, nutmeg, and gentle sea-mist salinity.",
        },
      ],
      featuredNotes: {
        aroma: "Heather honey, charred oak, dried apricot, toasted almond.",
        flavour: "Velvet malt, dark treacle, warm clove, Seville marmalade.",
        finish: "Long dry oak resonance with lingering cocoa and gentle ember.",
      },
      disclaimer: "Savour thoughtfully. Intended for adult appreciation only.",
    },
    closingStatement: {
      eyebrow: "Private House Archive",
      heading: "An expression shaped by craft.",
      description:
        "Enter the collection to inspect every bottling, sensory note, and warehouse study in detail.",
      image: "/images/closing-bokeh.webp",
      imageAlt:
        "Blurred red, amber and clear bottle shapes glowing against black",
      primaryCta: {
        label: "Explore the Collection",
        href: "/collection",
      },
      secondaryCta: {
        label: "Arrange an Inquiry",
        href: "/contact",
      },
    },
  },
  about: {
    hero: {
      eyebrow: "About the House",
      heading: "Patience etched in oak and stone.",
      subheading: "Fictional Scotch Whisky House · Editorial Monograph",
      description: `${brandName} was imagined as a tribute to quiet provenance—where craftsmanship is measured not by volume, but by stillness.`,
      image: "/images/hero-about-wide.webp",
      mobileImage: "/images/hero-about-stage.webp",
      imageAlt:
        "Oui Kifaru Gold whiskey flask in a lit crimson arch on black",
    },
    philosophy: {
      eyebrow: "Our Philosophy",
      heading: "Restraint is our rarest ingredient.",
      quote:
        "“We do not ask the cask for speed. We give it darkness, cool air, and decades of uninterrupted quiet.”",
      paragraphs: [
        `Modern spirits often chase spectacle. ${brandName} chooses permanence: heavy flint glass, honest wood, and flavours composed like an unhurried evening conversation.`,
        "Every creative choice—from water warmth to cask charring—serves texture and balance rather than haste.",
      ],
      image: "/images/intro-mambo-portrait.webp",
      imageAlt:
        "Mambo Waragi Gin bottle with its crowned lion label in a crimson arch",
      principles: [
        {
          title: "Unhurried Maturation",
          description:
            "Casks rest in cool, humid stone chambers where temperature shifts gently across the seasons.",
        },
        {
          title: "Copper Integrity",
          description:
            "Slow vapour ascent allows heavy impurities to fall back, leaving a supple, luminous new-make spirit.",
        },
        {
          title: "Measured Blending",
          description:
            "Small-parcel marriages balance oak tannin, sherry richness, and delicate highland smoke.",
        },
      ],
    },
    heritageCharacter: {
      eyebrow: "Heritage & Character",
      heading: "A fictional house built on timeless craft codes.",
      originTitle: "Glenvoor Valley (Fictional Origin Placeholder)",
      originDescription: `While ${brandName} is an entirely fictional showcase house, its visual and sensory architecture honours classic Scottish distillation traditions—granite hills, peat heather, and quiet stone warehouses.`,
      placeholderDisclaimer:
        "All geographical references, distillery names, and archival notes in this showcase are fictional placeholders editable via companyData.ts.",
      paragraphs: [
        "Our house aesthetic pairs obsidian slate with warm burnished bronze—echoing dark warehouse shadows illuminated by a single shaft of amber light through oak and crystal.",
        "Every element on this platform can be adapted cleanly to a real heritage archive simply by replacing the two central data files.",
      ],
      image: "/images/pair-oui-kitoko.webp",
      imageAlt:
        "Oui Kifaru Gold and Kitoko Tangawizi together in a lit crimson arch on black",
      metrics: [
        { label: "House Archetype", value: "Fictional Highland Reserve" },
        { label: "Maturation Vessels", value: "Oloroso & Ex-Bourbon Oak" },
        { label: "Editorial Tone", value: "Quiet Luxury" },
      ],
    },
    closing: {
      eyebrow: "Continue the Journey",
      heading: "Expressions shaped by this house.",
      description:
        "Explore each bottling’s sensory profile, wood lineage, and tasting character.",
      image: "/images/closing-bokeh.webp",
      imageAlt: "Blurred red, amber and clear bottle shapes glowing against black",
      cta: {
        label: "View Collection",
        href: "/collection",
      },
    },
  },
  productsPage: {
    hero: {
      eyebrow: "The Collection",
      heading: "Expressions of Silence & Oak.",
      description:
        "An editorial archive of our bottlings—whiskey, waragi gin, and Kitoko Tangawizi—each defined by bold character and balance.",
      image: "/images/hero-collection-wide.webp",
      mobileImage: "/images/hero-collection-stage.webp",
      imageAlt:
        "Kitoko Tangawizi, Oui Kifaru Gold and Mambo Waragi Gin grouped in a lit crimson arch on black",
    },
    categories: {
      eyebrow: "Curated Categories",
      heading: "Filter by Expression",
      allLabel: "All Expressions",
      emptyMessage: "No expressions match the selected category.",
    },
    collection: {
      eyebrow: "Bottling Archive",
      heading: "Signature & Reserve Releases",
      description:
        "Select any bottling to open its complete sensory dossier, cask lineage, and macro photography.",
      exploreLabel: "Explore Details",
      modalLabels: {
        close: "Close dossier",
        aroma: "Aroma",
        flavour: "Palate",
        finish: "Finish",
        tastingNotes: "Tasting Notes",
        details: "Expression Details",
        abv: "Strength",
        volume: "Format",
        age: "Maturation Note",
        origin: "Origin",
        ingredients: "Composition",
        process: "Craft Process",
        availability: "Archive Status",
        gallery: "Visual Studies",
        inquireCta: "Private House Inquiry",
        inquireHref: "/contact",
      },
    },
    signatureShowcase: {
      eyebrow: "Signature Showcase",
      heading: "Detail in light, glass, and amber.",
      description:
        "A closer sensory study of our flagship expression—where heavy flint glass, embossed crest paper, and long-rested spirit meet.",
      macroImage: "/images/showcase-oui-macro.webp",
      macroImageAlt:
        "Close study of the Oui Kifaru Gold flask: amber whiskey behind the black and gold rhino label",
      featuredProductSlug: "oui-kifaru-gold",
    },
    closing: {
      eyebrow: "House Concierge",
      heading: "Wish to explore our archive?",
      description: `${brandName} does not sell spirits online. For editorial, hospitality, or private house inquiries, reach our team directly.`,
      image: "/images/closing-bokeh.webp",
      imageAlt:
        "Blurred red, amber and clear bottle shapes glowing against black",
      primaryCta: {
        label: "Contact the House",
        href: "/contact",
      },
      secondaryCta: {
        label: "Read Craft Story",
        href: "/about",
      },
    },
  },
  contactPage: {
    hero: {
      eyebrow: "Correspondence",
      heading: "Speak with the House.",
      description:
        "For editorial inquiries, hospitality collaborations, and private tasting house requests.",
      image: "/images/hero-contact-wide.webp",
      mobileImage: "/images/hero-contact-stage.webp",
      imageAlt:
        "Mambo Waragi Gin and Kitoko Tangawizi side by side in a lit crimson arch on black",
    },
    introduction: {
      heading: "Quiet attention, never automated haste.",
    },
    contactInfo: {
      eyebrow: "House Directory",
      heading: "Direct Details",
      emailLabel: "Electronic Mail",
      email: `concierge@${brandDomainSlug}.example`,
      phoneLabel: "Telephone",
      phone: "+44 (0) 1463 000 184",
      addressLabel: "Fictional Tasting House",
      addressLines: [
        `${brandName} House, Glenvoor Road`,
        `Inverness-shire IV00 1${brandMark} (Placeholder)`,
        "Northern Highlands, Scotland",
      ],
      hoursLabel: "Correspondence Hours",
      businessHours: [
        { days: "Monday — Thursday", hours: "09:30 – 17:30 GMT" },
        { days: "Friday", hours: "09:30 – 16:00 GMT" },
        { days: "Saturday — Sunday", hours: "By Private Appointment" },
      ],
      socialHeading: "House Channels",
    },
    form: {
      heading: "Compose a Message",
    },
    closing: {
      eyebrow: "Glenvoor House",
      heading: "Until the next quiet dram.",
      description:
        "Crafted for unhurried moments. Enjoyed responsibly in good company.",
      image: "/images/closing-bokeh.webp",
      imageAlt: "Blurred red, amber and clear bottle shapes glowing against black",
    },
  },
  footer: {
    brandStatement:
      "A fictional luxury Scotch whisky house dedicated to patient oak maturation, quiet design, and enduring character.",
    navigationHeading: "Navigation",
    contactHeading: "House Desk",
    socialHeading: "Channels",
    copyrightPrefix: "©",
    copyrightSuffix: `${brandName} House. Fictional brand showcase.`,
   
  },
  ageVerification: {
    enabled: true,
    minimumAge: 18,
    persistenceDays: 30,
    storageKey: `${brandSlug.replaceAll("-", "_")}_age_verified_v1`,
    eyebrow: "Age Verification",
    heading: `Enter ${brandName} House`,
    message:
      "By entering this showcase, you confirm that you meet the legal age required to view alcoholic spirit content in your country or jurisdiction.",
    confirmLabel: "I Am of Legal Age",
    declineLabel: "I Am Under Legal Age",
    declinedHeading: "Access Restricted",
    declinedMessage: `Thank you for visiting ${brandName}. Access to this whisky showcase is reserved strictly for individuals of legal drinking age.`,
    reconsiderLabel: "Reconfirm Age",
    notice: `Enjoy ${brandName} thoughtfully and responsibly.`,
  },
  seo: {
    siteTitle: `${brandWordmark} | The Art of Time — Luxury Scotch Whisky Showcase`,
    titleTemplate: `%s | ${brandWordmark}`,
    defaultDescription: `Explore ${brandName}, a fictional luxury Scotch whisky house defined by patient maturation, copper distillation, and quiet Highland character.`,
    canonicalBaseUrl: derivedSiteBaseUrl,
    defaultOgImage: "/images/og-lineup.jpg",
    twitterHandle: `@${brandDomainSlug}_house`,
    twitterCard: "summary_large_image",
    locale: "en_GB",
    pages: {
      home: {
        title: `${brandWordmark} | The Art of Time — Luxury Scotch Whisky`,
        description: `Some spirits are made to be remembered. Enter the ${brandName} House digital showcase of unhurried Scotch whisky craftsmanship.`,
        ogTitle: `${brandWordmark} — The Art of Time`,
        ogDescription:
          "A cinematic luxury Scotch whisky brand showcase celebrating patient maturation, copper stills, and amber craft.",
        ogImage: "/images/og-lineup.jpg",
        canonicalPath: "/",
      },
      about: {
        title: "About & Craftsmanship",
        description: `Discover the philosophy, copper distillation stages, and fictional Highland provenance behind ${brandName} Scotch Whisky House.`,
        ogTitle: `About ${brandName} — Craftsmanship & Heritage`,
        ogDescription:
          "Inside our unhurried four-stage discipline: barley, copper distillation, dunnage oak maturation, and hand selection.",
        ogImage: "/images/stage-mambo-label.webp",
        canonicalPath: "/about",
      },
      products: {
        title: "The Collection",
        description: `Browse ${brandName}’s curated archive of fictional single malt, cask strength, and peated Scotch whisky expressions.`,
        ogTitle: `The ${brandName} Collection — Whisky Expressions`,
        ogDescription:
          "Explore tasting notes, aroma profiles, and detailed craftsmanship studies across our signature expressions.",
        ogImage: "/images/product-oui-kifaru-gold-v3.webp",
        canonicalPath: "/collection",
      },
      contact: {
        title: "Contact & Inquiries",
        description: `Connect with the ${brandName} House concierge desk for editorial requests, hospitality inquiries, and private tasting correspondence.`,
        ogTitle: `Contact ${brandName} House`,
        ogDescription: `Reach our correspondence desk or prepare a direct inquiry regarding the ${brandName} whisky showcase.`,
        ogImage: "/images/pair-oui-kitoko.webp",
        canonicalPath: "/contact",
      },
    },
  },
};
