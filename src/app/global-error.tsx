"use client";

import { useEffect } from "react";

// Replaces the root layout when it fails, so it cannot rely on globals.css or the site fonts.
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en-GB">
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
        <title>Something went wrong | Asili Aqualiq</title>
        <main style={{ maxWidth: 520 }}>
          <p style={{ color: "#f0c24b", fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase" }}>
            Something went wrong
          </p>
          <h1 style={{ fontSize: 36, lineHeight: 1.1, margin: "12px 0 16px" }}>
            The site didn&rsquo;t load
          </h1>
          <p style={{ color: "#a1a1aa", lineHeight: 1.6, margin: "0 0 28px" }}>
            A temporary fault stopped the page from loading. Try again in a moment.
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
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
