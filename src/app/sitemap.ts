import type { MetadataRoute } from "next";
import { absoluteUrl, pageSeo } from "@/lib/seo";

/** One entry per page in pageSeo (derived from companyData.routes), with its hero image. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return Object.values(pageSeo).map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.path === pageSeo.home.path ? "weekly" : "monthly",
    priority: page.path === pageSeo.home.path ? 1 : 0.8,
    images: [absoluteUrl(page.image)],
  }));
}
