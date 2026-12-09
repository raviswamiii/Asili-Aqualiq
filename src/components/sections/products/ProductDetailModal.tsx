"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { WhiskyProduct } from "@/types/product";
import { companyData } from "@/data/companyData";
import { Button } from "@/components/shared/Button";

interface ProductDetailModalProps {
  product: WhiskyProduct | null;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const { modalLabels } = companyData.productsPage.collection;
  const [selection, setSelection] = useState<{ productId: string; index: number }>({
    productId: "",
    index: 0,
  });

  const activeImageIndex =
    product && selection.productId === product.id ? selection.index : 0;

  useEffect(() => {
    if (!product) return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.dataset.modalOpen = "true";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      delete document.documentElement.dataset.modalOpen;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  const gallery =
    product && product.gallery.length > 0
      ? product.gallery
      : product
        ? [{ src: product.primaryImage, alt: product.primaryImageAlt }]
        : [];

  const activePhoto = gallery[activeImageIndex] ?? gallery[0];
  const [modalMaxWidth, galleryFrameWidth] =
    gallery.length <= 1
      ? [
          "max-w-[min(30rem,calc((88svh-4rem)*0.75+2.75rem))] md:max-w-6xl",
          "w-full md:w-[min(100%,calc((88svh-4rem)*0.75))]",
        ]
      : gallery.length <= 3
        ? [
            "max-w-[min(30rem,calc((88svh-4.5rem)*0.5625+2.75rem))] md:max-w-6xl",
            "w-full md:w-[min(100%,calc((88svh-4.5rem)*0.5625))]",
          ]
        : [
            "max-w-[min(30rem,calc((88svh-5.5rem)*0.45+2.75rem))] md:max-w-6xl",
            "w-full md:w-[min(100%,calc((88svh-5.5rem)*0.45))]",
          ];

  const optionalSpecs = product
    ? [
        { label: modalLabels.age, value: product.ageStatement },
        { label: modalLabels.abv, value: product.alcoholPercentage },
        { label: modalLabels.volume, value: product.volume },
        { label: modalLabels.origin, value: product.origin },
        { label: modalLabels.ingredients, value: product.ingredients },
        { label: modalLabels.process, value: product.productionProcess },
        { label: modalLabels.availability, value: product.availability },
      ].filter((spec): spec is { label: string; value: string } => Boolean(spec.value))
    : [];

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-dossier-title"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-paper/92 backdrop-blur-md p-3 sm:p-5 lg:p-6 overflow-hidden"
        >
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.99 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className={`relative my-auto w-full ${modalMaxWidth} max-h-[90svh] overflow-y-auto md:overflow-hidden overscroll-contain border border-line/35 bg-panel text-ink shadow-2xl`}
          >
            {/* Close Button */}
            <div className="sticky top-0 z-20 flex h-0 justify-end overflow-visible pointer-events-none">
              <button
                type="button"
                onClick={onClose}
                aria-label={modalLabels.close}
                className="pointer-events-auto mr-3 mt-3 sm:mr-4 sm:mt-4 inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center border border-line/35 bg-paper/90 text-ink transition-colors hover:border-gold hover:text-gold cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Gallery Column */}
              <div className="md:col-span-5 bg-paper p-4 sm:p-5 lg:p-6 flex flex-col justify-start border-b md:border-b-0 md:border-r border-line/20">
                <div className={`mx-auto ${galleryFrameWidth}`}>
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-line/20 bg-paper">
                    {activePhoto ? (
                      <div className="absolute inset-x-8 inset-y-8 sm:inset-x-12 sm:inset-y-10">
                        <Image
                          src={activePhoto.src}
                          alt={activePhoto.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-contain object-center"
                        />
                      </div>
                    ) : null}
                  </div>

                  {gallery.length > 1 ? (
                    <div className="mt-3">
                      <div className="grid grid-cols-3 gap-2.5">
                        {gallery.map((item, idx) => (
                          <button
                            key={item.src}
                            type="button"
                            onClick={() =>
                              setSelection({ productId: product.id, index: idx })
                            }
                            aria-label={item.alt}
                            className={`relative aspect-[3/4] overflow-hidden border bg-paper transition-all cursor-pointer ${
                              idx === activeImageIndex
                                ? "border-accent opacity-100"
                                : "border-line/20 opacity-55 hover:opacity-85"
                            }`}
                          >
                            <Image
                              src={item.src}
                              alt={item.alt}
                              fill
                              sizes="120px"
                              className="object-contain object-center p-2"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* Right Sensory & Dossier Column */}
              <div className="md:col-span-7 md:relative">
                <div
                  data-lenis-prevent
                  className="md:absolute md:inset-0 md:overflow-y-auto md:overscroll-contain flex flex-col"
                >
                  <div className="my-auto p-6 sm:p-8 space-y-4 sm:space-y-5">
                    <div className="pr-12 sm:pr-14">
                      <span className="text-eyebrow text-accent">
                        {product.category}
                      </span>
                      <h2
                        id="product-dossier-title"
                        className="mt-1.5 font-editorial text-3xl sm:text-4xl text-ink leading-tight"
                      >
                        {product.name}
                      </h2>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted">
                        {product.fullDescription}
                      </p>
                    </div>

                    {/* Tasting Notes Tags */}
                    {product.tastingNotes.length > 0 ? (
                      <div>
                        <p className="text-eyebrow text-accent mb-2">
                          {modalLabels.tastingNotes}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {product.tastingNotes.map((note) => (
                            <span
                              key={note}
                              className="border border-line/25 bg-well px-2.5 py-1 text-[11px] tracking-[0.12em] uppercase text-gold"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* Aroma / Palate / Finish */}
                    <div className="divide-y divide-line/15 border-y border-line/15">
                      <div className="py-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 text-xs tracking-[0.2em] uppercase text-accent">
                          {modalLabels.aroma}
                        </span>
                        <span className="sm:col-span-9 text-sm text-ink/90">
                          {product.aroma}
                        </span>
                      </div>
                      <div className="py-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 text-xs tracking-[0.2em] uppercase text-accent">
                          {modalLabels.flavour}
                        </span>
                        <span className="sm:col-span-9 text-sm text-ink/90">
                          {product.flavour}
                        </span>
                      </div>
                      <div className="py-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 text-xs tracking-[0.2em] uppercase text-accent">
                          {modalLabels.finish}
                        </span>
                        <span className="sm:col-span-9 text-sm text-ink/90">
                          {product.finish}
                        </span>
                      </div>
                    </div>

                    {/* Optional Expression Specifications */}
                    {optionalSpecs.length > 0 ? (
                      <div>
                        <p className="text-eyebrow text-accent mb-2">
                          {modalLabels.details}
                        </p>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2.5 text-sm">
                          {optionalSpecs.map((spec) => (
                            <div
                              key={spec.label}
                              className="border-b border-line/10 pb-2"
                            >
                              <dt className="text-[11px] tracking-[0.16em] uppercase text-muted">
                                {spec.label}
                              </dt>
                              <dd className="mt-0.5 text-ink">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ) : null}

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Button
                        href={modalLabels.inquireHref}
                        variant="primary"
                        showArrow
                      >
                        {modalLabels.inquireCta}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
