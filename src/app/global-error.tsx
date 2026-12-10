"use client";

import { useEffect } from "react";
import { companyData } from "@/data/companyData";

// Replaces the root layout when it fails, so it cannot rely on globals.css or the site fonts.
// Colours mirror the theme tokens in globals.css (--bg-main, --text-main, --accent-gold, --accent-crimson).
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const { errorPage, brand, seo } = companyData;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang={seo.locale.replace("_", "-")}>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#09090b",
          color: "#f2f2f4",
          fontFamily: "system-ui, sans-serif",
          padding: "24px",
        }}
      >
        <title>{`${errorPage.label} | ${brand.name}`}</title>
        <main style={{ maxWidth: 520 }}>
          <p style={{ color: "#f0c24b", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            {errorPage.label}
          </p>
          <h1 style={{ fontSize: 36, lineHeight: 1.1, margin: "12px 0 16px" }}>
            {errorPage.siteHeading}
          </h1>
          <p style={{ color: "#a1a1aa", lineHeight: 1.6, margin: "0 0 28px" }}>
            {errorPage.siteDescription}
          </p>
          <button
            type="button"
            onClick={() => retry()}
            style={{
              minHeight: 44,
              padding: "12px 24px",
              background: "#c8102e",
              border: "1px solid #c8102e",
              color: "#fff",
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              cursor: "pointer",
            }}
          >
            {errorPage.retryLabel}
          </button>
        </main>
      </body>
    </html>
  );
}
