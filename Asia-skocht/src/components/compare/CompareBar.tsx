"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Scale, X } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { coverImage, getProduct, imageUrl } from "@/data/products";
import { EASE } from "@/components/ui/Reveal";
import { ProductVisual } from "@/components/products/ProductVisual";
import { MAX_COMPARE, useCompare } from "./CompareProvider";

/** Floating tray that appears once a product is added to the comparison. */
export function CompareBar() {
  const { t, locale } = useI18n();
  const { ids, isOpen, open, clear, toggle, replacedAt } = useCompare();
  const [notice, setNotice] = useState("");
  const tc = t.products.compare;

  useEffect(() => {
    if (!replacedAt) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- transient live-region message
    setNotice(tc.replaced);
    const id = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(id);
  }, [replacedAt, tc.replaced]);

  const show = ids.length > 0 && !isOpen;
  const slots = Array.from({ length: MAX_COMPARE }, (_, i) =>
    ids[i] ? getProduct(ids[i]!) : undefined,
  );

  return (
    <>
      <p className="sr-only" role="status" aria-live="polite">
        {notice}
      </p>
      <AnimatePresence>
        {show && (
          <motion.div
            key="compare-bar"
            role="region"
            aria-label={tc.title}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="fixed inset-x-4 bottom-[calc(max(16px,env(safe-area-inset-bottom))+64px)] z-40 mx-auto flex max-w-xl items-center gap-3 rounded-full border border-line-strong bg-[var(--glass)] p-2 pl-2.5 shadow-[var(--shadow)] backdrop-blur-xl sm:bottom-[max(20px,env(safe-area-inset-bottom))]"
          >
            <ul className="flex shrink-0 -space-x-2">
              {slots.map((p, i) => (
                <li key={p?.id ?? `empty-${i}`}>
                  {p ? (
                    <button
                      type="button"
                      onClick={() => toggle(p.id)}
                      title={`${tc.remove}: ${p.name[locale]}`}
                      aria-label={`${tc.remove}: ${p.name[locale]}`}
                      className="group relative block size-11 overflow-hidden rounded-full border-2 border-bg bg-[#d9e2e5]"
                    >
                      <ProductVisual
                        src={imageUrl(coverImage(p), "sm")}
                        variant="transparent"
                        alt=""
                        cover
                        sizes="44px"
                      />
                      <span className="absolute inset-0 grid place-items-center bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <X aria-hidden className="size-4" />
                      </span>
                    </button>
                  ) : (
                    <span className="grid size-11 place-items-center rounded-full border-2 border-dashed border-line-strong bg-bg text-muted">
                      <Plus aria-hidden className="size-4" />
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <p className="hidden min-w-0 flex-1 truncate text-sm sm:block">
              {ids.length < MAX_COMPARE ? (
                <span className="text-muted">{tc.hint}</span>
              ) : (
                <span className="font-medium">
                  {slots.map((p) => p?.name[locale]).join(" · ")}
                </span>
              )}
            </p>
            <span className="flex-1 sm:hidden" />
            <button
              type="button"
              onClick={open}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-accent px-4 text-sm font-semibold text-accent-contrast shadow-[0_8px_24px_-10px_var(--accent)] transition-[filter] hover:brightness-110"
            >
              <Scale aria-hidden className="size-4" />
              {tc.open}
              <span className="rounded-full bg-black/15 px-1.5 text-xs tabular-nums">
                {ids.length}/{MAX_COMPARE}
              </span>
            </button>
            <button
              type="button"
              onClick={clear}
              aria-label={tc.clear}
              title={tc.clear}
              className="grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-text"
            >
              <X aria-hidden className="size-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
