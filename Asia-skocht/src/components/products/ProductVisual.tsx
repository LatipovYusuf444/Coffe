"use client";

import Image from "next/image";
import { useState } from "react";
import clsx from "clsx";
import type { TapeVariant } from "@/lib/tape";
import {
  TapeIllustration,
  type IllustrationView,
} from "@/components/three/TapeIllustration";

/**
 * Shows the product photo with a loading skeleton and a soft fade-in. If the
 * file is missing or fails, it falls back to the vector illustration — never a
 * broken image.
 */
export function ProductVisual({
  src,
  variant,
  view = "angle",
  alt,
  className,
  cover = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
}: {
  src?: string;
  variant: TapeVariant;
  view?: IllustrationView;
  alt: string;
  className?: string;
  cover?: boolean;
  sizes?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={clsx(
          "grid h-full w-full place-items-center p-[12%]",
          className,
        )}
      >
        <TapeIllustration
          variant={variant}
          view={view}
          title={alt}
          className="h-full w-full"
        />
      </div>
    );
  }
  return (
    <div className={clsx("relative h-full w-full", className)}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={clsx(
          "transition-[opacity,filter] duration-700",
          cover ? "object-cover" : "object-contain",
          loaded ? "opacity-100 blur-0" : "opacity-0 blur-sm",
        )}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
