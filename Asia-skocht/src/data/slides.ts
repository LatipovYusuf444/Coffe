import type { TapeVariant } from "@/lib/tape";

/**
 * Hero slides. Text lives in locales (hero.slides[i]); this file pairs each
 * slide with the 3D variant and an optional product anchor.
 * These are conceptual presentations, not verified SKUs.
 */
export const heroSlides: { variant: TapeVariant; productId: string }[] = [
  { variant: "transparent", productId: "transparent-packing" },
  { variant: "brown", productId: "brown-packing" },
  { variant: "printed", productId: "custom-printed" },
  { variant: "white", productId: "industrial-heavy" },
];
