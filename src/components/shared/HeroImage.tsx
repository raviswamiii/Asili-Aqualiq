import { getImageProps } from "next/image";

interface HeroImageProps {
  /** Wide 16:9 composition used from the md breakpoint up. */
  src: string;
  /** Portrait 9:16 composition used on phones, bottles framed in the upper half. */
  mobileSrc: string;
  alt: string;
  className?: string;
}

/**
 * Art-directed full-bleed hero image: phones get a portrait composition so the
 * bottles are never cropped, larger screens keep the wide campaign image.
 */
export function HeroImage({ src, mobileSrc, alt, className }: HeroImageProps) {
  const common = { alt, fill: true, sizes: "100vw", fetchPriority: "high" as const };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src });

  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, src: mobileSrc });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
      <source srcSet={mobileSrcSet} />
      <img {...rest} alt={alt} className={className} />
    </picture>
  );
}
