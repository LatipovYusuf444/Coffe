/**
 * “Frequently requested” quick picks under the catalog search.
 * Edit freely: each entry opens a product (and optionally a specific size).
 * The ids must exist in src/data/products.ts — a unit test checks this.
 */
import type { Localized } from "@/lib/i18n";

/** `label` is the short chip text; sizes default to “36 × 75”. */
export const popularPicks: {
  productId: string;
  variantId?: string;
  label?: Localized;
}[] = [
  { productId: "clear-packing", variantId: "36x75" },
  { productId: "clear-packing", variantId: "45x100" },
  { productId: "clear-packing", variantId: "60x100" },
  { productId: "clear-packing", variantId: "60x200" },
  {
    productId: "insulation-tape",
    label: { uz: "Izolenta", ru: "Изолента", en: "Insulation tape" },
  },
  {
    productId: "office-tape",
    label: { uz: "Ofis lentasi", ru: "Канцелярский скотч", en: "Office tape" },
  },
];
