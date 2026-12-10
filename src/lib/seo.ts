import type { Metadata } from "next";
import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import type { PageKey } from "@/types/company";

/*
 * Every SEO value is derived from the content the pages already render (companyData,
 * productsData), so a copy change on the site updates its search and share metadata too.
 */

const { brand, routes, navigation, home, about, productsPage, contactPage, seo } =
  companyData;

export const siteUrl = seo.canonicalBaseUrl.replace(/\/$/, "");

/** Absolute URL for a site path, for canonical links, sitemaps and structured data. */
export function absoluteUrl(path: string): string {
  return new URL(path, `${siteUrl}/`).toString();
}

/** "en_GB" (Open Graph) to "en-GB" (HTML lang / schema.org inLanguage). */
export const htmlLang = seo.locale.replace("_", "-");

// Short words stay lower case inside a title ("The Art of Time", "Speak with the House")
const MINOR_WORDS = new Set(["a", "an", "and", "as", "at", "by", "for", "in", "of", "on", "or", "the", "to", "with"]);

const toTitleCase = (text: string) =>
  text
    .toLowerCase()
    .split(" ")
    .map((word, index) =>
      index > 0 && MINOR_WORDS.has(word.replace(/[^a-z]/g, ""))
        ? word
        : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(" ");

const withoutFinalStop = (text: string) => text.replace(/[.\s]+$/, "");

/** The navigation label shown for a route ("About", "Collection"...). */
function navLabel(path: string): string {
  return navigation.items.find((item) => item.href === path)?.label ?? brand.name;
}

/** Page title in the form "Nav Label — Hero heading" (the template adds the brand). */
function sectionTitle(path: string, heroHeading: string): string {
  return `${navLabel(path)} — ${toTitleCase(withoutFinalStop(heroHeading))}`;
}

export interface PageSeo {
  path: string;
  /** Title without the brand suffix; the home title is used as-is */
  title: string;
  description: string;
  /** Hero image of the page, listed in the sitemap */
  image: string;
  imageAlt: string;
}

const homeTitle = `${brand.name} — ${toTitleCase(home.hero.headlineLines.join(" "))}`;

export const pageSeo: Record<PageKey, PageSeo> = {
  home: {
    path: routes.home,
    title: homeTitle,
    description: `${home.hero.supportingHeadline} ${home.hero.description}`,
    image: home.hero.image,
    imageAlt: home.hero.imageAlt,
  },
  about: {
    path: routes.about,
    title: sectionTitle(routes.about, about.hero.heading),
    description: about.hero.description,
    image: about.hero.image,
    imageAlt: about.hero.imageAlt,
  },
  collection: {
    path: routes.collection,
    title: sectionTitle(routes.collection, productsPage.hero.heading),
    description: productsPage.hero.description,
    image: productsPage.hero.image,
    imageAlt: productsPage.hero.imageAlt,
  },
  contact: {
    path: routes.contact,
    title: sectionTitle(routes.contact, contactPage.hero.heading),
    description: `${contactPage.hero.description} ${contactPage.introduction.heading}`,
    image: contactPage.hero.image,
    imageAlt: contactPage.hero.imageAlt,
  },
};

const titleTemplate = `%s | ${brand.name}`;

/** The share image is the home hero card: logo, headline and tagline over the bottle lineup. */
const shareImage = {
  url: seo.shareImage.src,
  width: seo.shareImage.width,
  height: seo.shareImage.height,
  alt: `${brand.name}: ${home.hero.headlineLines.join(" ")}. ${home.hero.supportingHeadline} ${home.hero.imageAlt}`,
};

const keywords = [
  brand.name,
  ...productsData.flatMap((product) => [product.name, product.category]),
].filter((keyword, index, list) => list.indexOf(keyword) === index);

/** Site-wide defaults, set once in the root layout. */
export function buildRootMetadata(): Metadata {
  return {
    metadataBase: new URL(`${siteUrl}/`),
    title: {
      default: homeTitle,
      template: titleTemplate,
    },
    description: brand.description,
    applicationName: brand.name,
    authors: [{ name: brand.name, url: siteUrl }],
    creator: brand.name,
    publisher: brand.name,
    keywords,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    icons: {
      // One linked tab icon: browsers fetch every linked icon at high priority during
      // page load. /favicon.ico stays in public/ for clients that request it by default.
      icon: [{ url: brand.favicon, type: "image/png", sizes: "256x256" }],
      shortcut: brand.favicon,
      apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      type: "website",
      locale: seo.locale,
      siteName: brand.name,
      title: homeTitle,
      description: brand.description,
      url: siteUrl,
      images: [shareImage],
    },
    twitter: {
      card: seo.twitterCard,
      title: homeTitle,
      description: brand.description,
      images: [shareImage],
    },
  };
}

/** Per-page title, description, canonical URL and share tags. */
export function buildPageMetadata(pageKey: PageKey): Metadata {
  const page = pageSeo[pageKey];
  const isHome = pageKey === "home";
  const fullTitle = isHome ? page.title : titleTemplate.replace("%s", page.title);

  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: {
      canonical: page.path,
    },
    openGraph: {
      type: "website",
      locale: seo.locale,
      siteName: brand.name,
      url: absoluteUrl(page.path),
      title: fullTitle,
      description: page.description,
      images: [shareImage],
    },
    twitter: {
      card: seo.twitterCard,
      title: fullTitle,
      description: page.description,
      images: [shareImage],
    },
  };
}
