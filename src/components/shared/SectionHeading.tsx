interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  size?: "hero" | "section" | "product";
  className?: string;
}

export function SectionHeading({
  eyebrow,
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
      {eyebrow ? (
        <span className="text-eyebrow text-accent mb-4 inline-flex items-center gap-3">
          <span className="h-px w-6 bg-accent/60" aria-hidden="true" />
          <span>{eyebrow}</span>
        </span>
      ) : null}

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
