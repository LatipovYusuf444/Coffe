/**
 * Hero banner slides. Text lives in locales (hero.slides[i]) — keep the same
 * order and count. Each slide shows a real product photo and opens that product.
 */
export const heroSlides: { image: string; productId: string; variantId?: string }[] = [
  { image: "clear-36x75", productId: "clear-packing", variantId: "36x75" },
  { image: "logo-36x20", productId: "logo-printed", variantId: "36x20" },
  { image: "insul-line-a", productId: "insulation-tape" },
  { image: "office-amber-green-a", productId: "office-tape", variantId: "amber-green" },
  { image: "jumbo-single", productId: "industrial-rolls", variantId: "wide" },
];
