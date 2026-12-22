"use client";

import { useEffect, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { ASSETS_CONFIG, isValidImageUrl } from "@/config/assets.config";

interface SafeImageProps extends Omit<ImageProps, "src" | "onError"> {
  src?: string | null;
  fallbackSrc?: string;
}

/**
 * Wrapper around `next/image` guaranteeing broken or missing image URLs
 * always swap to a local asset inside `public/images/fallbacks/`.
 */
export function SafeImage({
  src,
  fallbackSrc = ASSETS_CONFIG.fallbacks.projectDefault,
  alt,
  ...props
}: SafeImageProps) {
  const initial = isValidImageUrl(src) ? src.trim() : fallbackSrc;
  const [currentSrc, setCurrentSrc] = useState(initial);

  useEffect(() => {
    setCurrentSrc(isValidImageUrl(src) ? src.trim() : fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <Image
      {...props}
      src={currentSrc}
      alt={alt}
      onError={() => {
        if (currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        }
      }}
    />
  );
}
