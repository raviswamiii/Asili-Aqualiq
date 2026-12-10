import { getImageProps } from "next/image";

interface HeroImageProps {
  /** Wide 16:9 composition used on landscape screens. */
  src: string;
  /** Portrait 9:16 composition used on portrait screens, bottles framed in the upper half. */
  mobileSrc: string;
  alt: string;
  className?: string;
}

/**
 * Art-directed full-bleed hero image chosen by orientation: portrait screens get the
 * tall composition, landscape screens the wide one. Both are fitted, never cropped.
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
      <source media="(orientation: landscape)" srcSet={desktopSrcSet} />
      <source srcSet={mobileSrcSet} />
      <img {...rest} alt={alt} className={className} />
    </picture>
  );
}
