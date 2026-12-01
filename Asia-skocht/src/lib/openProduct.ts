export const OPEN_PRODUCT_EVENT = "asia-scotch:open-product";
export interface OpenProductDetail {
  id: string;
  variantId?: string;
}
/** Opens the product detail dialog from anywhere on the page. */
export function openProduct(id: string, variantId?: string) {
  window.dispatchEvent(
    new CustomEvent<OpenProductDetail>(OPEN_PRODUCT_EVENT, {
      detail: { id, variantId },
    }),
  );
}
