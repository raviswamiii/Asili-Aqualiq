import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { WhiskyProduct } from "@/types/product";

interface ProductCardProps {
  product: WhiskyProduct;
  exploreLabel: string;
  onExplore?: (product: WhiskyProduct) => void;
  href?: string;
  layoutVariant?: "editorial" | "archive";
}

export function ProductCard({
  product,
  exploreLabel,
  onExplore,
  href,
  layoutVariant = "archive",
}: ProductCardProps) {
  const metaItems = [
    product.ageStatement,
    product.caskType,
    product.volume,
  ].filter(Boolean);

  const cardContent = (
    <article className="group relative flex h-full w-full flex-col min-[550px]:flex-row md:flex-col border border-line/20 bg-panel/80 transition-colors duration-500 hover:border-line/65">
      {/* Consistent dark slate bottle stage */}
      <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden bg-paper border-b border-line/15 min-[550px]:w-[44%] min-[550px]:border-b-0 min-[550px]:border-r md:w-full md:border-r-0 md:border-b">
        {/* Inset stage: keeps the bottle clear of the frame and the category tag */}
        <div className="absolute inset-x-8 top-16 bottom-6 min-[550px]:inset-x-5 min-[550px]:top-6 md:inset-x-10 md:top-16">
          <Image
            src={product.primaryImage}
            alt={product.primaryImageAlt}
            fill
            sizes="(max-width: 549px) 100vw, (max-width: 767px) 44vw, (max-width: 1200px) 50vw, 25vw"
            className="object-contain object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-paper/55 via-transparent to-transparent opacity-60"
        />
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 min-[550px]:hidden md:flex">
          <span className="text-[10px] tracking-[0.22em] uppercase text-gold bg-paper/85 border border-line/25 px-3 py-1">
            {product.category}
          </span>
        </div>
      </div>

      {/* Editorial card body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="hidden min-[550px]:block md:hidden mb-2 text-[10px] tracking-[0.22em] uppercase text-gold">
            {product.category}
          </p>
          <h3 className="font-editorial text-2xl sm:text-[1.75rem] leading-tight text-ink group-hover:text-gold transition-colors duration-300">
            {product.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted">
            {product.shortDescription}
          </p>

          {metaItems.length > 0 ? (
            <dl className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-line/15 pt-4 text-xs text-muted">
              {metaItems
                .slice(0, layoutVariant === "editorial" ? 2 : 3)
                .map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span
                      className="h-1 w-1 rounded-full bg-accent/70"
                      aria-hidden="true"
                    />
                    <dd>{item}</dd>
                  </div>
                ))}
            </dl>
          ) : null}
        </div>

        <div className="mt-6 pt-2">
          <span className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-gold group-hover:text-ink transition-colors min-h-[44px]">
            <span>{exploreLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-accent transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </article>
  );

  if (onExplore) {
    return (
      <button
        type="button"
        onClick={() => onExplore(product)}
        className="block w-full h-full text-left cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
      >
        {cardContent}
      </button>
    );
  }

  if (href) {
    return (
      <Link
        href={href}
        className="block w-full h-full focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold"
      >
        {cardContent}
      </Link>
    );
  }

  return cardContent;
}
