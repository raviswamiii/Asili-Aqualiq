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

const rangeSentence =
  "Oui Kifaru Gold whiskey, Mambo Waragi Gin and Kitoko Tangawizi";

export const companyData: CompanyData = {
  brand: {
    name: brandName,
    tagline: "Where time becomes character.",
    description: `${brandName} brings together ${rangeSentence}—bold bottlings made with character and poured to be shared.`,
    philosophy:
      "A bottle should say one thing clearly, and say it well.",
    originLabel: "Whiskey · Waragi Gin · Tangawizi",
    logo: {
      mark: brandMark,
      wordmark: brandWordmark,
      submark: "FINE SPIRITS",
      alt: `${brandName} crest`,
    },
    favicon: faviconPath,
    // Placeholder profiles: replace with the brand's real, live links (an empty list hides the channel blocks).
    socialLinks: [
      {
        platform: "Instagram",
        label: "Instagram",
        href: `https://instagram.com/${brandSlug}-placeholder`,
        handle: `@${brandDomainSlug}.house`,
      },
      {
        platform: "WhatsApp",
        label: "WhatsApp",
        // Placeholder number (same as contactInfo.phone): use the real WhatsApp number, digits only
        href: "https://wa.me/441463000184",
        handle: "+44 (0) 1463 000 184",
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
      headlineLines: ["THE ART", "OF TIME"],
      supportingHeadline: "Some spirits are made to be remembered.",
      description: `Whiskey, waragi gin and ginger: three bottlings from ${brandName}, each with a character all its own.`,
      image: "/images/hero-home-wide.webp",
      mobileImage: "/images/hero-home-stage.webp",
      mobileImageAspect: "1158 / 1016",
      imageAlt:
        "Mambo Waragi Gin, Oui Kifaru Gold whiskey and Kitoko Tangawizi in a lit crimson arch on black",
      primaryCta: {
        label: "Explore Collection",
        href: "/collection",
      },
      secondaryCta: {
        label: "Our Story",
        href: "/about",
      },
    },
    brandIntroduction: {
      heading: "Some things cannot be rushed.",
      statement:
        "Made with character. Bottled with pride. Poured to be shared.",
      body: `Every ${brandName} bottling is built around one clear idea—the warmth of golden malt, the clean edge of grain spirit, the fire of fresh ginger root—and carries it all the way to a label you remember.`,
      image: "/images/intro-mambo-portrait.webp",
      imageAlt:
        "Mambo Waragi Gin bottle with its crowned lion label in a crimson arch",
      cta: {
        label: "Read Our Story",
        href: "/about",
      },
    },
    signatureCollection: {
      heading: "Three characters, one house.",
      description:
        "Golden blended malt, clear waragi gin and ruby-red ginger—each with its own crest, its own character and its own place at the table.",
      cta: {
        label: "View Full Collection",
        href: "/collection",
      },
      exploreActionLabel: "Explore Bottling",
    },
    tastingExperience: {
      heading: "Measured in warmth, texture, and lingering silence.",
      description:
        "Oui Kifaru Gold opens with honeyed malt and vanilla, moves through caramel and dried fruit, and settles into a smooth, warming oak sweetness.",
      image: "/images/tasting-oui-portrait.webp",
      imageAlt:
        "Oui Kifaru Gold 90 ml whiskey flask glowing amber in a crimson arch",
      pillars: [
        {
          title: "Aroma",
          subtitle: "The First Invitation",
          description: "Warm honeyed malt, vanilla, and light toasted oak.",
        },
        {
          title: "Palate",
          subtitle: "Weight & Structure",
          description:
            "Rich golden malt, caramel, dried fruit, and gentle spice.",
        },
        {
          title: "Finish",
          subtitle: "The Quiet Echo",
          description: "Smooth and warming with a lingering oak sweetness.",
        },
      ],
      disclaimer: "Enjoy responsibly. For adults of legal drinking age only.",
    },
    closingStatement: {
      heading: "An expression shaped by craft.",
      description:
        "Enter the collection for the tasting notes, strength and bottle details of every bottling.",
      image: "/images/closing-bokeh.webp",
      imageAlt:
        "Blurred red, amber and clear bottle shapes glowing against black",
      primaryCta: {
        label: "Explore the Collection",
        href: "/collection",
      },
      secondaryCta: {
        label: "Get in Touch",
        href: "/contact",
      },
    },
  },
  about: {
    hero: {
      primaryCtaLabel: "Our Philosophy",
      heading: "Character in every bottle.",
      subheading: "Whiskey · Waragi Gin · Tangawizi",
      description: `${brandName} takes its name from asili, the Swahili word for origin—and builds every bottling around bold character and a clear identity.`,
      image: "/images/hero-about-wide.webp",
      mobileImage: "/images/hero-about-stage.webp",
      mobileImageAspect: "694 / 1014",
      imageAlt:
        "Oui Kifaru Gold whiskey flask in a lit crimson arch on black",
    },
    philosophy: {
      heading: "One clear idea in every glass.",
      quote: "“A bottle should say one thing clearly—and say it well.”",
      paragraphs: [
        `Every ${brandName} label carries a symbol you remember: the charging Kifaru rhino, the crowned Mambo lion, the golden root of Kitoko Tangawizi.`,
        "Each symbol is matched to what is in the glass—golden malt warmth, clean grain spirit, and fresh ginger fire.",
      ],
      image: "/images/intro-mambo-portrait.webp",
      imageAlt:
        "Mambo Waragi Gin bottle with its crowned lion label in a crimson arch",
      principles: [
        {
          title: "Bold Character",
          description:
            "Each bottling is built around one clear idea, from malt warmth to ginger fire, and never blurred into the next.",
        },
        {
          title: "Made to Travel",
          description:
            "From the 90 ml Oui Kifaru Gold flask to the 300 ml Mambo Waragi Gin bottle, our formats are made to carry and to share.",
        },
        {
          title: "Labels with Meaning",
          description:
            "“Le pouvoir est en toi” on Mambo. “Fungola moko, fungola esengo” on Kitoko. Every label carries words worth repeating.",
        },
      ],
    },
    heritageCharacter: {
      heading: "Names with roots.",
      originDescription:
        "Asili means origin in Swahili. Kifaru is the rhinoceros and tangawizi is ginger; kitoko means beautiful in Lingala. Every name in our range carries its meaning on the label.",
      image: "/images/pair-oui-kitoko.webp",
      imageAlt:
        "Oui Kifaru Gold and Kitoko Tangawizi together in a lit crimson arch on black",
      metrics: [
        { label: "Bottlings", value: "Three" },
        { label: "Range", value: "Whiskey, Gin & Ginger" },
        { label: "Names", value: "Swahili & Lingala" },
      ],
    },
    closing: {
      heading: "Expressions shaped by this house.",
      description:
        "Explore the tasting notes, strength and character of each bottling.",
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
      primaryCtaLabel: "View the Range",
      heading: "Bold by name, bold in the glass.",
      description: `Our range—${rangeSentence}—each defined by bold character and balance.`,
      image: "/images/hero-collection-wide.webp",
      mobileImage: "/images/hero-collection-stage.webp",
      mobileImageAspect: "812 / 988",
      imageAlt:
        "Kitoko Tangawizi, Oui Kifaru Gold and Mambo Waragi Gin grouped in a lit crimson arch on black",
    },
    categories: {
      heading: "Filter by Category",
      allLabel: "All Bottlings",
      emptyMessage: "No bottlings match the selected category.",
    },
    collection: {
      heading: "The Range",
      description:
        "Select any bottling for its tasting notes, strength and bottle details.",
      exploreLabel: "Explore Details",
      modalLabels: {
        close: "Close details",
        aroma: "Aroma",
        flavour: "Palate",
        finish: "Finish",
        inquireCta: "Make an Inquiry",
        inquireHref: "/contact",
      },
    },
    signatureShowcase: {
      heading: "Detail in light, glass, and amber.",
      description:
        "A closer look at our flagship flask—the charging Kifaru rhino, the black and gold label, and the deep amber malt behind it.",
      macroImage: "/images/showcase-oui-macro.webp",
      macroImageAlt:
        "Close study of the Oui Kifaru Gold flask: amber whiskey behind the black and gold rhino label",
      featuredProductSlug: "oui-kifaru-gold",
    },
    closing: {
      heading: "Looking for our bottlings?",
      description:
        "For trade, distribution, hospitality and press inquiries, reach our team directly.",
      image: "/images/closing-bokeh.webp",
      imageAlt:
        "Blurred red, amber and clear bottle shapes glowing against black",
      primaryCta: {
        label: "Contact Us",
        href: "/contact",
      },
      secondaryCta: {
        label: "Read Our Story",
        href: "/about",
      },
    },
  },
  contactPage: {
    hero: {
      heading: "Speak with the House.",
      description:
        "For trade, distribution, hospitality and press inquiries.",
      image: "/images/hero-contact-wide.webp",
      mobileImage: "/images/hero-contact-stage.webp",
      mobileImageAspect: "975 / 993",
      imageAlt:
        "Mambo Waragi Gin and Kitoko Tangawizi side by side in a lit crimson arch on black",
    },
    introduction: {
      heading: "Every message is read by a person.",
    },
    contactInfo: {
      heading: "Contact Details",
      // Placeholder details: replace with the brand's real ones (an empty value hides its block).
      emailLabel: "Email",
      email: `concierge@${brandDomainSlug}.example`,
      phoneLabel: "Phone",
      phone: "+44 (0) 1463 000 184",
      addressLabel: "Address",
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
      socialHeading: "Follow Us",
    },
    form: {
      heading: "Contact Details",
    },
    closing: {
      heading: "Until the next pour.",
      description: "Enjoy responsibly, in good company.",
      image: "/images/closing-bokeh.webp",
      imageAlt: "Blurred red, amber and clear bottle shapes glowing against black",
    },
  },
  footer: {
    brandStatement: `Home of ${rangeSentence}—bold bottlings with character, made to be shared.`,
    navigationHeading: "Navigation",
    contactHeading: "House Desk",
    socialHeading: "Channels",
    copyrightPrefix: "©",
    copyrightSuffix: `${brandName}. All rights reserved.`,
  },
  ageVerification: {
    enabled: true,
    minimumAge: 18,
    persistenceDays: 30,
    storageKey: `${brandSlug.replaceAll("-", "_")}_age_verified_v1`,
    heading: `Welcome to ${brandName}`,
    message:
      "By entering this site, you confirm that you are of legal drinking age in your country of residence.",
    confirmLabel: "I Am of Legal Age",
    declineLabel: "I Am Under Legal Age",
    declinedHeading: "Access Restricted",
    declinedMessage: `Thank you for visiting ${brandName}. This site is only for people of legal drinking age.`,
    reconsiderLabel: "Reconfirm Age",
    notice: `Please enjoy ${brandName} responsibly.`,
  },
  seo: {
    siteTitle: `${brandWordmark} | The Art of Time — Whiskey, Waragi Gin & Tangawizi`,
    titleTemplate: `%s | ${brandWordmark}`,
    defaultDescription: `${brandName}: ${rangeSentence}. Bold bottlings made with character.`,
    canonicalBaseUrl: derivedSiteBaseUrl,
    defaultOgImage: "/images/og-lineup.jpg",
    twitterCard: "summary_large_image",
    locale: "en_GB",
    pages: {
      home: {
        title: `${brandWordmark} | The Art of Time`,
        description: `Some spirits are made to be remembered. Discover ${brandName}: ${rangeSentence}.`,
        ogTitle: `${brandWordmark} — The Art of Time`,
        ogDescription: `${rangeSentence}—bold bottlings made with character.`,
        ogImage: "/images/og-lineup.jpg",
        canonicalPath: "/",
      },
      about: {
        title: "About",
        description: `The story behind ${brandName}: the names, labels and character of our whiskey, waragi gin and Kitoko Tangawizi.`,
        ogTitle: `About ${brandName}`,
        ogDescription:
          "Where our names come from and what every bottling stands for.",
        ogImage: "/images/stage-mambo-label.webp",
        canonicalPath: "/about",
      },
      products: {
        title: "The Collection",
        description: `Browse the ${brandName} range—Oui Kifaru Gold blended malt whiskey, Mambo Waragi Gin and Kitoko Tangawizi—with tasting notes and bottle details.`,
        ogTitle: `The ${brandName} Collection`,
        ogDescription:
          "Tasting notes, strength and bottle details for every bottling.",
        ogImage: "/images/product-oui-kifaru-gold-v3.webp",
        canonicalPath: "/collection",
      },
      contact: {
        title: "Contact",
        description: `Contact ${brandName} for trade, distribution, hospitality and press inquiries.`,
        ogTitle: `Contact ${brandName}`,
        ogDescription: `Trade, distribution, hospitality and press inquiries for ${brandName}.`,
        ogImage: "/images/pair-oui-kitoko.webp",
        canonicalPath: "/contact",
      },
    },
  },
};
