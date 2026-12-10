import type { MetadataRoute } from "next";
import { companyData } from "@/data/companyData";

/** Web app manifest, derived from the brand data. */
export default function manifest(): MetadataRoute.Manifest {
  const { brand, theme, routes } = companyData;

  return {
    name: brand.name,
    short_name: brand.name,
    description: brand.description,
    start_url: routes.home,
    display: "standalone",
    background_color: theme.themeColor,
    theme_color: theme.themeColor,
    icons: [
      { src: brand.favicon, sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
