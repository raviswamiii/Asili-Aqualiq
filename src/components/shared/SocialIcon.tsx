import Link from "next/link";
import { BookOpen, Globe } from "lucide-react";
import type { SocialLink } from "@/types/company";

interface SocialIconProps {
  platform: string;
  className?: string;
}

/** Crisp editorial line icon matching each brand social or journal channel. */
export function SocialIcon({
  platform,
  className = "h-4 w-4",
}: SocialIconProps) {
  switch (platform.toLowerCase()) {
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={className}
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "journal":
      return <BookOpen className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}

interface SocialChannelLinkProps {
  social: SocialLink;
  ariaLabel?: string;
  title?: string;
  className?: string;
}

/** Shared accessible icon tile linking to external social profiles or internal journal routes. */
export function SocialChannelLink({
  social,
  ariaLabel = social.label,
  title = social.label,
  className = "inline-flex h-10 w-10 items-center justify-center border border-line/25 bg-paper/70 text-muted transition-colors duration-200 hover:border-accent hover:text-gold",
}: SocialChannelLinkProps) {
  if (social.href.startsWith("http")) {
    return (
      <a
        href={social.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        title={title}
        className={className}
      >
        <SocialIcon platform={social.platform} />
      </a>
    );
  }

  return (
    <Link
      href={social.href}
      aria-label={ariaLabel}
      title={title}
      className={className}
    >
      <SocialIcon platform={social.platform} />
    </Link>
  );
}
