export interface NavItem {
  label: string;
  href: string;
}

export interface ActionLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
  handle: string;
}

export interface TastingPillar {
  title: string;
  subtitle: string;
  description: string;
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export interface HeritageHighlight {
  label: string;
  value: string;
}

export interface BusinessHour {
  days: string;
  hours: string;
}

/** Every page route, defined once and used by navigation, links, canonical URLs and the sitemap. */
export interface SiteRoutes {
  home: string;
  about: string;
  collection: string;
  contact: string;
}

export type PageKey = keyof SiteRoutes;

export interface CompanyData {
  routes: SiteRoutes;
  brand: {
    name: string;
    tagline: string;
    description: string;
    philosophy: string;
    originLabel: string;
    logo: {
      mark: string;
      wordmark: string;
      submark: string;
      alt: string;
      /** Crest image, also used as the organisation logo in structured data */
      src: string;
      width: number;
      height: number;
    };
    favicon: string;
    socialLinks: SocialLink[];
  };
  theme: {
    /** Page ground colour for the browser UI and web manifest; matches --bg-main in globals.css */
    themeColor: string;
    visualSettings: {
      enableFilmGrain: boolean;
      enableSubtleVignette: boolean;
    };
  };
  navigation: {
    items: NavItem[];
    cta: ActionLink;
    mobileOpenLabel: string;
    mobileCloseLabel: string;
  };
  home: {
    hero: {
      headlineLines: string[];
      supportingHeadline: string;
      description: string;
      image: string;
      mobileImage: string;
      /** Width / height of mobileImage, e.g. "812 / 988"; sizes the split hero */
      mobileImageAspect: string;
      imageAlt: string;
      primaryCta: ActionLink;
      secondaryCta: ActionLink;
    };
    brandIntroduction: {
      heading: string;
      statement: string;
      body: string;
      image: string;
      imageAlt: string;
      cta: ActionLink;
    };
    signatureCollection: {
      heading: string;
      description: string;
      cta: ActionLink;
      exploreActionLabel: string;
    };
    tastingExperience: {
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      pillars: TastingPillar[];
      disclaimer: string;
    };
    closingStatement: {
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      primaryCta: ActionLink;
      secondaryCta: ActionLink;
    };
  };
  about: {
    hero: {
      primaryCtaLabel: string;
      heading: string;
      subheading: string;
      description: string;
      image: string;
      mobileImage: string;
      /** Width / height of mobileImage, e.g. "812 / 988"; sizes the split hero */
      mobileImageAspect: string;
      imageAlt: string;
    };
    philosophy: {
      heading: string;
      quote: string;
      paragraphs: string[];
      image: string;
      imageAlt: string;
      principles: PrincipleItem[];
    };
    heritageCharacter: {
      heading: string;
      originDescription: string;
      image: string;
      imageAlt: string;
      metrics: HeritageHighlight[];
    };
    closing: {
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      cta: ActionLink;
    };
  };
  productsPage: {
    hero: {
      primaryCtaLabel: string;
      heading: string;
      description: string;
      image: string;
      mobileImage: string;
      /** Width / height of mobileImage, e.g. "812 / 988"; sizes the split hero */
      mobileImageAspect: string;
      imageAlt: string;
    };
    categories: {
      heading: string;
      allLabel: string;
      emptyMessage: string;
    };
    collection: {
      heading: string;
      description: string;
      exploreLabel: string;
      modalLabels: {
        close: string;
        aroma: string;
        flavour: string;
        finish: string;
        inquireCta: string;
        inquireHref: string;
      };
    };
    signatureShowcase: {
      heading: string;
      description: string;
      macroImage: string;
      macroImageAlt: string;
      featuredProductSlug: string;
    };
    closing: {
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      primaryCta: ActionLink;
      secondaryCta: ActionLink;
    };
  };
  contactPage: {
    hero: {
      heading: string;
      description: string;
      image: string;
      mobileImage: string;
      /** Width / height of mobileImage, e.g. "812 / 988"; sizes the split hero */
      mobileImageAspect: string;
      imageAlt: string;
    };
    introduction: {
      heading: string;
    };
    contactInfo: {
      heading: string;
      /* Leave a detail empty to hide it: only real, published contact details belong here */
      emailLabel: string;
      email?: string;
      phoneLabel: string;
      phone?: string;
      addressLabel: string;
      addressLines: string[];
      hoursLabel: string;
      businessHours: BusinessHour[];
      socialHeading: string;
    };
    form: {
      heading: string;
    };
    closing: {
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
    };
  };
  footer: {
    brandStatement: string;
    navigationHeading: string;
    contactHeading: string;
    socialHeading: string;
    copyrightPrefix: string;
    copyrightSuffix: string;
  };
  ageVerification: {
    enabled: boolean;
    minimumAge: number;
    persistenceDays: number;
    storageKey: string;
    heading: string;
    message: string;
    confirmLabel: string;
    declineLabel: string;
    declinedHeading: string;
    declinedMessage: string;
    reconsiderLabel: string;
    notice: string;
  };
  /**
   * SEO-only settings. Titles, descriptions, URLs and images for each page are derived
   * from the page content above (see src/lib/seo.ts), never duplicated here.
   */
  seo: {
    canonicalBaseUrl: string;
    /** Open Graph locale, e.g. "en_GB"; also sets the document language */
    locale: string;
    twitterCard: "summary_large_image" | "summary";
    /** 1200x630 social share image */
    shareImage: {
      src: string;
      width: number;
      height: number;
    };
  };
}
