/**
 * Single source of truth for the house brand identity.
 * Update `BRAND_NAME` here to change the brand name, crest monogram,
 * site metadata, product naming, and generated favicon site-wide.
 */
const BRAND_NAME = "Asili Aqualiq";

const derivedMark = BRAND_NAME.trim()
  .split(/\s+/)
  .map((word) => word[0]?.toUpperCase() ?? "")
  .join("")
  .slice(0, 2);

const derivedSlug = BRAND_NAME.trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-|-$/g, "");

const derivedDomainSlug = derivedSlug.replace(/-/g, "");

export const brandConfig = {
  name: BRAND_NAME,
  wordmark: BRAND_NAME.toUpperCase(),
  mark: derivedMark || "AA",
  slug: derivedSlug || "asili-aqualiq",
  domainSlug: derivedDomainSlug || "asiliaqualiq",
  faviconPath: "/favicon/favicon-logo.png",
} as const;
