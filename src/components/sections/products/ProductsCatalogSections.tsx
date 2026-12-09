"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { companyData } from "@/data/companyData";
import { productsData } from "@/data/productsData";
import type { WhiskyProduct } from "@/types/product";
import { Container } from "@/components/shared/Container";
import { ProductCard } from "@/components/shared/ProductCard";
import { ProductDetailModal } from "@/components/sections/products/ProductDetailModal";

function ExpressionQueryModal({
  sortedProducts,
  hasManualSelection,
}: {
  sortedProducts: WhiskyProduct[];
  hasManualSelection: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const querySlug = searchParams.get("expression") ?? "";

  const matchedProduct = useMemo(() => {
    if (hasManualSelection || !querySlug) return null;
    return sortedProducts.find((item) => item.slug === querySlug) ?? null;
  }, [hasManualSelection, querySlug, sortedProducts]);

  return (
    <ProductDetailModal
      product={matchedProduct}
      onClose={() => {
        if (querySlug) {
          router.replace("/collection", { scroll: false });
        }
      }}
    />
  );
}

export function ProductsCatalogSections() {
  const { categories: categoryConfig, collection } = companyData.productsPage;

  const sortedProducts = useMemo(
    () => [...productsData].sort((a, b) => a.displayOrder - b.displayOrder),
    []
  );

  // Dynamically derive unique category filters from productsData.ts
  const categoryOptions = useMemo(() => {
    const unique = Array.from(
      new Set(sortedProducts.map((product) => product.category))
    );
    return [categoryConfig.allLabel, ...unique];
  }, [sortedProducts, categoryConfig.allLabel]);

  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryConfig.allLabel
  );
  const [selectedProduct, setSelectedProduct] = useState<WhiskyProduct | null>(
    null
  );

  const filteredProducts = useMemo(() => {
    if (selectedCategory === categoryConfig.allLabel) {
      return sortedProducts;
    }
    return sortedProducts.filter(
      (product) => product.category === selectedCategory
    );
  }, [sortedProducts, selectedCategory, categoryConfig.allLabel]);

  return (
    <>
      {/* Unified Curated Collection & Expression Filter */}
      <section
        aria-label={collection.heading}
        className="border-t border-[#B18A52]/15 bg-[#11100E] py-12 sm:py-16 lg:pt-24 lg:pb-24"
      >
        <Container size="wide">
          <div className="flex flex-col gap-5 sm:gap-6 border-b border-[#B18A52]/15 pb-5 sm:pb-7 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-xl">
              <p className="text-eyebrow text-[#B18A52] mb-2 inline-flex items-center gap-3">
                <span className="h-px w-6 bg-[#B18A52]/70" aria-hidden="true" />
                <span>{collection.eyebrow}</span>
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.08] text-[#F2EBDD]">
                {collection.heading}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#A69B89]">
                {collection.description}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={categoryConfig.heading}
              className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2 shrink-0"
            >
              {categoryOptions.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`relative min-h-[40px] sm:min-h-[42px] px-2 sm:px-4 py-2 text-[9.5px] sm:text-[11px] tracking-[0.1em] sm:tracking-[0.18em] uppercase border text-center flex items-center justify-center whitespace-nowrap transition-colors duration-300 cursor-pointer ${
                      isActive
                        ? "border-[#B18A52] bg-[#B18A52]/20 text-[#F2EBDD]"
                        : "border-[#B18A52]/20 bg-[#1B1814]/60 text-[#A69B89] hover:border-[#B18A52]/50 hover:text-[#D8C29B]"
                    }`}
                  >
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  exploreLabel={collection.exploreLabel}
                  onExplore={(item) => setSelectedProduct(item)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-[#B18A52]/20 bg-[#1B1814] p-10 text-center">
              <p className="text-sm text-[#A69B89]">
                {categoryConfig.emptyMessage}
              </p>
            </div>
          )}
        </Container>
      </section>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

      <Suspense fallback={null}>
        <ExpressionQueryModal
          sortedProducts={sortedProducts}
          hasManualSelection={Boolean(selectedProduct)}
        />
      </Suspense>
    </>
  );
}
