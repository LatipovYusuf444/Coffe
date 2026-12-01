import { describe, expect, it } from "vitest";
import { getProduct, products } from "@/data/products";
import { popularPicks } from "@/data/popular";
import { announcement } from "@/data/announcements";
import { compareSummary, searchSuggestions } from "@/lib/products";
import { productLink, readProductParams } from "@/lib/shareLink";
import { toggleCompare } from "@/components/compare/CompareProvider";
import uz from "@/locales/uz";

const labels = uz.products.categories;

describe("search suggestions", () => {
  it("lists sizes for numeric queries", () => {
    const s = searchSuggestions(products, { query: "45 100", locale: "uz", categoryLabels: labels });
    expect(s[0]).toMatchObject({ productId: "clear-packing", variantId: "45x100", kind: "size" });
  });
  it("lists products for words", () => {
    const s = searchSuggestions(products, { query: "izolenta", locale: "uz", categoryLabels: labels });
    expect(s.some((x) => x.productId === "insulation-tape" && x.kind === "product")).toBe(true);
  });
  it("is empty for an empty query and respects the limit", () => {
    expect(searchSuggestions(products, { query: " ", locale: "uz", categoryLabels: labels })).toEqual([]);
    expect(searchSuggestions(products, { query: "36", locale: "uz", categoryLabels: labels, limit: 3 })).toHaveLength(3);
  });
});

describe("compare", () => {
  it("adds, removes and replaces the oldest beyond two", () => {
    expect(toggleCompare([], "a")).toEqual({ ids: ["a"], replaced: false });
    expect(toggleCompare(["a"], "a")).toEqual({ ids: [], replaced: false });
    expect(toggleCompare(["a", "b"], "c")).toEqual({ ids: ["b", "c"], replaced: true });
  });
  it("summarises widths and length range", () => {
    const s = compareSummary(getProduct("clear-packing")!, "uz");
    expect(s.widths).toEqual([36, 42, 45, 60]);
    expect(s.lengths).toEqual([35, 300]);
    expect(compareSummary(getProduct("office-tape")!, "uz").options.length).toBeGreaterThan(1);
  });
});

describe("share links", () => {
  it("round-trips product and size", () => {
    const url = productLink("https://example.com/uz/?x=1#home", "clear-packing", "45x100");
    expect(url).toBe("https://example.com/uz/?p=clear-packing&v=45x100#products");
    expect(readProductParams(new URL(url).search)).toEqual({ id: "clear-packing", variantId: "45x100" });
    expect(readProductParams("?q=1")).toBeNull();
  });
});

describe("content config", () => {
  it("popular picks point at real products and sizes", () => {
    for (const pk of popularPicks) {
      const p = getProduct(pk.productId);
      expect(p, pk.productId).toBeTruthy();
      if (pk.variantId) expect(p!.variants.some((v) => v.id === pk.variantId), pk.variantId).toBe(true);
    }
  });
  it("announcement messages are translated", () => {
    for (const m of announcement.messages) for (const l of ["uz", "ru", "en"] as const) expect(m.text[l] && m.short[l]).toBeTruthy();
  });
});
