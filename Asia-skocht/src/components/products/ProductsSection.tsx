"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CornerDownLeft,
  PackageSearch,
  Search,
  X,
} from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import {
  getProduct,
  imageUrl,
  productCategories,
  products,
  variantCount,
} from "@/data/products";
import { popularPicks } from "@/data/popular";
import { readProductParams, syncProductParams } from "@/lib/shareLink";
import { ProductVisual } from "./ProductVisual";
import { OPEN_PRODUCT_EVENT, type OpenProductDetail } from "@/lib/openProduct";
import {
  filterProducts,
  searchSuggestions,
  type CategoryFilter,
  type SearchSuggestion,
} from "@/lib/products";
import { format } from "@/locales";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "./ProductCard";
import { ProductModal } from "./ProductModal";

export function ProductsSection() {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [openVariant, setOpenVariant] = useState<string | undefined>();

  const list = useMemo(
    () =>
      filterProducts(products, {
        query,
        category,
        locale,
        categoryLabels: t.products.categories,
      }),
    [query, category, locale, t.products.categories],
  );

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  const open = useCallback((id: string, variantId?: string) => {
    setOpenVariant(variantId);
    setOpenId(id);
  }, []);

  // Hero, gallery and other sections open products through a window event.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<OpenProductDetail>).detail;
      if (d?.id) open(d.id, d.variantId);
    };
    window.addEventListener(OPEN_PRODUCT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_PRODUCT_EVENT, onOpen);
  }, [open]);
  const close = useCallback(() => {
    setOpenId(null);
    syncProductParams(null);
  }, []);

  // Shared links (?p=clear-packing&v=45x100) open the product straight away.
  useEffect(() => {
    const d = readProductParams(window.location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once on load
    if (d && getProduct(d.id)) open(d.id, d.variantId);
  }, [open]);

  // Live suggestions (combobox).
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const [listOpen, setListOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const suggestions = useMemo(
    () =>
      searchSuggestions(products, {
        query,
        locale,
        categoryLabels: t.products.categories,
      }),
    [query, locale, t.products.categories],
  );
  const showList = listOpen && query.trim().length > 0;
  const pick = (sug: SearchSuggestion) => {
    setListOpen(false);
    setActive(-1);
    open(sug.productId, sug.variantId);
  };
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!suggestions.length) return;
      e.preventDefault();
      setListOpen(true);
      const d = e.key === "ArrowDown" ? 1 : -1;
      const n = suggestions.length;
      setActive((i) => {
        const next = i + d;
        return next >= n ? -1 : next < -1 ? n - 1 : next;
      });
    } else if (e.key === "Enter") {
      const sug = suggestions[active];
      if (showList && sug) {
        e.preventDefault();
        pick(sug);
      } else setListOpen(false);
    } else if (e.key === "Escape") {
      if (showList) {
        e.preventDefault();
        setListOpen(false);
      } else if (query) setQuery("");
    }
  };

  // “/” jumps to the catalog search from anywhere on the page.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target as HTMLElement | null;
      if (
        el?.closest("input, textarea, select, [contenteditable='true'], dialog")
      )
        return;
      e.preventDefault();
      inputRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      inputRef.current?.focus({ preventScroll: true });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filters: CategoryFilter[] = ["all", ...productCategories];

  return (
    <section
      id="products"
      aria-labelledby="products-title"
      className="section-y relative"
    >
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="products-title"
            eyebrow={t.products.eyebrow}
            title={t.products.title}
            description={format(t.products.description, {
              products: products.length,
              variants: variantCount,
            })}
          />
          <div className="w-full lg:max-w-md">
            <div className="relative">
              <label htmlFor="product-search" className="sr-only">
                {t.products.searchLabel}
              </label>
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted"
              />
              <input
                ref={inputRef}
                id="product-search"
                type="search"
                role="combobox"
                aria-expanded={showList}
                aria-controls={listId}
                aria-autocomplete="list"
                aria-activedescendant={
                  showList && active >= 0 ? `${listId}-${active}` : undefined
                }
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setListOpen(true);
                  setActive(-1);
                }}
                onFocus={() => setListOpen(true)}
                onBlur={() => setListOpen(false)}
                onKeyDown={onKeyDown}
                placeholder={t.products.searchPlaceholder}
                autoComplete="off"
                className="h-12 w-full rounded-full border border-line bg-surface pr-11 pl-11 text-[16px] transition-colors outline-none placeholder:text-muted/70 focus:border-accent sm:text-sm [&::-webkit-search-cancel-button]:appearance-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label={t.products.reset}
                  className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-text"
                >
                  <X aria-hidden className="size-4" />
                </button>
              ) : (
                <kbd
                  title={t.products.searchHint}
                  className="pointer-events-none absolute top-1/2 right-3.5 hidden h-6 min-w-6 -translate-y-1/2 place-items-center rounded-md border border-line-strong px-1.5 font-sans text-xs text-muted [@media(hover:hover)]:grid"
                >
                  /
                </kbd>
              )}

              <AnimatePresence>
                {showList && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-[var(--shadow)]"
                  >
                    {suggestions.length > 0 ? (
                      <>
                        <p className="px-4 pt-3 pb-1 text-[0.68rem] font-semibold tracking-[0.16em] text-muted uppercase">
                          {t.products.suggestions}
                        </p>
                        <ul
                          id={listId}
                          role="listbox"
                          aria-label={t.products.suggestions}
                          className="max-h-[22rem] overflow-y-auto p-1.5"
                        >
                          {suggestions.map((sug, i) => (
                            <li
                              key={sug.key}
                              id={`${listId}-${i}`}
                              role="option"
                              aria-selected={i === active}
                              onMouseDown={(e) => e.preventDefault()}
                              onMouseEnter={() => setActive(i)}
                              onClick={() => pick(sug)}
                              className={clsx(
                                "flex cursor-pointer items-center gap-3 rounded-2xl p-1.5 pr-3 transition-colors",
                                i === active
                                  ? "bg-surface-2"
                                  : "hover:bg-surface-2/60",
                              )}
                            >
                              <span className="relative h-9 w-[3.375rem] shrink-0 overflow-hidden rounded-lg bg-[#d9e2e5]">
                                <ProductVisual
                                  src={imageUrl(sug.image, "sm")}
                                  variant="transparent"
                                  alt=""
                                  cover
                                  sizes="54px"
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-sm font-medium tabular-nums">
                                  {sug.title}
                                </span>
                                <span className="block truncate text-xs text-muted">
                                  {sug.meta}
                                </span>
                              </span>
                              <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-muted uppercase">
                                {sug.kind === "size"
                                  ? t.products.suggestionSize
                                  : t.products.suggestionProduct}
                              </span>
                              <CornerDownLeft
                                aria-hidden
                                className={clsx(
                                  "size-3.5 shrink-0 text-accent-strong",
                                  i === active ? "opacity-100" : "opacity-0",
                                )}
                              />
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <p
                        id={listId}
                        role="listbox"
                        aria-label={t.products.suggestions}
                        className="px-4 py-4 text-sm text-muted"
                      >
                        {t.products.suggestionsEmpty}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
                {t.products.popularSizes}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {popularPicks.map((pk) => {
                  const p = getProduct(pk.productId);
                  if (!p) return null;
                  const v = p.variants.find((x) => x.id === pk.variantId);
                  const label =
                    pk.label?.[locale] ??
                    (v?.widthMm
                      ? `${v.widthMm} × ${v.lengthM}`
                      : p.name[locale]);
                  const img = (v ?? p.variants[0])?.images[0] ?? "";
                  return (
                    <li key={`${pk.productId}-${pk.variantId ?? ""}`}>
                      <button
                        type="button"
                        onClick={() => open(p.id, v?.id)}
                        title={`${p.name[locale]}${v ? ` — ${v.label[locale]}` : ""}`}
                        aria-label={`${p.name[locale]}${v ? ` — ${v.label[locale]}` : ""}`}
                        className="inline-flex h-9 items-center gap-2 rounded-full border border-line bg-surface/60 py-1 pr-3 pl-1 text-xs font-medium tabular-nums transition-colors hover:border-accent hover:text-accent-strong"
                      >
                        <span className="relative size-7 overflow-hidden rounded-full bg-[#d9e2e5]">
                          <ProductVisual
                            src={imageUrl(img, "sm")}
                            variant="transparent"
                            alt=""
                            cover
                            sizes="28px"
                          />
                        </span>
                        {label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="group"
            aria-label={t.products.filterLabel}
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {filters.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={clsx(
                  "relative h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors",
                  category === c
                    ? "border-text text-bg"
                    : "border-line text-muted hover:border-line-strong hover:text-text",
                )}
              >
                {category === c && (
                  <motion.span
                    layoutId="filter-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-text"
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="relative">
                  {c === "all" ? t.products.all : t.products.categories[c]}
                </span>
              </button>
            ))}
          </div>
          <p
            className="shrink-0 text-sm whitespace-nowrap text-muted"
            role="status"
            aria-live="polite"
          >
            {format(t.products.results, { n: list.length })}
          </p>
        </div>

        <motion.div
          layout
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} onOpen={open} />
            ))}
          </AnimatePresence>
          {list.length > 0 && (
            <motion.div
              layout
              className="relative flex flex-col justify-between gap-8 overflow-hidden rounded-[26px] border border-line bg-[radial-gradient(80%_90%_at_100%_0%,var(--spot),transparent_70%)] p-8 sm:col-span-2 lg:p-10"
            >
              <div
                aria-hidden
                className="hairline-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_left,black,transparent)]"
              />
              <div className="relative">
                <p className="eyebrow">{t.inquiry.eyebrow}</p>
                <p className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                  {t.products.ctaTitle}
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
                  {t.products.ctaText}
                </p>
              </div>
              <Button
                size="lg"
                className="relative self-start"
                onClick={() => requestQuote()}
              >
                {t.common.requestQuote}
                <ArrowUpRight aria-hidden className="size-4" />
              </Button>
            </motion.div>
          )}
        </motion.div>

        {list.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex flex-col items-center rounded-[26px] border border-dashed border-line-strong px-6 py-16 text-center"
          >
            <span className="grid size-14 place-items-center rounded-full border border-line">
              <PackageSearch
                aria-hidden
                className="size-6 text-accent-strong"
              />
            </span>
            <h3 className="mt-5 text-lg font-semibold">
              {t.products.emptyTitle}
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted">
              {t.products.emptyText}
            </p>
            <Button variant="secondary" className="mt-6" onClick={reset}>
              {t.products.reset}
            </Button>
          </motion.div>
        )}
      </div>

      <ProductModal
        product={openId ? (getProduct(openId) ?? null) : null}
        variantId={openVariant}
        onClose={close}
        onSelect={(id) => open(id)}
      />
    </section>
  );
}
