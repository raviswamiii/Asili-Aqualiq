import Link from "next/link";
import type { CSSProperties } from "react";
import { Globe } from "lucide-react";
import type { SocialLink } from "@/types/company";

interface SocialIconProps {
  platform: string;
  className?: string;
}

// Instagram glyph painted with the brand gradient through a CSS mask, so repeated icons need no shared SVG ids
const INSTAGRAM_GLYPH_MASK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.2'%3E%3Crect x='2.6' y='2.6' width='18.8' height='18.8' rx='5.4'/%3E%3Ccircle cx='12' cy='12' r='4.3'/%3E%3Ccircle cx='17.5' cy='6.5' r='1.25' fill='black' stroke='none'/%3E%3C/svg%3E\")";

const INSTAGRAM_STYLE: CSSProperties = {
  background:
    "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285aeb 90%)",
  WebkitMaskImage: INSTAGRAM_GLYPH_MASK,
  maskImage: INSTAGRAM_GLYPH_MASK,
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskSize: "contain",
  maskSize: "contain",
};

// The "in" letters only, without the surrounding square
const LINKEDIN_LETTERS_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z";

const WHATSAPP_PATH =
  "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

/** Official logo glyph for each brand channel, in its brand colour, with no background tile. */
export function SocialIcon({
  platform,
  className = "h-7 w-7",
}: SocialIconProps) {
  switch (platform.toLowerCase()) {
    case "instagram":
      return (
        <span aria-hidden="true" style={INSTAGRAM_STYLE} className={`inline-block ${className}`} />
      );
    case "linkedin":
      return (
        // viewBox cropped to the letters so they match the other glyphs' visual size
        <svg viewBox="2 2 20 20" aria-hidden="true" className={className}>
          <path fill="#0a66c2" d={LINKEDIN_LETTERS_PATH} />
        </svg>
      );
    case "whatsapp":
      return (
        // The bubble fills its whole box; pad the viewBox so it matches the other glyphs' visual size
        <svg viewBox="-2.5 -2.5 29 29" aria-hidden="true" className={className}>
          <path fill="#25d366" d={WHATSAPP_PATH} />
        </svg>
      );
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

/** Accessible link wrapping a channel's logo tile; external profiles open in a new tab. */
export function SocialChannelLink({
  social,
  ariaLabel = social.label,
  title = social.label,
  className = "inline-flex p-1.5 transition-[transform,opacity] duration-300 hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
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
