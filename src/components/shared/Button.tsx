import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

/**
 * The site has exactly two button designs:
 * - primary: crimson fill, white text, arrow that slides on hover
 * - secondary: outline, gold text, no arrow
 * Both share one size, type treatment and 300ms colour transition.
 */
export type ButtonVariant = "primary" | "secondary";

const BASE =
  "group/button inline-flex min-h-[44px] items-center justify-center gap-3 border px-5 sm:px-6 py-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] transition-colors duration-300 focus-visible:outline focus-visible:outline-1 focus-visible:outline-gold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

const VARIANT: Record<ButtonVariant, string> = {
  primary: "border-crimson bg-crimson text-white hover:border-accent hover:bg-accent",
  secondary: "border-line/25 bg-transparent text-gold hover:border-accent hover:text-ink",
};

/** Hover styles for a secondary button that sits inside a larger clickable card (driven by the card's `group`). */
export const secondaryInCardClassName = `${BASE.replace("group/button ", "")} border-line/25 bg-transparent text-gold group-hover:border-accent group-hover:text-ink`;

export function buttonClassName(variant: ButtonVariant = "primary", className = "") {
  return `${BASE} ${VARIANT[variant]} ${className}`.trim();
}

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const classes = buttonClassName(variant, className);

  const content = (
    <>
      <span>{children}</span>
      {variant === "primary" ? (
        <ArrowRight
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover/button:translate-x-1"
          aria-hidden="true"
        />
      ) : null}
    </>
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {content}
    </button>
  );
}
