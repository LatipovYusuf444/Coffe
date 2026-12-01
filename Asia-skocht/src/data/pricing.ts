/**
 * TARIFLAR (narx rejalari).
 *
 * `price` — shu tarifdagi narx yozuvi. Haqiqiy narxlar tasdiqlanmaguncha `null`
 * qoldiriladi va saytda “So‘rov bo‘yicha” deb ko‘rsatiladi.
 * Masalan: price: { uz: "1 rulon — 9 000 so‘mdan", ru: "от 9 000 сум за рулон", en: "from 9,000 UZS per roll" }
 *
 * Tarif nomi, kimlar uchunligi va imkoniyatlar matni src/locales/*.ts → pricing.tiers da.
 */
import type { Localized } from "@/lib/i18n";

export interface PricingTier {
  id: "start" | "business" | "corporate";
  featured?: boolean;
  price: Localized | null;
  /** Mahsulot, so‘rov formasida oldindan tanlanadi. */
  productHint?: string;
}

export const pricingTiers: PricingTier[] = [
  { id: "start", price: null, productHint: "transparent-packing" },
  { id: "business", price: null, featured: true, productHint: "brown-packing" },
  { id: "corporate", price: null, productHint: "custom-printed" },
];
