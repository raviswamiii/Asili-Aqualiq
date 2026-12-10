interface SectionHeadingProps {
  heading: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "section" | "product";
  className?: string;
}

export function SectionHeading({
  heading,
  description,
  align = "left",
  as = "h2",
  size = "section",
  className = "",
}: SectionHeadingProps) {
  const HeadingTag = as;
  const alignClasses =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  const sizeClass =
    size === "hero"
      ? "text-hero"
      : size === "product"
        ? "text-product"
        : "text-section";

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      <HeadingTag className={`${sizeClass} text-ink text-balance`}>
        {heading}
      </HeadingTag>

      {description ? (
        <p className="mt-5 max-w-2xl text-sm sm:text-base leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
