import { getImageProps } from "next/image";
import { preload } from "react-dom";

interface HeroImageProps {
  /** Wide composition used on wide landscape screens (16:10 and wider). */
  src: string;
  /** Tall arch composition used on everything narrower than 16:10. */
  mobileSrc: string;
  alt: string;
  className?: string;
}

/** Wide screens get the full stage; anything narrower than 16:10 gets the tight arch crop. */
const WIDE_MEDIA = "(min-aspect-ratio: 8/5)";
const NARROW_MEDIA = "(aspect-ratio < 8/5)";
const SIZES = "100vw";

/**
 * Art-directed full-bleed hero image. Both are fitted, never cropped.
 * It is the page's largest paint, so it loads eagerly and each composition is
 * preloaded from the document head for the screens that will actually use it.
 */
export function HeroImage({ src, mobileSrc, alt, className }: HeroImageProps) {
  const common = {
    alt,
    fill: true,
    sizes: SIZES,
    fetchPriority: "high" as const,
    loading: "eager" as const,
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src });

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, src: mobileSrc });

  if (desktopSrcSet) {
    preload(desktopSrcSet.split(" ")[0], {
      as: "image",
      imageSrcSet: desktopSrcSet,
      imageSizes: SIZES,
      media: WIDE_MEDIA,
      fetchPriority: "high",
    });
  }
  if (mobileSrcSet) {
    preload(mobileSrcSet.split(" ")[0], {
      as: "image",
      imageSrcSet: mobileSrcSet,
      imageSizes: SIZES,
      media: NARROW_MEDIA,
      fetchPriority: "high",
    });
  }

  return (
    <picture>
      <source media={WIDE_MEDIA} srcSet={desktopSrcSet} />
      <source srcSet={mobileSrcSet} />
      <img {...rest} alt={alt} className={className} />
    </picture>
  );
}
