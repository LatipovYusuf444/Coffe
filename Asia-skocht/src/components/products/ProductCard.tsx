"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import type { Product } from "@/data/products";
import type { TapeVariant } from "@/lib/tape";
import { EASE } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProductVisual } from "./ProductVisual";
import { VariantPicker } from "./VariantPicker";

export function ProductCard({ product, onOpen, index }: { product: Product; onOpen: (id: string, v: TapeVariant) => void; index: number }) {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const [variant, setVariant] = useState<TapeVariant>(product.variants[0] ?? "transparent");
  const name = product.name[locale];
  const titleId = `product-${product.id}-title`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25 } }}
      transition={{ duration: 0.7, delay: Math.min(index, 6) * 0.06, ease: EASE }}
      aria-labelledby={titleId}
      className="group relative flex flex-col overflow-hidden rounded-[26px] border border-line bg-surface transition-[border-color,box-shadow] duration-500 hover:border-line-strong hover:shadow-[var(--shadow)]"
    >
      <button
        type="button"
        onClick={() => onOpen(product.id, variant)}
        className="relative block aspect-[5/4] w-full overflow-hidden bg-[radial-gradient(65%_60%_at_50%_45%,var(--spot),transparent_75%)] text-left"
        aria-label={`${t.products.details}: ${name}`}
      >
        <span className="absolute top-4 left-4 z-10 rounded-full border border-line bg-[var(--glass)] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-muted uppercase backdrop-blur">
          {t.products.categories[product.category]}
        </span>
        <span className="absolute inset-[10%] transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:-rotate-3 group-hover:scale-[1.04]">
          <ProductVisual src={product.images?.[0]} variant={variant} alt={name} />
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-4 p-6 pt-5">
        <div>
          <h3 id={titleId} className="text-xl font-semibold tracking-tight">
            {name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{product.summary[locale]}</p>
        </div>
        {product.variants.length > 1 ? (
          <VariantPicker variants={product.variants} value={variant} onChange={setVariant} name={`card-${product.id}`} />
        ) : (
          <p className="text-xs text-muted">
            <span className="font-medium text-text">{t.products.specs.color}:</span> {t.viewer.variants[variant]}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
          <Button variant="secondary" onClick={() => onOpen(product.id, variant)} className="flex-1">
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
