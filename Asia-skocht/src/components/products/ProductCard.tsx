"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Scale, Sparkles } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { imageUrl, type Product } from "@/data/products";
import { format } from "@/locales";
import { EASE } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProductVisual } from "./ProductVisual";
import { useCompare } from "@/components/compare/CompareProvider";

const MAX_CHIPS = 6;

export function ProductCard({
  product,
  onOpen,
  index,
}: {
  product: Product;
  onOpen: (id: string, variantId?: string) => void;
  index: number;
}) {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const ref = useRef<HTMLElement>(null);
  const [vi, setVi] = useState(0);
  const v = product.variants[vi] ?? product.variants[0]!;
  const name = product.name[locale];
  const titleId = `product-${product.id}-title`;
  const many = product.variants.length > 1;
  const chips = product.variants.slice(0, MAX_CHIPS);
  const rest = product.variants.length - chips.length;
  const compare = useCompare();
  const compared = compare.has(product.id);

  // Pointer-following spotlight (CSS variables only — no React re-render).
  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <motion.article
      ref={ref}
      layout
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{
        duration: 0.8,
        delay: Math.min(index, 8) * 0.05,
        ease: EASE,
      }}
      aria-labelledby={titleId}
      className="group relative flex flex-col overflow-hidden rounded-[26px] border border-line bg-surface transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow)]"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx,50%) var(--my,30%), rgb(219 22 22 / 0.10), transparent 60%)",
        }}
      />

      <button
        type="button"
        onClick={() => onOpen(product.id, v.id)}
        className="relative block aspect-[3/2] w-full overflow-hidden bg-[#d9e2e5] text-left"
        aria-label={`${t.products.details}: ${name}`}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.span
            key={v.images[0]}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <span className="absolute inset-0 transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.07]">
              <ProductVisual
                src={imageUrl(v.images[0] ?? "", "sm")}
                variant={product.variant3d ?? "transparent"}
                alt={`${name} — ${v.label[locale]}`}
                cover
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              />
            </span>
          </motion.span>
        </AnimatePresence>
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/35 to-transparent"
        />
        <span className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[0.66rem] font-semibold tracking-[0.16em] text-white/90 uppercase backdrop-blur-md">
            {t.products.categories[product.category]}
          </span>
          {product.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-accent-contrast uppercase">
              <Sparkles aria-hidden className="size-3" />
              {t.products.popular}
            </span>
          )}
        </span>
        {many && (
          <span className="absolute bottom-4 left-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-semibold text-[#17191c] tabular-nums">
            {v.label[locale]}
          </span>
        )}
        <span
          aria-hidden
          className="absolute right-4 bottom-4 z-10 grid size-10 translate-y-2 place-items-center rounded-full bg-white/90 text-[#17191c] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </button>

      <button
        type="button"
        onClick={() => compare.toggle(product.id)}
        aria-pressed={compared}
        aria-label={`${compared ? t.products.compare.remove : t.products.compare.add}: ${name}`}
        title={compared ? t.products.compare.remove : t.products.compare.add}
        className={clsx(
          "absolute top-3.5 right-3.5 z-20 grid size-10 place-items-center rounded-full border backdrop-blur-md transition-[background-color,color,opacity,transform] duration-300",
          compared
            ? "border-accent bg-accent text-accent-contrast"
            : "border-white/30 bg-black/35 text-white hover:bg-black/55 [@media(hover:hover)]:translate-y-[-4px] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100",
        )}
      >
        {compared ? (
          <Check aria-hidden className="size-4" />
        ) : (
          <Scale aria-hidden className="size-4" />
        )}
      </button>

      <div className="relative z-20 flex flex-1 flex-col gap-4 p-6 pt-5">
        <div>
          <h3 id={titleId} className="text-xl font-semibold tracking-tight">
            {name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {product.summary[locale]}
          </p>
        </div>

        {many && (
          <div>
            <p className="mb-2 text-[0.7rem] font-semibold tracking-[0.14em] text-muted uppercase">
              {format(t.products.variantsCount[product.variantKind], {
                n: product.variants.length,
              })}
            </p>
            <div
              role="radiogroup"
              aria-label={t.products.variant}
              className="flex flex-wrap gap-1.5"
            >
              {chips.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={i === vi}
                  onClick={() => setVi(i)}
                  className={clsx(
                    "min-h-8 rounded-full border px-2.5 py-1 text-[0.72rem] font-medium tabular-nums transition-colors",
                    i === vi
                      ? "border-accent bg-accent/10 text-text"
                      : "border-line text-muted hover:border-line-strong hover:text-text",
                  )}
                >
                  {c.label[locale]}
                </button>
              ))}
              {rest > 0 && (
                <button
                  type="button"
                  onClick={() => onOpen(product.id, v.id)}
                  className="min-h-8 rounded-full border border-dashed border-line-strong px-2.5 py-1 text-[0.72rem] font-semibold text-accent-strong hover:border-accent"
                >
                  +{rest}
                </button>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <Button
            variant="secondary"
            onClick={() => onOpen(product.id, v.id)}
            className="flex-1"
          >
            {t.products.details}
          </Button>
          <Button
            onClick={() =>
              requestQuote(product.id, many ? v.label[locale] : undefined)
            }
            className="flex-1"
          >
            {t.products.quote}
            <ArrowUpRight aria-hidden className="size-4" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
