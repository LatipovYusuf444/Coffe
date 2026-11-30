"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { productImage, type Product } from "@/data/products";
import { EASE } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProductVisual } from "./ProductVisual";

export function ProductCard({ product, onOpen, index }: { product: Product; onOpen: (id: string) => void; index: number }) {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const ref = useRef<HTMLElement>(null);
  const name = product.name[locale];
  const titleId = `product-${product.id}-title`;
  const chips = [product.specs.width?.[locale], product.specs.length?.[locale]].filter(Boolean) as string[];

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
      transition={{ duration: 0.8, delay: Math.min(index, 8) * 0.05, ease: EASE }}
      aria-labelledby={titleId}
      className="group relative flex flex-col overflow-hidden rounded-[26px] border border-line bg-surface transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow)]"
    >
      {/* Spotlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,30%), rgb(201 167 107 / 0.12), transparent 60%)" }}
      />

      <button
        type="button"
        onClick={() => onOpen(product.id)}
        className="relative block aspect-square w-full overflow-hidden bg-[#141518] text-left"
        aria-label={`${t.products.details}: ${name}`}
      >
        <span className="absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]">
          <ProductVisual src={productImage(product, "sm")} variant={product.variant3d ?? "brown"} alt={name} cover sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" />
        </span>
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
        <span className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/15 bg-black/35 px-3 py-1 text-[0.66rem] font-semibold tracking-[0.16em] text-white/85 uppercase backdrop-blur-md">
            {t.products.categories[product.category]}
          </span>
          {product.featured && (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-accent-contrast uppercase">
              <Sparkles aria-hidden className="size-3" />
              {t.products.popular}
            </span>
          )}
        </span>
        <span
          aria-hidden
          className="absolute right-4 bottom-4 z-10 grid size-10 translate-y-2 place-items-center rounded-full bg-white/90 text-[#17191c] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight className="size-4" />
        </span>
      </button>

      <div className="relative z-20 flex flex-1 flex-col gap-4 p-6 pt-5">
        <div>
          <h3 id={titleId} className="text-xl font-semibold tracking-tight">
            {name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{product.summary[locale]}</p>
        </div>
        {chips.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label={t.products.specsTitle}>
            {chips.map((c) => (
              <li key={c} className="rounded-full border border-line px-2.5 py-1 text-[0.72rem] font-medium text-muted tabular-nums">
                {c}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <Button variant="secondary" onClick={() => onOpen(product.id)} className="flex-1">
            {t.products.details}
          </Button>
          <Button onClick={() => requestQuote(product.id)} className="flex-1">
            {t.products.quote}
            <ArrowUpRight aria-hidden className="size-4" />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
