"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Box, Check, ImageIcon, X } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { products, type Product } from "@/data/products";
import { relatedProducts } from "@/lib/products";
import type { TapeVariant } from "@/lib/tape";
import { format } from "@/locales";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { DemoNote } from "@/components/ui/DemoBadge";
import { ProductViewer } from "@/components/three/ProductViewer";
import type { IllustrationView } from "@/components/three/TapeIllustration";
import { ProductVisual } from "./ProductVisual";
import { VariantPicker } from "./VariantPicker";

const views: IllustrationView[] = ["angle", "front", "side"];

/**
 * Product detail built on native <dialog>: focus trapping, Escape and the top
 * layer come from the browser. Click on the backdrop closes it.
 */
export function ProductModal({
  product,
  initialVariant,
  onClose,
  onSelect,
}: {
  product: Product | null;
  initialVariant?: TapeVariant;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (product && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!product && d.open) {
      d.close();
    }
  }, [product]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onDialogClose = () => {
      document.documentElement.style.overflow = "";
      onClose();
    };
    d.addEventListener("close", onDialogClose);
    return () => d.removeEventListener("close", onDialogClose);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="product-modal-title"
      className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 text-text backdrop:bg-black/55 backdrop:backdrop-blur-sm sm:m-auto sm:h-auto sm:max-h-[min(92dvh,900px)] sm:w-[min(1120px,calc(100%-48px))] sm:rounded-[30px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {product && (
        <ModalBody
          key={product.id}
          product={product}
          initialVariant={initialVariant}
          onClose={() => ref.current?.close()}
          onSelect={onSelect}
        />
      )}
    </dialog>
  );
}

function ModalBody({
  product,
  initialVariant,
  onClose,
  onSelect,
}: {
  product: Product;
  initialVariant?: TapeVariant;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const [variant, setVariant] = useState<TapeVariant>(
    initialVariant && product.variants.includes(initialVariant) ? initialVariant : (product.variants[0] ?? "transparent"),
  );
  const [view, setView] = useState(0);
  const [mode, setMode] = useState<"images" | "3d">("images");
  const name = product.name[locale];
  const related = relatedProducts(products, product);
  const specRows: [string, string][] = [
    [t.products.specs.width, product.specs.width?.[locale] ?? t.common.toBeConfirmed],
    [t.products.specs.length, product.specs.length?.[locale] ?? t.common.toBeConfirmed],
    [t.products.specs.thickness, product.specs.thickness?.[locale] ?? t.common.toBeConfirmed],
    [t.products.specs.color, t.viewer.variants[variant]],
    [t.products.specs.adhesive, product.specs.adhesive?.[locale] ?? t.common.toBeConfirmed],
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex h-full flex-col overflow-hidden bg-bg sm:h-auto sm:max-h-[min(92dvh,900px)] sm:rounded-[30px] sm:border sm:border-line"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-7">
        <p className="eyebrow">{t.products.categories[product.category]}</p>
        <IconButton label={t.common.close} onClick={onClose} className="border border-line">
          <X aria-hidden className="size-5" />
        </IconButton>
      </div>

      <div className="grid flex-1 overflow-y-auto overscroll-contain lg:grid-cols-[1.1fr_1fr]">
        {/* Media */}
        <div className="flex flex-col gap-4 p-5 sm:p-7 lg:sticky lg:top-0 lg:self-start">
          <div className="relative aspect-square w-full">
            <AnimatePresence mode="wait" initial={false}>
              {mode === "3d" ? (
                <motion.div key="3d" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ProductViewer variant={variant} compact className="h-full w-full" />
                </motion.div>
              ) : (
                <motion.div
                  key={`img-${view}-${variant}`}
                  className="absolute inset-0 rounded-[28px] border border-line bg-surface bg-[radial-gradient(60%_55%_at_50%_45%,var(--spot),transparent_75%)] p-[10%]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProductVisual
                    src={product.images?.[view]}
                    variant={variant}
                    view={views[view]}
                    alt={`${name} — ${view + 1}`}
                    sizes="(min-width: 1024px) 560px, 100vw"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-2" role="group" aria-label={t.products.gallery}>
              {views.map((v, i) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setMode("images");
                    setView(i);
                  }}
                  aria-label={format(t.products.showImage, { n: i + 1 })}
                  aria-pressed={mode === "images" && view === i}
                  className={clsx(
                    "size-14 overflow-hidden rounded-2xl border bg-surface p-1.5 transition-colors sm:size-16",
                    mode === "images" && view === i ? "border-accent" : "border-line hover:border-line-strong",
                  )}
                >
                  <ProductVisual src={product.images?.[i]} variant={variant} view={v} alt="" sizes="64px" />
                </button>
              ))}
            </div>
            <div className="flex rounded-full border border-line p-1">
              <button
                type="button"
                onClick={() => setMode("images")}
                aria-pressed={mode === "images"}
                className={clsx("flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold", mode === "images" ? "bg-text text-bg" : "text-muted")}
              >
                <ImageIcon aria-hidden className="size-3.5" />
                <span className="hidden sm:inline">{t.products.viewImages}</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("3d")}
                aria-pressed={mode === "3d"}
                className={clsx("flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold", mode === "3d" ? "bg-text text-bg" : "text-muted")}
              >
                <Box aria-hidden className="size-3.5" />
                {t.products.view3d}
              </button>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-8 p-5 pt-0 sm:p-7 lg:border-l lg:border-line lg:pt-7">
          <div>
            <h2 id="product-modal-title" className="text-3xl leading-tight font-semibold sm:text-4xl">
              {name}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">{product.summary[locale]}</p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t.products.optionsTitle}</h3>
            <VariantPicker variants={product.variants} value={variant} onChange={setVariant} name={`modal-${product.id}`} showLabels size="md" />
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t.products.specsTitle}</h3>
            <dl className="divide-y divide-line rounded-2xl border border-line">
              {specRows.map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
                  <dt className="text-muted">{k}</dt>
                  <dd className={clsx("text-right font-medium", v === t.common.toBeConfirmed && "text-muted italic")}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t.products.usageTitle}</h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.usage[locale].map((u) => (
                <li key={u} className="flex items-start gap-2 text-sm text-muted">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-strong" />
                  {u}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <Button
              size="lg"
              onClick={() => {
                onClose();
                requestQuote(product.id);
              }}
            >
              {t.products.quote}
              <ArrowUpRight aria-hidden className="size-4" />
            </Button>
            <DemoNote>{t.products.demoNote}</DemoNote>
          </div>

          {related.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold">{t.products.related}</h3>
              <ul className="grid grid-cols-3 gap-3">
                {related.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(r.id)}
                      className="group flex w-full flex-col gap-2 rounded-2xl border border-line bg-surface p-2 text-left transition-colors hover:border-line-strong"
                    >
                      <span className="block aspect-square p-2 transition-transform duration-500 group-hover:-rotate-3">
                        <ProductVisual src={r.images?.[0]} variant={r.variants[0] ?? "transparent"} alt="" sizes="120px" />
                      </span>
                      <span className="line-clamp-2 px-1 pb-1 text-xs font-medium">{r.name[locale]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
