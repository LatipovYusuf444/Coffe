"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Box,
  Check,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  Info,
  Scale,
  Truck,
  X,
} from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { coverImage, imageUrl, products, type Product } from "@/data/products";
import { relatedProducts, sizeMatrix } from "@/lib/products";
import { format } from "@/locales";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { EASE } from "@/components/ui/Reveal";
import { ProductViewer } from "@/components/three/ProductViewer";
import { ProductVisual } from "./ProductVisual";
import { CallCard } from "@/components/ui/CallButton";
import { SocialPills } from "@/components/ui/Social";
import { syncProductParams } from "@/lib/shareLink";
import { useCompare } from "@/components/compare/CompareProvider";
import { ShareButton } from "./ShareButton";

/**
 * Product detail built on native <dialog>: focus trapping, Escape and the top
 * layer come from the browser. Click on the backdrop closes it.
 */
export function ProductModal({
  product,
  variantId,
  onClose,
  onSelect,
}: {
  product: Product | null;
  variantId?: string;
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
      className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 text-text backdrop:bg-black/65 backdrop:backdrop-blur-md sm:m-auto sm:h-auto sm:max-h-[min(92dvh,940px)] sm:w-[min(1240px,calc(100%-48px))] sm:rounded-[32px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {product && (
        <ModalBody
          key={`${product.id}-${variantId ?? ""}`}
          product={product}
          initialVariant={variantId}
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
  initialVariant?: string;
  onClose: () => void;
  onSelect: (id: string) => void;
}) {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const [vi, setVi] = useState(() =>
    Math.max(
      0,
      product.variants.findIndex((v) => v.id === initialVariant),
    ),
  );
  const [img, setImg] = useState(0);
  const [mode, setMode] = useState<"photo" | "3d">("photo");
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const v = product.variants[vi] ?? product.variants[0]!;
  const images = v.images;
  const current = images[img] ?? images[0] ?? "";
  const name = product.name[locale];
  const related = relatedProducts(products, product);
  const matrix = sizeMatrix(product);
  const many = product.variants.length > 1;
  const compare = useCompare();
  const compared = compare.has(product.id);

  // Address bar mirrors the open product + size, so the URL itself is shareable.
  useEffect(() => {
    syncProductParams(product.id, many ? v.id : undefined);
  }, [product.id, v.id, many]);

  const rows: [string, string][] = [];
  if (v.widthMm) rows.push([t.products.specs.width, `${v.widthMm} mm`]);
  if (v.lengthM) rows.push([t.products.specs.length, `${v.lengthM} m`]);
  if (v.code) rows.push([t.products.specs.code, v.code]);
  if (!v.widthMm && many)
    rows.push([t.products.variantKinds[product.variantKind], v.label[locale]]);
  for (const f of product.facts ?? [])
    rows.push([f.label[locale], f.value[locale]]);
  if (v.privateLabel) rows.push([t.products.specs.label, v.privateLabel]);

  const pick = (i: number) => {
    setVi(i);
    setImg(0);
    setMode("photo");
  };
  const step = (d: number) =>
    setImg((i) => (i + d + images.length) % images.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative flex h-full flex-col overflow-hidden bg-bg sm:h-auto sm:max-h-[min(92dvh,940px)] sm:rounded-[32px] sm:border sm:border-line"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-7">
        <p className="eyebrow min-w-0 truncate">
          {t.products.categories[product.category]}
        </p>
        <div className="flex items-center gap-2">
          <ShareButton
            productId={product.id}
            variantId={many ? v.id : undefined}
            name={`${name}${many ? ` — ${v.label[locale]}` : ""}`}
          />
          <button
            type="button"
            onClick={() => compare.toggle(product.id)}
            aria-pressed={compared}
            title={
              compared ? t.products.compare.remove : t.products.compare.add
            }
            className={clsx(
              "inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors",
              compared
                ? "border-accent bg-accent/10 text-accent-strong"
                : "border-line hover:border-line-strong hover:text-accent-strong",
            )}
          >
            {compared ? (
              <Check aria-hidden className="size-4" />
            ) : (
              <Scale aria-hidden className="size-4" />
            )}
            <span className="hidden sm:inline">
              {compared ? t.products.compare.added : t.products.compare.open}
            </span>
            <span className="sr-only sm:hidden">
              {compared ? t.products.compare.remove : t.products.compare.add}
            </span>
          </button>
          <IconButton
            label={t.common.close}
            onClick={onClose}
            className="border border-line"
            autoFocus
          >
            <X aria-hidden className="size-5" />
          </IconButton>
        </div>
      </div>

      <div className="grid flex-1 overflow-y-auto overscroll-contain lg:grid-cols-[1.15fr_1fr]">
        {/* Media */}
        <div className="flex flex-col gap-4 p-5 sm:p-7 lg:sticky lg:top-0 lg:self-start">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[24px] border border-line bg-[#d9e2e5]">
            <AnimatePresence mode="wait" initial={false}>
              {mode === "3d" && product.variant3d ? (
                <motion.div
                  key="3d"
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <ProductViewer
                    variant={product.variant3d}
                    compact
                    className="h-full w-full rounded-none border-0"
                  />
                </motion.div>
              ) : (
                <motion.div
                  key={current}
                  className="absolute inset-0 cursor-zoom-in"
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  onPointerMove={(e) => {
                    if (e.pointerType !== "mouse") return;
                    const r = e.currentTarget.getBoundingClientRect();
                    setZoom({
                      x: ((e.clientX - r.left) / r.width) * 100,
                      y: ((e.clientY - r.top) / r.height) * 100,
                    });
                  }}
                  onPointerLeave={() => setZoom(null)}
                >
                  <div
                    className="h-full w-full transition-transform duration-300 ease-out"
                    style={
                      zoom
                        ? {
                            transform: "scale(1.8)",
                            transformOrigin: `${zoom.x}% ${zoom.y}%`,
                          }
                        : undefined
                    }
                  >
                    <ProductVisual
                      src={imageUrl(current)}
                      variant={product.variant3d ?? "transparent"}
                      alt={`${name} — ${v.label[locale]}`}
                      cover
                      priority
                      sizes="(min-width: 1024px) 660px, 100vw"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            {mode === "photo" && images.length > 1 && (
              <>
                <IconButton
                  label={t.hero.prev}
                  onClick={() => step(-1)}
                  className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/85 text-[#17191c] hover:bg-white"
                >
                  <ChevronLeft aria-hidden className="size-5" />
                </IconButton>
                <IconButton
                  label={t.hero.next}
                  onClick={() => step(1)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/85 text-[#17191c] hover:bg-white"
                >
                  <ChevronRight aria-hidden className="size-5" />
                </IconButton>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/45 px-3 py-1 text-xs text-white tabular-nums backdrop-blur">
                  {img + 1} / {images.length}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <div
              className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]"
              role="group"
              aria-label={t.products.gallery}
            >
              {images.map((im, i) => (
                <button
                  key={im}
                  type="button"
                  onClick={() => {
                    setMode("photo");
                    setImg(i);
                  }}
                  aria-label={format(t.products.showImage, { n: i + 1 })}
                  aria-pressed={mode === "photo" && img === i}
                  className={clsx(
                    "relative aspect-[3/2] w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors sm:w-24",
                    mode === "photo" && img === i
                      ? "border-accent"
                      : "border-transparent opacity-70 hover:opacity-100",
                  )}
                >
                  <ProductVisual
                    src={imageUrl(im, "sm")}
                    variant="transparent"
                    alt=""
                    cover
                    sizes="96px"
                  />
                </button>
              ))}
            </div>
            {product.variant3d && (
              <div
                className="flex shrink-0 rounded-full border border-line p-1"
                role="group"
                aria-label={t.products.gallery}
              >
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
                      "flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors",
                      mode === m
                        ? "bg-text text-bg"
                        : "text-muted hover:text-text",
                    )}
                  >
                    <Icon aria-hidden className="size-3.5" />
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col gap-8 p-5 pt-0 sm:p-7 lg:border-l lg:border-line lg:pt-7">
          <div>
            <h2
              id="product-modal-title"
              className="text-3xl leading-tight font-semibold sm:text-4xl"
            >
              {name}
            </h2>
            <p className="mt-3 font-serif text-xl leading-snug text-accent-strong italic">
              {product.summary[locale]}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {product.description[locale]}
            </p>
          </div>

          {many && (
            <div>
              <h3 className="mb-3 text-sm font-semibold">
                {t.products.variantKinds[product.variantKind]}:{" "}
                <span className="text-accent-strong">{v.label[locale]}</span>
              </h3>
              {matrix.length > 0 ? (
                <div className="space-y-3">
                  {matrix.map(([width, list]) => (
                    <div
                      key={width}
                      className="grid grid-cols-[4.5rem_1fr] items-start gap-3"
                    >
                      <span className="pt-2 text-sm font-semibold tabular-nums">
                        {width} mm
                      </span>
                      <div
                        role="radiogroup"
                        aria-label={`${width} mm`}
                        className="flex flex-wrap gap-1.5"
                      >
                        {list.map((sv) => {
                          const i = product.variants.indexOf(sv);
                          return (
                            <button
                              key={sv.id}
                              type="button"
                              role="radio"
                              aria-checked={i === vi}
                              onClick={() => pick(i)}
                              className={clsx(
                                "min-h-9 rounded-full border px-3 text-xs font-medium tabular-nums transition-colors",
                                i === vi
                                  ? "border-accent bg-accent text-accent-contrast"
                                  : "border-line hover:border-line-strong",
                              )}
                            >
                              {sv.lengthM} m
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  {product.variants.some((x) => !x.widthMm) && (
                    <div className="flex flex-wrap gap-1.5 pl-[5.25rem]">
                      {product.variants.map((sv, i) =>
                        sv.widthMm ? null : (
                          <button
                            key={sv.id}
                            type="button"
                            onClick={() => pick(i)}
                            aria-pressed={i === vi}
                            className={clsx(
                              "min-h-9 rounded-full border px-3 text-xs font-medium transition-colors",
                              i === vi
                                ? "border-accent bg-accent text-accent-contrast"
                                : "border-line hover:border-line-strong",
                            )}
                          >
                            {sv.label[locale]}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div
                  role="radiogroup"
                  aria-label={t.products.variant}
                  className="flex flex-wrap gap-2"
                >
                  {product.variants.map((sv, i) => (
                    <button
                      key={sv.id}
                      type="button"
                      role="radio"
                      aria-checked={i === vi}
                      onClick={() => pick(i)}
                      className={clsx(
                        "flex min-h-11 items-center gap-2 rounded-full border py-1 pr-4 pl-1 text-sm font-medium transition-colors",
                        i === vi
                          ? "border-accent bg-accent/10"
                          : "border-line hover:border-line-strong",
                      )}
                    >
                      <span className="relative size-9 overflow-hidden rounded-full">
                        <ProductVisual
                          src={imageUrl(sv.images[0] ?? "", "sm")}
                          variant="transparent"
                          alt=""
                          cover
                          sizes="36px"
                        />
                      </span>
                      {sv.label[locale]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <h3 className="mb-3 text-sm font-semibold">
              {t.products.specsTitle}
            </h3>
            <dl className="divide-y divide-line overflow-hidden rounded-2xl border border-line">
              {rows.map(([k, val]) => (
                <div
                  key={k}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-sm odd:bg-surface/50"
                >
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-right font-medium tabular-nums">{val}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 flex items-start gap-1.5 text-xs text-muted">
              <Info aria-hidden className="mt-px size-3.5 shrink-0" />
              {t.products.specsNote}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">
              {t.products.usageTitle}
            </h3>
            <ul className="grid gap-2 sm:grid-cols-2">
              {product.usage[locale].map((u) => (
                <li
                  key={u}
                  className="flex items-start gap-2 text-sm text-muted"
                >
                  <Check
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-accent-strong"
                  />
                  {u}
                </li>
              ))}
            </ul>
          </div>

          <Button
            size="lg"
            onClick={() => {
              onClose();
              requestQuote(product.id, many ? v.label[locale] : undefined);
            }}
          >
            {t.products.quote}
            {many && (
              <span className="font-normal opacity-80">
                · {v.label[locale]}
              </span>
            )}
            <ArrowUpRight aria-hidden className="size-4" />
          </Button>
          <p className="-mt-4 flex items-center gap-2 text-xs text-muted">
            <Truck aria-hidden className="size-4 text-accent-strong" />
            {t.products.terms}
          </p>
          <CallCard compact className="-mt-4" />
          <SocialPills className="-mt-5" />

          {related.length > 0 && (
            <div>
              <h3 className="mb-3 text-sm font-semibold">
                {t.products.related}
              </h3>
              <ul className="grid grid-cols-3 gap-3">
                {related.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(r.id)}
                      className="group flex w-full flex-col gap-2 overflow-hidden rounded-2xl border border-line bg-surface text-left transition-colors hover:border-line-strong"
                    >
                      <span className="relative block aspect-[3/2] overflow-hidden">
                        <span className="absolute inset-0 transition-transform duration-700 group-hover:scale-105">
                          <ProductVisual
                            src={imageUrl(coverImage(r), "sm")}
                            variant="transparent"
                            alt=""
                            cover
                            sizes="160px"
                          />
                        </span>
                      </span>
                      <span className="line-clamp-2 px-2.5 pb-2.5 text-xs font-medium">
                        {r.name[locale]}
                      </span>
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
