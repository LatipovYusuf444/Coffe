import { describe, expect, it, vi } from "vitest";
import { products } from "@/data/products";
import { filterProducts, relatedProducts } from "@/lib/products";
import { emptyInquiry, isValidPhone, submitInquiry, validateInquiry, MIN_FILL_MS } from "@/lib/inquiry";
import { dictionaries } from "@/locales";
import uz from "@/locales/uz";

const labels = uz.products.categories;

describe("filterProducts", () => {
  it("returns everything for empty query and 'all'", () => {
    expect(filterProducts(products, { query: "", category: "all", locale: "uz", categoryLabels: labels })).toHaveLength(products.length);
  });
  it("filters by category", () => {
    const r = filterProducts(products, { query: "", category: "office", locale: "uz", categoryLabels: labels });
    expect(r.every((p) => p.category === "office")).toBe(true);
  });
  it("searches localized text, ignoring apostrophes and case", () => {
    const r = filterProducts(products, { query: "SHAFFOF", category: "all", locale: "uz", categoryLabels: labels });
    expect(r.map((p) => p.id)).toContain("clear-packing");
    const r2 = filterProducts(products, { query: "do'kon", category: "all", locale: "uz", categoryLabels: labels });
    expect(r2.length).toBeGreaterThan(0);
  });
  it("finds products by size", () => {
    const r = filterProducts(products, { query: "45 100", category: "all", locale: "uz", categoryLabels: labels });
    expect(r.map((p) => p.id)).toEqual(["clear-packing"]);
  });
  it("returns empty list for unknown words", () => {
    expect(filterProducts(products, { query: "zzzz", category: "all", locale: "en", categoryLabels: labels })).toHaveLength(0);
  });
  it("related products exclude the product itself", () => {
    const p = products[0]!;
    expect(relatedProducts(products, p).some((r) => r.id === p.id)).toBe(false);
  });
});

describe("inquiry validation", () => {
  it("validates phones", () => {
    expect(isValidPhone("+998 90 123 45 67")).toBe(true);
    expect(isValidPhone("abc")).toBe(false);
    expect(isValidPhone("12")).toBe(false);
  });
  it("flags required fields", () => {
    const e = validateInquiry(emptyInquiry);
    expect(Object.keys(e).sort()).toEqual(["consent", "name", "phone", "product", "quantity"]);
  });
  const valid = { ...emptyInquiry, name: "Ali", phone: "+998901234567", product: "clear-packing", quantity: "100", consent: true };
  it("requires at least 5 boxes", () => {
    for (const q of ["1", "2", "4", "abc", ""]) expect(validateInquiry({ ...valid, quantity: q }).quantity).toBe(true);
    expect(validateInquiry({ ...valid, quantity: "5" }).quantity).toBeUndefined();
  });
  it("passes a complete form", () => {
    expect(validateInquiry(valid)).toEqual({});
  });
  it("never pretends to send without an endpoint", async () => {
    const r = await submitInquiry(valid, { locale: "uz", startedAt: Date.now() - MIN_FILL_MS - 1 }, null);
    expect(r.status).toBe("not_configured");
  });
  it("blocks honeypot and too-fast submissions", async () => {
    expect((await submitInquiry({ ...valid, website: "x" }, { locale: "uz", startedAt: 0 }, "https://x")).status).toBe("spam");
    expect((await submitInquiry(valid, { locale: "uz", startedAt: Date.now() }, "https://x")).status).toBe("spam");
  });
  it("posts JSON to a configured endpoint", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    const r = await submitInquiry(valid, { locale: "ru", startedAt: 0 }, "https://api.example/inquiry", fetchMock as unknown as typeof fetch);
    expect(r.status).toBe("sent");
    expect(JSON.parse(fetchMock.mock.calls[0]![1].body).locale).toBe("ru");
  });
  it("reports HTTP failures", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 500 });
    const r = await submitInquiry(valid, { locale: "uz", startedAt: 0 }, "https://x", fetchMock as unknown as typeof fetch);
    expect(r.status).toBe("error");
  });
});

describe("locales", () => {
  const shape = (o: unknown): unknown =>
    Array.isArray(o) ? o.map(shape) : o && typeof o === "object" ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)])) : typeof o;
  it("ru and en have exactly the same keys and list lengths as uz", () => {
    expect(shape(dictionaries.ru)).toEqual(shape(dictionaries.uz));
    expect(shape(dictionaries.en)).toEqual(shape(dictionaries.uz));
  });
  it("has no empty strings", () => {
    const walk = (o: unknown): string[] =>
      typeof o === "string" ? [o] : o && typeof o === "object" ? Object.values(o).flatMap(walk) : [];
    for (const d of Object.values(dictionaries)) {
      // `tail` is intentionally optional in hero slides.
      const strings = walk({ ...d, hero: { ...d.hero, slides: d.hero.slides.map((s) => ({ ...s, tail: "-" })) } });
      expect(strings.filter((s) => s.trim() === "")).toEqual([]);
    }
  });
});
