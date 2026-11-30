import type { Locale } from "@/lib/i18n";
import type { Product, ProductCategory } from "@/data/products";

export type CategoryFilter = ProductCategory | "all";

const normalize = (s: string) =>
  s
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’ʻʼ'`]/g, "")
    .trim();

/** Pure filter used by the products section (unit tested). */
export function filterProducts(
  list: Product[],
  {
    query,
    category,
    locale,
    categoryLabels,
  }: { query: string; category: CategoryFilter; locale: Locale; categoryLabels: Record<ProductCategory, string> },
): Product[] {
  const q = normalize(query);
  return list.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (!q) return true;
    const haystack = normalize(
      [p.name[locale], p.summary[locale], p.description[locale], categoryLabels[p.category], ...p.usage[locale]].join(" "),
    );
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

/** Up to `limit` products from the same category first, then others. */
export function relatedProducts(list: Product[], product: Product, limit = 3): Product[] {
  const others = list.filter((p) => p.id !== product.id);
  const same = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, limit);
}
