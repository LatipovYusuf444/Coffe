"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, ChevronDown, Plus, Scale, X } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import {
  coverImage,
  getProduct,
  imageUrl,
  products,
  type Product,
} from "@/data/products";
import { compareSummary } from "@/lib/products";
import { openProduct } from "@/lib/openProduct";
import { format } from "@/locales";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { EASE } from "@/components/ui/Reveal";
import { ProductVisual } from "@/components/products/ProductVisual";
import { MAX_COMPARE, useCompare } from "./CompareProvider";

/** Side-by-side comparison of two products, on a native <dialog>. */
export function CompareDialog() {
  const { t } = useI18n();
  const { isOpen, close } = useCompare();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (isOpen && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!isOpen && d.open) d.close();
  }, [isOpen]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      close();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, [close]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="compare-title"
      className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-transparent p-0 text-text backdrop:bg-black/65 backdrop:backdrop-blur-md sm:m-auto sm:h-auto sm:max-h-[min(92dvh,960px)] sm:w-[min(1080px,calc(100%-48px))] sm:rounded-[32px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) ref.current?.close();
      }}
    >
      {isOpen && (
        <CompareBody
          onClose={() => ref.current?.close()}
          title={t.products.compare.title}
        />
      )}
    </dialog>
  );
}

function CompareBody({
  onClose,
  title,
}: {
  onClose: () => void;
  title: string;
}) {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const { ids, setSlot, toggle, clear } = useCompare();
  const tc = t.products.compare;
  const slots = Array.from({ length: MAX_COMPARE }, (_, i) =>
    ids[i] ? getProduct(ids[i]!) : undefined,
  );
  const summaries = slots.map((p) => (p ? compareSummary(p, locale) : null));

  // Fact labels present on either product (e.g. “Made in”, “Core”).
  const factLabels = [
    ...new Set(
      slots.flatMap((p) => p?.facts?.map((f) => f.label[locale]) ?? []),
    ),
  ];

  const cell = (
    p: Product | undefined,
    render: (p: Product, i: number) => ReactNode,
    i: number,
  ) => (p ? render(p, i) : <span className="text-muted">{tc.none}</span>);

  const allRows: {
    label: string;
    render: (p: Product, i: number) => ReactNode;
    empty?: (p: Product, i: number) => boolean;
  }[] = [
    {
      label: tc.rows.category,
      render: (p) => t.products.categories[p.category],
    },
    {
      label: tc.rows.variants,
      render: (p) =>
        format(t.products.variantsCount[p.variantKind], {
          n: p.variants.length,
        }),
    },
    {
      label: tc.rows.widths,
      render: (_, i) => {
        const w = summaries[i]?.widths ?? [];
        return w.length ? `${w.join(" · ")} mm` : tc.none;
      },
      empty: (_, i) => !summaries[i]?.widths.length,
    },
    {
      label: tc.rows.lengths,
      render: (_, i) => {
        const l = summaries[i]?.lengths;
        if (!l) return tc.none;
        return l[0] === l[1] ? `${l[0]} m` : `${l[0]}–${l[1]} m`;
      },
      empty: (_, i) => !summaries[i]?.lengths,
    },
    {
      label: tc.rows.options,
      render: (_, i) => {
        const o = summaries[i]?.options ?? [];
        return o.length ? (
          <span className="flex flex-wrap gap-1.5">
            {o.map((x) => (
              <span
                key={x}
                className="rounded-full border border-line px-2 py-0.5 text-xs"
              >
                {x}
              </span>
            ))}
          </span>
        ) : (
          tc.none
        );
      },
      empty: (_, i) => !summaries[i]?.options.length,
    },
    ...factLabels.map((label) => ({
      label,
      render: (p: Product) =>
        p.facts?.find((f) => f.label[locale] === label)?.value[locale] ??
        tc.none,
    })),
    {
      label: tc.rows.usage,
      render: (p) => (
        <ul className="space-y-1.5">
          {p.usage[locale].map((u) => (
            <li key={u} className="flex items-start gap-1.5">
              <Check
                aria-hidden
                className="mt-0.5 size-3.5 shrink-0 text-accent-strong"
              />
              {u}
            </li>
          ))}
        </ul>
      ),
    },
  ];
  // Hide rows that say nothing for every chosen product.
  const rows = allRows.filter(
    (r) => !r.empty || slots.some((p, i) => p && !r.empty!(p, i)),
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE }}
      className="flex h-full flex-col overflow-hidden bg-bg sm:h-auto sm:max-h-[min(92dvh,960px)] sm:rounded-[32px] sm:border sm:border-line"
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3 pt-[max(12px,env(safe-area-inset-top))] sm:px-7">
        <h2
          id="compare-title"
          className="flex items-center gap-2.5 text-lg font-semibold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-full bg-accent/10 text-accent-strong">
            <Scale aria-hidden className="size-4" />
          </span>
          {title}
        </h2>
        <div className="flex items-center gap-1">
          {ids.length > 0 && (
            <button
              type="button"
              onClick={clear}
              className="h-10 rounded-full px-3 text-sm font-medium text-muted hover:text-text"
            >
              {tc.clear}
            </button>
          )}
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

      <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-[max(20px,env(safe-area-inset-bottom))] sm:px-7">
        {/* Product headers */}
        <div className="grid grid-cols-2 gap-3 pt-5 pb-4 sm:grid-cols-[11rem_1fr_1fr] sm:gap-5">
          <div className="hidden sm:block" />
          {slots.map((p, i) => (
            <div key={i} className="flex min-w-0 flex-col gap-3">
              <label className="relative block">
                <span className="sr-only">{format(tc.slot, { n: i + 1 })}</span>
                <select
                  value={p?.id ?? ""}
                  onChange={(e) => e.target.value && setSlot(i, e.target.value)}
                  className="h-11 w-full appearance-none truncate rounded-full border border-line bg-surface pr-9 pl-4 text-[16px] font-medium outline-none focus:border-accent sm:text-sm"
                >
                  {!p && <option value="">{tc.pick}</option>}
                  {products.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.name[locale]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
                />
              </label>
              {p ? (
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl border border-line bg-[#d9e2e5]">
                  <ProductVisual
                    src={imageUrl(coverImage(p), "sm")}
                    variant="transparent"
                    alt={p.name[locale]}
                    cover
                    sizes="(min-width: 640px) 400px, 50vw"
                  />
                  <button
                    type="button"
                    onClick={() => toggle(p.id)}
                    aria-label={`${tc.remove}: ${p.name[locale]}`}
                    title={tc.remove}
                    className="absolute top-2 right-2 grid size-9 place-items-center rounded-full bg-white/90 text-[#17191c] hover:bg-white"
                  >
                    <X aria-hidden className="size-4" />
                  </button>
                </div>
              ) : (
                <div className="grid aspect-[3/2] place-items-center rounded-2xl border border-dashed border-line-strong p-4 text-center text-sm text-muted">
                  <span className="flex flex-col items-center gap-2">
                    <Plus aria-hidden className="size-5" />
                    {tc.hint}
                  </span>
                </div>
              )}
              {p && (
                <p className="line-clamp-2 text-base leading-snug font-semibold sm:text-lg">
                  {p.name[locale]}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Rows */}
        <dl className="divide-y divide-line border-t border-line">
          {rows.map((r) => (
            <div
              key={r.label}
              className="grid grid-cols-2 gap-x-3 gap-y-2 py-4 text-sm sm:grid-cols-[11rem_1fr_1fr] sm:gap-x-5"
            >
              <dt className="col-span-2 text-xs font-semibold tracking-[0.14em] text-muted uppercase sm:col-span-1 sm:pt-0.5">
                {r.label}
              </dt>
              {slots.map((p, i) => (
                <dd key={i} className="min-w-0 leading-relaxed">
                  {cell(p, r.render, i)}
                </dd>
              ))}
            </div>
          ))}
          <div className="grid grid-cols-2 gap-3 py-5 sm:grid-cols-[11rem_1fr_1fr] sm:gap-5">
            <div className="hidden sm:block" />
            {slots.map((p, i) =>
              p ? (
                <div key={i} className="flex flex-col gap-2 xl:flex-row">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => {
                      onClose();
                      openProduct(p.id);
                    }}
                  >
                    {t.products.details}
                  </Button>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      onClose();
                      requestQuote(p.id);
                    }}
                  >
                    {t.products.quote}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </Button>
                </div>
              ) : (
                <div key={i} />
              ),
            )}
          </div>
        </dl>
      </div>
    </motion.div>
  );
}
