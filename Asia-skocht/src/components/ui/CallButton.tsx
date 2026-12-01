"use client";

import { Phone } from "lucide-react";
import clsx from "clsx";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/providers/I18nProvider";
import { phoneHref, site } from "@/lib/site";

/** Animated phone glyph: a soft ring pulse around the icon (off for reduced motion). */
export function PhoneIcon({ className, ring = true }: { className?: string; ring?: boolean }) {
  return (
    <span className={clsx("relative inline-grid shrink-0 place-items-center rounded-full", className)}>
      {ring && <span aria-hidden className="absolute inset-0 rounded-full bg-current opacity-30 motion-safe:animate-ping" />}
      <Phone aria-hidden className="relative size-[45%]" strokeWidth={2.2} />
    </span>
  );
}

/** Compact header pill: icon + number. */
export function HeaderPhone({ className }: { className?: string }) {
  const { t } = useI18n();
  if (!phoneHref) return null;
  return (
    <a
      href={phoneHref}
      aria-label={`${t.contact.callToOrder}: ${site.contacts.phone}`}
      className={clsx(
        "group items-center gap-2 rounded-full border border-line py-1 pr-3.5 pl-1 text-sm font-semibold whitespace-nowrap tabular-nums transition-colors hover:border-accent",
        className,
      )}
    >
      <span className="grid size-8 place-items-center rounded-full bg-accent/15 text-accent-strong transition-colors group-hover:bg-accent group-hover:text-accent-contrast">
        <Phone aria-hidden className="size-3.5" strokeWidth={2.2} />
      </span>
      {site.contacts.phone}
    </a>
  );
}

/** Large call card used in the inquiry section, drawer and product dialog. */
export function CallCard({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { t } = useI18n();
  if (!phoneHref) return null;
  return (
    <a
      href={phoneHref}
      className={clsx(
        "group relative flex items-center gap-4 overflow-hidden rounded-[22px] border border-line bg-surface transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-0.5 hover:border-accent hover:shadow-[var(--shadow)]",
        compact ? "p-3 pr-5" : "p-5 pr-6",
        className,
      )}
    >
      <span aria-hidden className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-accent/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
      <PhoneIcon className={clsx("bg-accent text-accent-contrast", compact ? "size-11" : "size-14")} />
      <span className="relative min-w-0">
        <span className="block text-xs font-semibold tracking-[0.16em] text-muted uppercase">{t.contact.callToOrder}</span>
        <span className={clsx("block font-semibold tracking-tight tabular-nums", compact ? "text-lg" : "text-2xl sm:text-[1.7rem]")}>
          {site.contacts.phone}
        </span>
      </span>
    </a>
  );
}

/** Floating “call” button, appears after the first screen (left side; back-to-top is on the right). */
export function FloatingCall() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!phoneHref) return null;
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={phoneHref}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          aria-label={`${t.contact.callToOrder}: ${site.contacts.phone}`}
          className="group fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-[max(16px,env(safe-area-inset-left))] z-40 flex items-center gap-2.5 rounded-full bg-accent py-1.5 pr-4 pl-1.5 text-accent-contrast shadow-[0_14px_34px_-12px_var(--accent)] transition-transform hover:-translate-y-0.5"
        >
          <PhoneIcon className="size-9 bg-black/15" />
          <span className="text-sm font-semibold tabular-nums">
            <span className="hidden sm:inline">{site.contacts.phone}</span>
            <span className="sm:hidden">{t.contact.call}</span>
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
