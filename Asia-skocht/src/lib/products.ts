import type { Locale } from "@/lib/i18n";
import type { Product, ProductCategory } from "@/data/products";

export type CategoryFilter = ProductCategory | "all";

const normalize = (s: string) =>
  s
    .toLocaleLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’ʻʼ'`]/g, "")
    .replace(/[×x]/g, " ")
    .trim();

/** Pure filter used by the catalog (unit tested). Matches names, texts, sizes and colours. */
export function filterProducts(
  list: Product[],
  {
    query,
    category,
    locale,
    categoryLabels,
  }: {
    query: string;
    category: CategoryFilter;
    locale: Locale;
    categoryLabels: Record<ProductCategory, string>;
  },
): Product[] {
  const q = normalize(query);
  return list.filter((p) => {
    if (category !== "all" && p.category !== category) return false;
    if (!q) return true;
    const haystack = normalize(
      [
        p.name[locale],
        p.summary[locale],
        p.description[locale],
        categoryLabels[p.category],
        ...p.usage[locale],
        ...p.variants.flatMap((v) => [v.label[locale], v.code ?? ""]),
      ].join(" "),
    );
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

/** Up to `limit` products from the same category first, then others. */
export function relatedProducts(
  list: Product[],
  product: Product,
  limit = 3,
): Product[] {
  const others = list.filter((p) => p.id !== product.id);
  const same = others.filter((p) => p.category === product.category);
  const rest = others.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, limit);
}

/** Groups size variants by width: { 36: [...], 42: [...] } — used for the size matrix. */
export function sizeMatrix(product: Product) {
  const map = new Map<number, Product["variants"]>();
  for (const v of product.variants) {
    if (!v.widthMm) continue;
    map.set(v.widthMm, [...(map.get(v.widthMm) ?? []), v]);
  }
  return [...map.entries()].sort((a, b) => a[0] - b[0]);
}

export interface SearchSuggestion {
  key: string;
  productId: string;
  variantId?: string;
  kind: "product" | "size";
  title: string;
  meta: string;
  image: string;
}

/**
 * Live suggestions for the catalog search box. A query with digits (“45 100”)
 * lists matching sizes; words (“izolenta”) list matching products.
 */
export function searchSuggestions(
  list: Product[],
  {
    query,
    locale,
    categoryLabels,
    limit = 7,
  }: {
    query: string;
    locale: Locale;
    categoryLabels: Record<ProductCategory, string>;
    limit?: number;
  },
): SearchSuggestion[] {
  const q = normalize(query);
  if (!q) return [];
  const words = q.split(/\s+/);
  const numeric = /\d/.test(q);
  const out: SearchSuggestion[] = [];

  for (const p of list) {
    const name = p.name[locale];
    const variantHits = p.variants.filter((v) => {
      const hay = normalize(
        [name, categoryLabels[p.category], v.label[locale], v.code ?? ""].join(
          " ",
        ),
      );
      return words.every((w) => hay.includes(w));
    });
    const productHit =
      filterProducts([p], { query, category: "all", locale, categoryLabels })
        .length > 0;

    if (numeric && variantHits.length > 0 && p.variants.length > 1) {
      for (const v of variantHits) {
        out.push({
          key: `${p.id}:${v.id}`,
          productId: p.id,
          variantId: v.id,
          kind: "size",
          title: v.label[locale],
          meta: name,
          image: v.images[0] ?? "",
        });
      }
    } else if (productHit) {
      out.push({
        key: p.id,
        productId: p.id,
        variantId:
          variantHits.length === 1 && p.variants.length > 1
            ? variantHits[0]!.id
            : undefined,
        kind: "product",
        title: name,
        meta: categoryLabels[p.category],
        image: (variantHits[0] ?? p.variants[0])?.images[0] ?? "",
      });
    }
  }
  return out.slice(0, limit);
}

export interface CompareSummary {
  widths: number[];
  lengths: [number, number] | null;
  /** Non-size choices (colours, types), by label. */
  options: string[];
}

/** Facts used by the side-by-side comparison. */
export function compareSummary(p: Product, locale: Locale): CompareSummary {
  const widths = [
    ...new Set(p.variants.flatMap((v) => (v.widthMm ? [v.widthMm] : []))),
  ].sort((a, b) => a - b);
  const ls = p.variants.flatMap((v) => (v.lengthM ? [v.lengthM] : []));
  const lengths: [number, number] | null = ls.length
    ? [Math.min(...ls), Math.max(...ls)]
    : null;
  const options = p.variants
    .filter((v) => !v.widthMm)
    .map((v) => v.label[locale]);
  return { widths, lengths, options };
}
