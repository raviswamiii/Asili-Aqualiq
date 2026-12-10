import type { Metadata } from "next";
import { companyData } from "@/data/companyData";
import type { PageSeoConfig } from "@/types/company";

type PageKey = keyof typeof companyData.seo.pages;

export function buildPageMetadata(pageKey: PageKey): Metadata {
  const { seo, brand } = companyData;
  const pageSeo: PageSeoConfig = seo.pages[pageKey];
  const canonicalUrl = new URL(pageSeo.canonicalPath, seo.canonicalBaseUrl).toString();
  const ogImageUrl = new URL(pageSeo.ogImage || seo.defaultOgImage, seo.canonicalBaseUrl).toString();

  return {
    metadataBase: new URL(seo.canonicalBaseUrl),
    title:
      pageKey === "home"
        ? { absolute: pageSeo.title }
        : pageSeo.title,
    description: pageSeo.description,
    alternates: {
      canonical: pageSeo.canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: seo.locale,
      url: canonicalUrl,
      siteName: brand.name,
      title: pageSeo.ogTitle,
      description: pageSeo.ogDescription,
      images: [
        {
          url: ogImageUrl,
          secureUrl: ogImageUrl,
          width: 1200,
          height: 630,
          alt: pageSeo.ogTitle,
        },
      ],
    },
    twitter: {
      card: seo.twitterCard,
      site: seo.twitterHandle,
      title: pageSeo.ogTitle,
      description: pageSeo.ogDescription,
      images: [ogImageUrl],
    },
  };
}

export function buildRootMetadata(): Metadata {
  const { seo, brand } = companyData;
  const defaultOgImageUrl = new URL(seo.defaultOgImage, seo.canonicalBaseUrl).toString();

  return {
    metadataBase: new URL(seo.canonicalBaseUrl),
    title: {
      default: seo.siteTitle,
      template: seo.titleTemplate,
    },
    description: seo.defaultDescription,
    applicationName: brand.name,
    icons: {
      icon: [
        {
          url: brand.favicon,
          type: "image/png",
          sizes: "256x256",
        },
        {
          url: "/favicon.ico",
          sizes: "32x32",
        },
      ],
      shortcut: brand.favicon,
      apple: [
        {
          url: "/apple-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
    openGraph: {
      type: "website",
      locale: seo.locale,
      siteName: brand.name,
      title: seo.siteTitle,
      description: seo.defaultDescription,
      images: [
        {
          url: defaultOgImageUrl,
          secureUrl: defaultOgImageUrl,
          width: 1200,
          height: 630,
          alt: brand.logo.alt,
        },
      ],
    },
    twitter: {
      card: seo.twitterCard,
      site: seo.twitterHandle,
      title: seo.siteTitle,
      description: seo.defaultDescription,
      images: [defaultOgImageUrl],
    },
  };
}
