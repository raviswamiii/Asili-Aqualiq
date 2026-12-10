"use client";

import Image from "next/image";
import { lockScroll } from "@/lib/scroll";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { X } from "lucide-react";
import type { WhiskyProduct } from "@/types/product";
import { usePresence } from "@/hooks/usePresence";
import { companyData } from "@/data/companyData";
import { Button } from "@/components/shared/Button";

/** Longest exit animation (panel, 0.35s); the dossier unmounts after it. */
const EXIT_MS = 350;

/** Panel rises 18px and settles from 99% scale; leaves 12px down. */
const PANEL_MOTION = {
  "--from-y": "18px",
  "--to-y": "12px",
  "--from-scale": "0.99",
  "--rise-duration": "0.35s",
} as CSSProperties;

interface ProductDetailModalProps {
  product: WhiskyProduct | null;
  onClose: () => void;
}

export function ProductDetailModal({
  product,
  onClose,
}: ProductDetailModalProps) {
  const { modalLabels } = companyData.productsPage.collection;
  const { inquiryCta } = companyData.productsPage;
  const [selection, setSelection] = useState<{ productId: string; index: number }>({
    productId: "",
    index: 0,
  });

  // Keeps the closing product rendered while the exit animation plays.
  const { item: shownProduct, closing } = usePresence(product, EXIT_MS);

  const activeImageIndex =
    shownProduct && selection.productId === shownProduct.id ? selection.index : 0;

  useEffect(() => {
    if (!product) return;

    const unlockScroll = lockScroll();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      unlockScroll();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  const gallery =
    shownProduct && shownProduct.gallery.length > 0
      ? shownProduct.gallery
      : shownProduct
        ? [{ src: shownProduct.primaryImage, alt: shownProduct.primaryImageAlt }]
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


  return (
    shownProduct ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-dossier-title"
          data-lenis-prevent
          onClick={onClose}
          style={{ "--fade-duration": "0.25s" } as CSSProperties}
          className={`fixed inset-0 z-50 flex items-center justify-center bg-paper/92 backdrop-blur-md p-3 sm:p-5 lg:p-6 overflow-hidden ${
            closing ? "overlay-exit pointer-events-none" : "overlay-enter"
          }`}
        >
          <div
            data-lenis-prevent
            onClick={(event) => event.stopPropagation()}
            style={PANEL_MOTION}
            className={`${closing ? "rise-exit" : "rise-enter"} relative my-auto w-full ${modalMaxWidth} max-h-[90svh] overflow-y-auto overscroll-contain border border-line/35 bg-panel text-ink shadow-2xl`}
          >
            {/* Close Button */}
            <div className="sticky top-0 z-20 flex h-0 justify-end overflow-visible pointer-events-none">
              <button
                type="button"
                onClick={onClose}
                aria-label={modalLabels.close}
                className="pointer-events-auto mr-3 mt-3 sm:mr-4 sm:mt-4 inline-flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center border border-line/25 bg-paper/90 text-gold transition-colors duration-300 hover:border-accent hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Gallery Column */}
              <div className="md:col-span-5 bg-paper p-4 sm:p-5 lg:p-6 flex flex-col justify-center border-b md:border-b-0 md:border-r border-line/20">
                <div className={`mx-auto ${galleryFrameWidth}`}>
                  <div className="relative h-[30svh] w-full overflow-hidden border border-line/20 bg-paper md:h-auto md:aspect-[3/4]">
                    {activePhoto ? (
                      <div className="absolute inset-x-8 inset-y-4 sm:inset-x-12 md:inset-y-10">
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
                              setSelection({ productId: shownProduct.id, index: idx })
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
              <div className="md:col-span-7">
                <div
                  data-lenis-prevent
                  className="h-full flex flex-col"
                >
                  <div className="my-auto p-5 sm:p-8 space-y-4 sm:space-y-5">
                    <div className="md:pr-14">
                      <span className="text-label text-accent">
                        {shownProduct.category}
                      </span>
                      <h2
                        id="product-dossier-title"
                        className="mt-1.5 font-editorial text-3xl sm:text-4xl text-ink leading-tight"
                      >
                        {shownProduct.name}
                      </h2>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-muted">
                        {shownProduct.fullDescription}
                      </p>
                    </div>

                    {/* Aroma / Palate / Finish */}
                    <div className="divide-y divide-line/15 border-y border-line/15">
                      <div className="py-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 text-label text-accent">
                          {modalLabels.aroma}
                        </span>
                        <span className="sm:col-span-9 text-sm text-ink/90">
                          {shownProduct.aroma}
                        </span>
                      </div>
                      <div className="py-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 text-label text-accent">
                          {modalLabels.flavour}
                        </span>
                        <span className="sm:col-span-9 text-sm text-ink/90">
                          {shownProduct.flavour}
                        </span>
                      </div>
                      <div className="py-2 grid grid-cols-1 sm:grid-cols-12 gap-2">
                        <span className="sm:col-span-3 text-label text-accent">
                          {modalLabels.finish}
                        </span>
                        <span className="sm:col-span-9 text-sm text-ink/90">
                          {shownProduct.finish}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <Button
                        href={inquiryCta.href}
                        // Close first: Next keeps the collection page alive in the background,
                        // so an open dossier would pop back up on Back.
                        onClick={onClose}
                        variant="primary"
                      >
                        {inquiryCta.label}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null
  );
}
