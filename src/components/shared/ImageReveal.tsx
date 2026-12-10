"use client";

import Image from "next/image";
import { useRef } from "react";
import { EASE, revealOnScroll } from "@/animations/motion";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { LazyMount } from "@/components/shared/LazyMount";

interface ImageRevealProps {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspectClass?: string;
  objectPosition?: string;
  objectFit?: "cover" | "contain";
  className?: string;
  imageClassName?: string;
}

export function ImageReveal({
  src,
  alt,
  sizes,
  priority = false,
  aspectClass = "aspect-[4/3]",
  objectPosition = "object-center",
  objectFit = "cover",
  className = "",
  imageClassName = "",
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const container = containerRef.current;
    const imageWrap = imageWrapRef.current;
    if (!container || !imageWrap || priority) return;

    // Gentle scale settle once the frame's top passes 92% of the viewport; never clipped or hidden.
    return revealOnScroll(imageWrap, { scale: 1.04 }, {
      trigger: container,
      start: 0.92,
      duration: 1.15,
      ease: EASE.power2Out,
    });
  }, [priority]);

  const fitClass = objectFit === "contain" ? "object-contain" : "object-cover";
  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      className={`${fitClass} ${objectPosition} ${imageClassName}`}
    />
  );

  return (
    <figure className={`relative ${className}`}>
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-paper border border-line/20 ${aspectClass}`}
      >
        <div
          ref={imageWrapRef}
          className="relative h-full w-full"
        >
          {priority ? image : <LazyMount>{image}</LazyMount>}
        </div>
      </div>
    </figure>
  );
}
