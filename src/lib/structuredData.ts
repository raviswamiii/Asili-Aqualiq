import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import type { PageKey } from "@/types/company";
import { absoluteUrl, htmlLang, pageSeo, siteUrl } from "@/lib/seo";

/*
 * schema.org structured data (JSON-LD), built from the same data the pages render.
 * Validate with https://validator.schema.org/ or Google's Rich Results Test.
 */

type JsonLdObject = Record<string, unknown>;

const { brand, contactPage } = companyData;
const { contactInfo } = contactPage;

const ORGANIZATION_ID = `${siteUrl}/#organization`;
const WEBSITE_ID = `${siteUrl}/#website`;

/** Profile pages only: messaging links (WhatsApp) are not profiles of the brand. */
const profileUrls = brand.socialLinks
  .filter(
    (social) => social.href.startsWith("http") && social.platform.toLowerCase() !== "whatsapp",
  )
  .map((social) => social.href);

export function organizationJsonLd(): JsonLdObject {
  const contactPoint =
    contactInfo.email || contactInfo.phone
      ? [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(contactInfo.email ? { email: contactInfo.email } : {}),
            ...(contactInfo.phone ? { telephone: contactInfo.phone } : {}),
          },
        ]
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: brand.name,
    url: siteUrl,
    description: brand.description,
    slogan: brand.tagline,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl(brand.logo.src),
      width: brand.logo.width,
      height: brand.logo.height,
    },
    ...(profileUrls.length > 0 ? { sameAs: profileUrls } : {}),
    ...(contactPoint ? { contactPoint } : {}),
  };
}

export function websiteJsonLd(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: brand.name,
    url: siteUrl,
    description: brand.description,
    inLanguage: htmlLang,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** Home > Page trail for every page except home. */
export function breadcrumbJsonLd(pageKey: Exclude<PageKey, "home">): JsonLdObject {
  const page = pageSeo[pageKey];
  const navItems = companyData.navigation.items;
  const label = (path: string) =>
    navItems.find((item) => item.href === path)?.label ?? brand.name;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: label(pageSeo.home.path),
        item: absoluteUrl(pageSeo.home.path),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: label(page.path),
        item: absoluteUrl(page.path),
      },
    ],
  };
}

/** The range shown on the collection page, as an ItemList of Products. */
export function productListJsonLd(): JsonLdObject {
  const collectionUrl = absoluteUrl(pageSeo.collection.path);
  const products = [...productsData].sort((a, b) => a.displayOrder - b.displayOrder);

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: companyData.productsPage.collection.heading,
    url: collectionUrl,
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => {
      const properties = [
        product.alcoholPercentage && { name: "Alcohol by volume", value: product.alcoholPercentage },
        product.volume && { name: "Volume", value: product.volume },
        product.origin && { name: "Origin", value: product.origin },
      ].filter(Boolean);

      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Product",
          "@id": `${collectionUrl}#${product.slug}`,
          name: product.name,
          description: product.fullDescription,
          image: absoluteUrl(product.primaryImage),
          category: product.category,
          url: collectionUrl,
          brand: { "@type": "Brand", name: brand.name },
          ...(properties.length > 0
            ? {
                additionalProperty: properties.map((property) => ({
                  "@type": "PropertyValue",
                  ...property,
                })),
              }
            : {}),
        },
      };
    }),
  };
}
