"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";

type HealthLibraryImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  fallback: ReactNode;
};

/**
 * Resilient image primitive for Health Library cards and detail galleries.
 * Keeps the reserved aspect-ratio box stable while loading and provides an
 * accessible, non-clinical fallback if the local asset cannot be loaded.
 */
export function HealthLibraryImage({
  src,
  alt,
  sizes,
  priority = false,
  className = "",
  fallback,
}: HealthLibraryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`Image unavailable: ${alt}`}
        className={`absolute inset-0 flex items-center justify-center bg-muted p-4 text-center text-xs text-muted-foreground ${className}`}
      >
        {fallback}
      </div>
    );
  }

  return (
    <>
      {!loaded && (
        <span
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-muted"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`object-cover ${className} ${loaded ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}
      />
    </>
  );
}
