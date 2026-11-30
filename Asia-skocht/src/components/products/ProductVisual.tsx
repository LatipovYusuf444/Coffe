"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";
import type { TapeVariant } from "@/lib/tape";
import { TapeIllustration, type IllustrationView } from "@/components/three/TapeIllustration";

/**
 * Shows a real product photo when one is configured (with a loading skeleton),
 * otherwise the matching vector illustration. Never renders a broken image.
 */
export function ProductVisual({
  src,
  variant,
  view = "angle",
  alt,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: {
  src?: string;
  variant: TapeVariant;
  view?: IllustrationView;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <TapeIllustration variant={variant} view={view} title={alt} className={clsx("h-full w-full", className)} />;
  }
  return (
    <div className={clsx("relative h-full w-full", className)}>
      {!loaded && <div className="skeleton absolute inset-0 rounded-2xl" aria-hidden />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={clsx("object-contain transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
