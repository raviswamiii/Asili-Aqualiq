"use client";

import { useCallback, useState } from "react";
import type { WhiskyProduct } from "@/types/product";
import { ProductCard } from "@/components/shared/ProductCard";
import { SectionTransition } from "@/components/shared/SectionTransition";
import { ProductDetailModal } from "@/components/sections/products/ProductDetailModal";

interface SignatureCollectionGridProps {
  products: WhiskyProduct[];
  exploreLabel: string;
}

/**
 * Home page product grid: each card opens the product dossier in place
 * instead of navigating away to the collection page.
 */
export function SignatureCollectionGrid({
  products,
  exploreLabel,
}: SignatureCollectionGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<WhiskyProduct | null>(null);
  const handleClose = useCallback(() => setSelectedProduct(null), []);

  return (
    <>
      {/* Staggered asymmetric editorial product gallery */}
      <div className="mt-8 sm:mt-10 lg:mt-16 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
        {products.map((product, index) => (
          <div
            key={product.id}
            className={index === 1 ? "lg:translate-y-10" : ""}
          >
            <SectionTransition delay={index * 0.08}>
              <ProductCard
                product={product}
                exploreLabel={exploreLabel}
                onExplore={setSelectedProduct}
                layoutVariant="editorial"
              />
            </SectionTransition>
          </div>
        ))}
      </div>

      <ProductDetailModal product={selectedProduct} onClose={handleClose} />
    </>
  );
}
