"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";

/**
 * Lets any “Request a quote” button preselect a product in the inquiry form
 * and scroll to it.
 */
interface InquiryCtx {
  product: string;
  setProduct: (id: string) => void;
  /** Chosen size/colour, e.g. "45 mm × 100 m" — added to the message. `seq` changes on every request. */
  note: { text: string; seq: number };
  requestQuote: (productId?: string, note?: string) => void;
}

const Ctx = createContext<InquiryCtx | null>(null);

export function InquiryProvider({ children }: { children: React.ReactNode }) {
  const [product, setProduct] = useState("");
  const [note, setNote] = useState({ text: "", seq: 0 });

  const requestQuote = useCallback((productId?: string, variantNote?: string) => {
    if (productId) setProduct(productId);
    if (variantNote) setNote((n) => ({ text: variantNote, seq: n.seq + 1 }));
    const el = document.getElementById("inquiry");
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    // Move focus for keyboard and screen reader users once scrolling starts.
    window.setTimeout(() => {
      const field = document.getElementById(productId ? "inq-quantity" : "inq-name");
      field?.focus({ preventScroll: true });
    }, reduce ? 0 : 600);
  }, []);

  const value = useMemo(() => ({ product, setProduct, note, requestQuote }), [product, note, requestQuote]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useInquiry() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useInquiry must be used inside <InquiryProvider>");
  return ctx;
}
