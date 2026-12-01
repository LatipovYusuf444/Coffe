"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { productLink } from "@/lib/shareLink";
import { format } from "@/locales";

/**
 * Shares a direct link to a product (and the chosen size). Phones get the
 * native share sheet (Telegram, WhatsApp…); desktops copy the link.
 */
export function ShareButton({
  productId,
  variantId,
  name,
  className,
}: {
  productId: string;
  variantId?: string;
  name: string;
  className?: string;
}) {
  const { t } = useI18n();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const flash = (s: "copied" | "failed") => {
    setState(s);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2400);
  };

  const onClick = async () => {
    const url = productLink(
      window.location.origin + window.location.pathname,
      productId,
      variantId,
    );
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (coarse && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: name,
          text: format(t.products.shareText, { name }),
          url,
        });
        return;
      } catch (e) {
        if ((e as DOMException)?.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      flash("copied");
    } catch {
      flash("failed");
    }
  };

  const label =
    state === "copied"
      ? t.products.shareCopied
      : state === "failed"
        ? t.products.shareFailed
        : t.products.share;
  return (
    <>
      <button
        type="button"
        onClick={onClick}
        title={t.products.shareLink}
        className={clsx(
          "inline-flex h-10 items-center gap-2 rounded-full border px-3.5 text-sm font-medium transition-colors",
          state === "copied"
            ? "border-success/40 text-success"
            : "border-line text-text hover:border-line-strong hover:text-accent-strong",
          className,
        )}
      >
        {state === "copied" ? (
          <Check aria-hidden className="size-4" />
        ) : state === "failed" ? (
          <Link2 aria-hidden className="size-4" />
        ) : (
          <Share2 aria-hidden className="size-4" />
        )}
        <span
          className={clsx(
            state === "idle" && "hidden sm:inline",
            "max-w-[14rem] truncate",
          )}
        >
          {label}
        </span>
        {state === "idle" && <span className="sr-only sm:hidden">{label}</span>}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {state === "idle" ? "" : label}
      </span>
    </>
  );
}
