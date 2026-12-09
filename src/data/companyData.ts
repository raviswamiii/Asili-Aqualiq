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
    shortName: brandName,
    tagline: "Where time becomes character.",
    description:
      "A fictional independent Scotch whisky house devoted to slow maturation, quiet restraint, and unhurried craft.",
    philosophy:
      "Time is not an ingredient we accelerate. Every cask is left to speak at its own pace in stone silence.",
    story: `Conceived as a fictional Highland reserve house, ${brandName} explores the dialogue between malted barley, copper, oak, and decades of unhurried stillness.`,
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
    palette: {
      mainBackground: "#09090B",
      secondaryBackground: "#111114",
      surface: "#1A1A1F",
      primaryAccent: "#EB2F48",
      champagneAccent: "#F0C24B",
      mainText: "#F2F2F4",
      secondaryText: "#9A9AA3",
      borderSubtle: "rgba(242, 242, 244, 0.14)",
    },
    fonts: {
      display: "Big Shoulders",
      body: "Barlow",
    },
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
      image: "/images/hero-home-dark.webp",
      mobileImage: "/images/hero-home-m2.webp",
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
    craftsmanshipJourney: {
      eyebrow: "The Craftsmanship Journey",
      heading: "Where time becomes character.",
      description:
        "Four unhurried disciplines govern every drop, from cold highland water to the final hand-drawn sample.",
      stages: [
        {
          number: "01",
          title: "Ingredients",
          subtitle: "Barley, spring water & mountain air",
          description:
            "Golden malted barley meets soft mineral water drawn across ancient granite slopes.",
          detail:
            "Illustrative stage: Floor-malted grain and soft highland water form the quiet foundation of spirit texture.",
          image: "/images/stage-kitoko-label.webp",
          imageAlt:
            "Close view of the Kitoko Tangawizi label with fresh ginger root artwork",
        },
        {
          number: "02",
          title: "Distillation",
          subtitle: "Copper, vapour & unhurried cuts",
          description:
            "Tall copper swan-neck stills coax delicate orchard warmth and gentle oiliness from the wash.",
          detail:
            "Illustrative stage: Slow distillation favours copper contact and narrow heart cuts for clarity.",
          image: "/images/stage-mambo-label.webp",
          imageAlt:
            "Close view of the Mambo Waragi Gin red and gold crowned lion label",
        },
        {
          number: "03",
          title: "Maturation",
          subtitle: "Oak, cellar damp & stillness",
          description:
            "Charred American and European oak casks rest on earth floors where seasons breathe softly through staves.",
          detail:
            "Illustrative stage: Low dunnage storage slows evaporation and deepens spice and dried fruit notes.",
          image: "/images/stage-oui-label.webp",
          imageAlt:
            "Close view of the Oui Kifaru Gold black and gold rhino label",
        },
        {
          number: "04",
          title: "Craftsmanship",
          subtitle: "Selection by nose, never by calendar",
          description:
            "Every cask is sampled by hand with a copper valinch until harmony outweighs youth.",
          detail:
            "Illustrative stage: Individual casks are married only when aroma, palate, and finish reach equilibrium.",
          image: "/images/stage-trio-caps.webp",
          imageAlt:
            "Kitoko Tangawizi, Oui Kifaru Gold and Mambo Waragi Gin shoulder to shoulder in crimson light",
        },
      ],
    },
    heritageOrigin: {
      eyebrow: "Heritage & Origin",
      heading: "Rooted in mist, stone, and silence.",
      subheading: "Glenvoor Valley · Illustrative Placeholder Origin",
      story: `Set within a fictional highland glen where dark water mirrors brooding skies, ${brandName} draws its aesthetic from weathered slate, peat smoke on winter wind, and quiet architecture built to outlast trends.`,
      originNote:
        "Note: All origin locations, estate names, and archival references displayed here are fictional placeholder copy intended for brand presentation.",
      image: "/images/origin-lineup-wide.webp",
      imageAlt:
        "Kitoko Tangawizi, Oui Kifaru Gold and Mambo Waragi Gin standing apart on a glossy black floor",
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
      image: "/images/hero-about-dark.webp",
      mobileImage: "/images/hero-about-m2.webp",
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
    craftsmanshipStory: {
      eyebrow: "Distillery Monograph",
      heading: "Technical discipline behind the glass.",
      description:
        "Beyond the broad story of making, these four archival studies examine the physical craft choices that define our fictional house profile.",
      stages: [
        {
          number: "I",
          title: "Malting & Kiln Restraint",
          subtitle: "Low-temperature drying & unhurried mashing",
          description:
            "Gently kilned barley preserves delicate cereal sweetness while extended mashing draws clear, sweet wort free of harsh husk tannins.",
          detail:
            "Long, cool washbacks encourage gentle orchard-ester formation before the stills are ever charged.",
          image: "/images/stage-kitoko-label.webp",
          imageAlt:
            "Close view of the Kitoko Tangawizi label with fresh ginger root artwork",
        },
        {
          number: "II",
          title: "Lyne-Arm Reflux Control",
          subtitle: "Measured vapour pace & narrow heart cuts",
          description:
            "Moderate steam charge inside hammered copper encourages continuous reflux, refining spirit texture without stripping body.",
          detail:
            "Only the narrowest central spirit fraction is collected for long-term wood maturation.",
          image: "/images/stage-mambo-label.webp",
          imageAlt:
            "Close view of the Mambo Waragi Gin red and gold crowned lion label",
        },
        {
          number: "III",
          title: "Low-Tier Warehouse Rest",
          subtitle: "Cool earthen humidity & seasoned oak porosity",
          description:
            "Resting close to damp stone runners moderates seasonal swings, allowing spirit and oak toast to exchange softly across years.",
          detail:
            "Natural evaporation concentrates texture slowly while preserving bright fruit beneath dark wood.",
          image: "/images/stage-oui-label.webp",
          imageAlt:
            "Close view of the Oui Kifaru Gold black and gold rhino label",
        },
        {
          number: "IV",
          title: "Marriage & Equilibrium",
          subtitle: "Sensory evaluation prior to bottling",
          description:
            "Individual casks are nosed side by side and wedded in neutral oak only when spice, honey, and tannin sit in quiet harmony.",
          detail:
            "Illustrative house standard: rested after marriage so flavours settle completely before bottling.",
          image: "/images/stage-trio-caps.webp",
          imageAlt:
            "Kitoko Tangawizi, Oui Kifaru Gold and Mambo Waragi Gin shoulder to shoulder in crimson light",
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
      image: "/images/hero-collection-dark-v2.webp",
      mobileImage: "/images/hero-collection-m2.webp",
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
      image: "/images/hero-contact-dark.webp",
      mobileImage: "/images/hero-contact-m2.webp",
      imageAlt:
        "Mambo Waragi Gin and Kitoko Tangawizi side by side in a lit crimson arch on black",
    },
    introduction: {
      eyebrow: "At Your Service",
      heading: "Quiet attention, never automated haste.",
      description:
        "Whether you are curating a private tasting room, requesting press materials, or exploring bespoke brand representation, our fictional house correspondence desk welcomes your note.",
      note: `Please note: ${brandName} is a fictional brand showcase and does not process online alcohol orders.`,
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
      eyebrow: "Written Inquiry",
      heading: "Compose a Message",
      description:
        "Complete the form below to prepare a direct email inquiry to our configured concierge address.",
      submissionMode: "mailto",
      mailtoSubjectPrefix: `[${brandName} House Inquiry]`,
      previewNotice:
        "Frontend-only static mode: submitting opens your default mail client addressed to our concierge, without storing data on a server.",
      fields: {
        nameLabel: "Full Name",
        namePlaceholder: "Alistair MacLeod",
        emailLabel: "Email Address",
        emailPlaceholder: "name@example.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Private tasting inquiry or editorial request",
        messageLabel: "Message",
        messagePlaceholder:
          "Share the nature of your inquiry, preferred dates, or requested expressions...",
        submitLabel: "Prepare Email Inquiry",
        submittingLabel: "Preparing Inquiry...",
      },
      mailtoSuccessMessage:
        "Your inquiry has been prepared for your email client. If it did not open automatically, please write directly to the concierge address listed beside this form.",
      previewSuccessMessage:
        "Preview mode: form validation succeeded. Configure an endpoint or mailto mode in companyData.ts for live delivery.",
      endpointSuccessMessage: `Thank you. Your correspondence has been dispatched to the ${brandName} House desk.`,
      errorMessage:
        "We could not complete your request automatically. Please verify your entries or reach us directly by email.",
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
