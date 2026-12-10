"use client";

import { useEffect } from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/shared/Container";
import { buttonClassName } from "@/components/shared/Button";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  const { errorPage } = companyData;

  useEffect(() => {
    // Keep the failure visible in the browser console / monitoring tools.
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[80svh] items-center pt-28 pb-20">
      <Container size="narrow">
        <p className="text-label text-gold">{errorPage.label}</p>
        <h1 className="mt-4 font-editorial text-4xl sm:text-6xl text-ink">
          {errorPage.heading}
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
          {errorPage.description}
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => retry()}
            className={buttonClassName("primary")}
          >
            {errorPage.retryLabel}
          </button>
          <Link href={errorPage.homeCta.href} className={buttonClassName("secondary")}>
            {errorPage.homeCta.label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
