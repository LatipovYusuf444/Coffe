"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, PackageSearch, Search, X } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { getProduct, productCategories, products, variantCount } from "@/data/products";
import { OPEN_PRODUCT_EVENT, type OpenProductDetail } from "@/lib/openProduct";
import { filterProducts, type CategoryFilter } from "@/lib/products";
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
    () => filterProducts(products, { query, category, locale, categoryLabels: t.products.categories }),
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
  const close = useCallback(() => setOpenId(null), []);

  const filters: CategoryFilter[] = ["all", ...productCategories];

  return (
    <section id="products" aria-labelledby="products-title" className="section-y relative">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="products-title" eyebrow={t.products.eyebrow} title={t.products.title} description={format(t.products.description, { products: products.length, variants: variantCount })} />
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="product-search" className="sr-only">
              {t.products.searchLabel}
            </label>
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.products.searchPlaceholder}
              autoComplete="off"
              className="h-12 w-full rounded-full border border-line bg-surface pr-11 pl-11 text-[16px] transition-colors outline-none placeholder:text-muted/70 focus:border-accent sm:text-sm"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t.products.reset}
                className="absolute top-1/2 right-1.5 grid size-9 -translate-y-1/2 place-items-center rounded-full text-muted hover:text-text"
              >
                <X aria-hidden className="size-4" />
              </button>
            )}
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
                  category === c ? "border-text text-bg" : "border-line text-muted hover:border-line-strong hover:text-text",
                )}
              >
                {category === c && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-text" transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} />
                )}
                <span className="relative">{c === "all" ? t.products.all : t.products.categories[c]}</span>
              </button>
            ))}
          </div>
          <p className="shrink-0 text-sm whitespace-nowrap text-muted" role="status" aria-live="polite">
            {format(t.products.results, { n: list.length })}
          </p>
        </div>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
              <div aria-hidden className="hairline-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(to_left,black,transparent)]" />
              <div className="relative">
                <p className="eyebrow">{t.inquiry.eyebrow}</p>
                <p className="mt-4 max-w-md text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">{t.products.ctaTitle}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{t.products.ctaText}</p>
              </div>
              <Button size="lg" className="relative self-start" onClick={() => requestQuote()}>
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
              <PackageSearch aria-hidden className="size-6 text-accent-strong" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{t.products.emptyTitle}</h3>
            <p className="mt-2 max-w-sm text-sm text-muted">{t.products.emptyText}</p>
            <Button variant="secondary" className="mt-6" onClick={reset}>
              {t.products.reset}
            </Button>
          </motion.div>
        )}

      </div>

      <ProductModal product={openId ? (getProduct(openId) ?? null) : null} variantId={openVariant} onClose={close} onSelect={(id) => open(id)} />
    </section>
  );
}
