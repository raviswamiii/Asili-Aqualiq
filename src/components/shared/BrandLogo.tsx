import Image from "next/image";
import { companyData } from "@/data/companyData";

interface BrandLogoProps {
  compact?: boolean;
  showSubmark?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  showSubmark = false,
  className = "",
}: BrandLogoProps) {
  const { logo } = companyData.brand;
  // Intrinsic size = largest rendered height (h-11 / h-16 / h-14), so the
  // optimizer serves a ~50px crest instead of the 357px source.
  const displayHeight = compact ? 44 : showSubmark ? 64 : 56;
  const displayWidth = Math.round((logo.width * displayHeight) / logo.height);

  return (
    <span
      className={`inline-flex items-center ${
        compact ? "gap-2.5 sm:gap-3" : "gap-3.5"
      } ${className}`}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={displayWidth}
        height={displayHeight}
        loading={compact ? "eager" : "lazy"}
        className={`shrink-0 w-auto object-contain ${
          compact
            ? "h-8 sm:h-9 md:h-10 lg:h-11"
            : showSubmark
              ? "h-14 sm:h-16"
              : "h-12 sm:h-14"
        }`}
      />

      <span className="flex flex-col leading-none text-left">
        <span
          className={`font-editorial tracking-[0.22em] text-ink uppercase whitespace-nowrap ${
            compact ? "text-base sm:text-lg lg:text-xl" : "text-lg sm:text-xl"
          }`}
        >
          {logo.wordmark}
        </span>
        {showSubmark ? (
          <span className="mt-1.5 text-[9px] tracking-[0.28em] text-muted uppercase whitespace-nowrap">
            {logo.submark}
          </span>
        ) : null}
      </span>
    </span>
  );
}
