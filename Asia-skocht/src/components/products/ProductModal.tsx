"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Box, Check, ImageIcon, Info, X } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { productImage, products, specKeys, type Product } from "@/data/products";
import { relatedProducts } from "@/lib/products";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { DemoNote } from "@/components/ui/DemoBadge";
import { EASE } from "@/components/ui/Reveal";
import { ProductViewer } from "@/components/three/ProductViewer";
import { ProductVisual } from "./ProductVisual";

/**
 * Product detail built on native <dialog>: focus trapping, Escape and the top
 * layer come from the browser. Click on the backdrop closes it.
 */
export function ProductModal({
  product,
  onClose,
  onSelect,
}: {
  product: Product | null;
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
      className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 text-text backdrop:bg-black/60 backdrop:backdrop-blur-md sm:m-auto sm:h-auto sm:max-h-[min(92dvh,920px)] sm:w-[min(1180px,calc(100%-48px))] sm:rounded-[32px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {product && <ModalBody key={product.id} product={product} onClose={() => ref.current?.close()} onSelect={onSelect} />}
    </dialog>
  );
}

function ModalBody({ product, onClose, onSelect }: { product: Product; onClose: () => void; onSelect: (id: string) => void }) {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const [mode, setMode] = useState<"photo" | "3d">("photo");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const name = product.name[locale];
  const related = relatedProducts(products, product);
  const rows = specKeys.filter((k) => product.specs[k]).map((k) => [t.products.specs[k], product.specs[k]![locale]] as const);

  // Always start at the top (e.g. when switching to a related product).
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [product.id]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative flex h-full flex-col overflow-hidden bg-bg sm:h-auto sm:max-h-[min(92dvh,920px)] sm:rounded-[32px] sm:border sm:border-line"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-7">
        <p className="eyebrow">{t.products.categories[product.category]}</p>
        <IconButton label={t.common.close} onClick={onClose} className="border border-line" autoFocus>
          <X aria-hidden className="size-5" />
        </IconButton>
      </div>

      <div ref={scrollRef} className="grid flex-1 overflow-y-auto overscroll-contain lg:grid-cols-[1.1fr_1fr]">
        {/* Media */}
        <div className="flex flex-col gap-4 p-5 sm:p-7 lg:sticky lg:top-0 lg:self-start">
          <div className="relative aspect-square w-full overflow-hidden rounded-[26px] border border-line bg-[#141518]">
            <AnimatePresence mode="wait" initial={false}>
              {mode === "3d" && product.variant3d ? (
                <motion.div key="3d" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <ProductViewer variant={product.variant3d} compact className="h-full w-full rounded-none border-0" />
                </motion.div>
              ) : (
                <motion.div
                  key="photo"
                  className="absolute inset-0 cursor-zoom-in"
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  onPointerMove={(e) => {
                    if (e.pointerType !== "mouse") return;
                    const r = e.currentTarget.getBoundingClientRect();
                    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
                  }}
                  onPointerLeave={() => setZoom(null)}
                >
                  <div
                    className="h-full w-full transition-transform duration-300 ease-out"
                    style={zoom ? { transform: "scale(1.6)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
                  >
                    <ProductVisual src={productImage(product)} variant={product.variant3d ?? "brown"} alt={name} cover priority sizes="(min-width: 1024px) 600px, 100vw" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {product.variant3d && (
            <div className="flex self-start rounded-full border border-line p-1" role="group" aria-label={t.products.gallery}>
              {(
                [
                  ["photo", ImageIcon, t.products.viewImages],
                  ["3d", Box, t.products.view3d],
                ] as const
              ).map(([m, Icon, label]) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  aria-pressed={mode === m}
                  className={clsx(
                    "flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition-colors",
                    mode === m ? "bg-text text-bg" : "text-muted hover:text-text",
                  )}
                >
                  <Icon aria-hidden className="size-3.5" />
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-8 p-5 pt-0 sm:p-7 lg:border-l lg:border-line lg:pt-7">
          <div>
            <h2 id="product-modal-title" className="text-3xl leading-tight font-semibold sm:text-4xl">
              {name}
            </h2>
            <p className="mt-3 font-serif text-xl leading-snug text-accent-strong italic">{product.summary[locale]}</p>
            <p className="mt-4 text-base leading-relaxed text-muted">{product.description[locale]}</p>
          </div>

          {rows.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold">{t.products.specsTitle}</h3>
              <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
                {rows.map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 px-4 py-3 text-sm odd:bg-surface/50">
                    <dt className="text-muted">{k}</dt>
                    <dd className="text-right font-medium tabular-nums">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 flex items-start gap-1.5 text-xs text-muted">
                <Info aria-hidden className="mt-px size-3.5 shrink-0" />
                {t.products.specsNote}
              </p>
            </div>
          )}

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 text-sm font-semibold">{t.products.usageTitle}</h3>
              <ul className="space-y-2">
                {product.usage[locale].map((u) => (
                  <li key={u} className="flex items-start gap-2 text-sm text-muted">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-strong" />
                    {u}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mb-3 text-sm font-semibold">{t.products.optionsTitle}</h3>
              <ul className="flex flex-wrap gap-2">
                {product.options[locale].map((o) => (
                  <li key={o} className="rounded-full border border-line px-3 py-1.5 text-xs font-medium">
                    {o}
                  </li>
                ))}
              </ul>
            </div>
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
                      onClick={() => {
                        setMode("photo");
                        onSelect(r.id);
                      }}
                      className="group flex w-full flex-col gap-2 overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors hover:border-line-strong"
                    >
                      <span className="relative block aspect-square overflow-hidden">
                        <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                          <ProductVisual src={productImage(r, "sm")} variant={r.variant3d ?? "brown"} alt="" cover sizes="160px" />
                        </span>
                      </span>
                      <span className="line-clamp-2 px-2.5 pb-2.5 text-xs font-medium">{r.name[locale]}</span>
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
