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

export interface CraftsmanshipStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
  image: string;
  imageAlt: string;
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

export interface PageSeoConfig {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalPath: string;
}

export interface CompanyData {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    philosophy: string;
    story: string;
    originLabel: string;
    logo: {
      mark: string;
      wordmark: string;
      submark: string;
      alt: string;
    };
    favicon: string;
    socialLinks: SocialLink[];
  };
  theme: {
    palette: {
      mainBackground: string;
      secondaryBackground: string;
      surface: string;
      primaryAccent: string;
      champagneAccent: string;
      mainText: string;
      secondaryText: string;
      borderSubtle: string;
    };
    fonts: {
      display: string;
      body: string;
    };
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
      eyebrow: string;
      headlineLines: string[];
      supportingHeadline: string;
      description: string;
      image: string;
      mobileImage: string;
      imageAlt: string;
      primaryCta: ActionLink;
      secondaryCta: ActionLink;
    };
    brandIntroduction: {
      eyebrow: string;
      heading: string;
      statement: string;
      body: string;
      image: string;
      imageAlt: string;
      caption: string;
      cta: ActionLink;
    };
    signatureCollection: {
      eyebrow: string;
      heading: string;
      description: string;
      cta: ActionLink;
      exploreActionLabel: string;
    };
    craftsmanshipJourney: {
      eyebrow: string;
      heading: string;
      description: string;
      stages: CraftsmanshipStage[];
    };
    heritageOrigin: {
      eyebrow: string;
      heading: string;
      subheading: string;
      story: string;
      originNote: string;
      image: string;
      imageAlt: string;
    };
    tastingExperience: {
      eyebrow: string;
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      noteLabel: string;
      pillars: TastingPillar[];
      featuredNotes: {
        aroma: string;
        flavour: string;
        finish: string;
      };
      disclaimer: string;
    };
    closingStatement: {
      eyebrow: string;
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
      eyebrow: string;
      heading: string;
      subheading: string;
      description: string;
      image: string;
      mobileImage: string;
      imageAlt: string;
    };
    philosophy: {
      eyebrow: string;
      heading: string;
      quote: string;
      paragraphs: string[];
      image: string;
      imageAlt: string;
      principles: PrincipleItem[];
    };
    craftsmanshipStory: {
      eyebrow: string;
      heading: string;
      description: string;
      stages: CraftsmanshipStage[];
    };
    heritageCharacter: {
      eyebrow: string;
      heading: string;
      originTitle: string;
      originDescription: string;
      placeholderDisclaimer: string;
      paragraphs: string[];
      image: string;
      imageAlt: string;
      metrics: HeritageHighlight[];
    };
    closing: {
      eyebrow: string;
      heading: string;
      description: string;
      image: string;
      imageAlt: string;
      cta: ActionLink;
    };
  };
  productsPage: {
    hero: {
      eyebrow: string;
      heading: string;
      description: string;
      image: string;
      mobileImage: string;
      imageAlt: string;
    };
    categories: {
      eyebrow: string;
      heading: string;
      allLabel: string;
      emptyMessage: string;
    };
    collection: {
      eyebrow: string;
      heading: string;
      description: string;
      exploreLabel: string;
      modalLabels: {
        close: string;
        aroma: string;
        flavour: string;
        finish: string;
        tastingNotes: string;
        details: string;
        abv: string;
        volume: string;
        age: string;
        origin: string;
        ingredients: string;
        process: string;
        availability: string;
        gallery: string;
        inquireCta: string;
        inquireHref: string;
      };
    };
    signatureShowcase: {
      eyebrow: string;
      heading: string;
      description: string;
      macroImage: string;
      macroImageAlt: string;
      featuredProductSlug: string;
    };
    closing: {
      eyebrow: string;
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
      eyebrow: string;
      heading: string;
      description: string;
      image: string;
      mobileImage: string;
      imageAlt: string;
    };
    introduction: {
      eyebrow: string;
      heading: string;
      description: string;
      note: string;
    };
    contactInfo: {
      eyebrow: string;
      heading: string;
      emailLabel: string;
      email: string;
      phoneLabel: string;
      phone: string;
      addressLabel: string;
      addressLines: string[];
      hoursLabel: string;
      businessHours: BusinessHour[];
      socialHeading: string;
    };
    form: {
      eyebrow: string;
      heading: string;
      description: string;
      submissionMode: "mailto" | "endpoint" | "preview";
      endpointUrl?: string;
      mailtoSubjectPrefix: string;
      previewNotice: string;
      fields: {
        nameLabel: string;
        namePlaceholder: string;
        emailLabel: string;
        emailPlaceholder: string;
        subjectLabel: string;
        subjectPlaceholder: string;
        messageLabel: string;
        messagePlaceholder: string;
        submitLabel: string;
        submittingLabel: string;
      };
      mailtoSuccessMessage: string;
      previewSuccessMessage: string;
      endpointSuccessMessage: string;
      errorMessage: string;
    };
    closing: {
      eyebrow: string;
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
    eyebrow: string;
    heading: string;
    message: string;
    confirmLabel: string;
    declineLabel: string;
    declinedHeading: string;
    declinedMessage: string;
    reconsiderLabel: string;
    notice: string;
  };
  seo: {
    siteTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    canonicalBaseUrl: string;
    defaultOgImage: string;
    twitterHandle: string;
    twitterCard: "summary_large_image" | "summary";
    locale: string;
    pages: {
      home: PageSeoConfig;
      about: PageSeoConfig;
      products: PageSeoConfig;
      contact: PageSeoConfig;
    };
  };
}
