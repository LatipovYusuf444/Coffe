/** Deep links to a product: /?p=clear-packing&v=45x100#products (or /ru/?p=…) */
export const PRODUCT_PARAM = "p";
export const VARIANT_PARAM = "v";

export function productLink(
  base: string,
  id: string,
  variantId?: string,
): string {
  const url = new URL(base);
  url.search = "";
  url.searchParams.set(PRODUCT_PARAM, id);
  if (variantId) url.searchParams.set(VARIANT_PARAM, variantId);
  url.hash = "products";
  return url.toString();
}

export function readProductParams(
  search: string,
): { id: string; variantId?: string } | null {
  const params = new URLSearchParams(search);
  const id = params.get(PRODUCT_PARAM);
  if (!id) return null;
  return { id, variantId: params.get(VARIANT_PARAM) ?? undefined };
}

/** Keeps the address bar in sync with the open product, without adding history entries. */
export function syncProductParams(id: string | null, variantId?: string) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  url.searchParams.delete(PRODUCT_PARAM);
  url.searchParams.delete(VARIANT_PARAM);
  if (id) {
    url.searchParams.set(PRODUCT_PARAM, id);
    if (variantId) url.searchParams.set(VARIANT_PARAM, variantId);
  }
  const next = url.pathname + url.search + url.hash;
  if (
    next !==
    window.location.pathname + window.location.search + window.location.hash
  ) {
    window.history.replaceState(window.history.state, "", next);
  }
}
