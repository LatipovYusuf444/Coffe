"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Megaphone, X } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { ANNOUNCE_STORAGE_KEY, announcement } from "@/data/announcements";

/**
 * Thin brand-red strip above the header. Messages rotate (paused on hover or
 * focus), it folds away once the page scrolls, and closing it is remembered
 * until the announcement id changes. Hidden before paint for visitors who
 * closed it (see ThemeScript), so there is no flash.
 */
export function AnnouncementBar({ collapsed }: { collapsed: boolean }) {
  const { t, locale } = useI18n();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const list = announcement.messages;

  useEffect(() => {
    if (paused || collapsed || list.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % list.length),
      announcement.interval * 1000,
    );
    return () => window.clearInterval(id);
  }, [paused, collapsed, list.length]);

  if (!announcement.enabled || hidden) return null;
  const m = list[index] ?? list[0]!;

  const dismiss = () => {
    try {
      localStorage.setItem(ANNOUNCE_STORAGE_KEY, announcement.id);
    } catch {}
    document.documentElement.dataset.announce = "off";
    setHidden(true);
  };

  return (
    <div
      className={clsx(
        "announce grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]",
        collapsed ? "grid-rows-[0fr]" : "grid-rows-[1fr]",
      )}
      aria-hidden={collapsed || undefined}
      inert={collapsed || undefined}
    >
      <div className="overflow-hidden">
        <div
          role="region"
          aria-label={t.announce.label}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
          className="announce__strip relative isolate flex h-[var(--announce-h)] items-center overflow-hidden text-white"
        >
          <span aria-hidden className="announce__sheen" />
          <div className="container-x relative flex w-full items-center justify-center gap-3 pr-12 sm:pr-14">
            <Megaphone aria-hidden className="size-3.5 shrink-0 opacity-85" />
            <div className="relative min-w-0" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="flex min-w-0 items-center gap-3 text-[0.78rem] leading-none font-medium tracking-[0.01em] whitespace-nowrap"
                >
                  <span className="truncate sm:hidden">{m.short[locale]}</span>
                  <span className="hidden truncate sm:inline">
                    {m.text[locale]}
                  </span>
                  {m.link && (
                    <a
                      href={m.link.href}
                      className="group inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[0.72rem] font-semibold transition-colors hover:bg-white/25"
                    >
                      {m.link.label[locale]}
                      <ArrowRight
                        aria-hidden
                        className="size-3 transition-transform group-hover:translate-x-0.5"
                      />
                    </a>
                  )}
                </motion.p>
              </AnimatePresence>
            </div>
            {list.length > 1 && (
              <span aria-hidden className="hidden items-center gap-1 md:flex">
                {list.map((_, i) => (
                  <span
                    key={i}
                    className={clsx(
                      "h-1 rounded-full bg-white transition-all duration-500",
                      i === index ? "w-4 opacity-90" : "w-1 opacity-40",
                    )}
                  />
                ))}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={dismiss}
            aria-label={t.announce.close}
            title={t.announce.close}
            className="absolute top-1/2 right-[max(8px,env(safe-area-inset-right))] grid size-8 -translate-y-1/2 place-items-center rounded-full text-white/80 transition-colors hover:bg-white/15 hover:text-white sm:right-4"
          >
            <X aria-hidden className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
