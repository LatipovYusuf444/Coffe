"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { sectionIds, type SectionId } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Button } from "@/components/ui/Button";
import { EASE } from "@/components/ui/Reveal";
import { LogoDepth } from "@/components/brand/LogoDepth";
import { AnnouncementBar } from "./AnnouncementBar";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CallCard, HeaderPhone } from "@/components/ui/CallButton";
import { SocialIcons, SocialPills } from "@/components/ui/Social";

// Section ids double as nav label keys.
const labelKey = (id: SectionId) => id;

export function Header() {
  const { t } = useI18n();
  const { requestQuote } = useInquiry();
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Drawer: Escape, focus trap, scroll lock, focus restore.
  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          "a[href], button:not([disabled])",
        ) ?? [],
      );
    window.requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const list = focusables();
      const first = list[0];
      const last = list[list.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => window.innerWidth >= 1440 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      toggle?.focus();
    };
  }, [open]);

  const solid = scrolled || open;
  // The drawer is portalled to <body>: inside the header, the header's
  // backdrop-filter would become its containing block and clip it.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,border-color,backdrop-filter] duration-500",
        solid
          ? "border-b border-line bg-[var(--glass)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent",
      )}
    >
      <AnnouncementBar collapsed={solid} />
      {/* Wider than the page container on desktop so the full menu breathes. */}
      <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4 min-[1440px]:max-w-[100rem] min-[1440px]:px-8">
        <a
          href="#home"
          className="shrink-0 rounded-md text-[0.95rem]"
          aria-label="Asia Scotch"
        >
          <LogoDepth className="h-8 sm:h-9" />
        </a>

        <nav aria-label={t.nav.primary} className="hidden min-[1440px]:block">
          <ul className="flex items-center gap-0.5 min-[1680px]:gap-1">
            {/* The logo already links home, so the desktop bar skips “Home”. */}
            {sectionIds
              .filter((id) => id !== "home")
              .map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? "location" : undefined}
                    className={clsx(
                      "relative block rounded-full px-3 py-2 text-[0.84rem] font-medium whitespace-nowrap transition-colors duration-300",
                      active === id
                        ? "text-text"
                        : "text-muted hover:text-text",
                    )}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3.5 -bottom-0.5 h-px bg-accent"
                        transition={{ duration: 0.5, ease: EASE }}
                      />
                    )}
                    {t.nav[labelKey(id)]}
                  </a>
                </li>
              ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <HeaderPhone className="hidden md:max-[1439px]:flex min-[1900px]:flex" />
          <SocialIcons size="sm" className="hidden sm:max-md:flex lg:flex" />
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <div className="hidden lg:block">
            <Button onClick={() => requestQuote()}>
              {t.common.requestQuote}
              <ArrowUpRight aria-hidden className="size-4" />
            </Button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="inline-grid size-11 place-items-center rounded-full border border-line min-[1440px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <>
                <motion.div
                  key="overlay"
                  className="fixed inset-0 top-[calc(var(--header-h)+env(safe-area-inset-top))] z-40 bg-black/40 backdrop-blur-sm min-[1440px]:hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setOpen(false)}
                  aria-hidden
                />
                <motion.div
                  key="panel"
                  id="mobile-drawer"
                  ref={panelRef}
                  role="dialog"
                  aria-modal="true"
                  aria-label={t.nav.primary}
                  className="fixed inset-x-0 top-[calc(var(--header-h)+env(safe-area-inset-top))] bottom-0 z-50 flex flex-col overflow-y-auto border-t border-line bg-bg px-4 pb-[max(24px,env(safe-area-inset-bottom))] sm:left-auto sm:w-[420px] sm:border-l sm:px-8 min-[1440px]:hidden"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.45, ease: EASE }}
                >
                  <nav aria-label={t.nav.primary} className="pt-6">
                    <ul className="divide-y divide-line">
                      {sectionIds.map((id, i) => (
                        <motion.li
                          key={id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.04 * i + 0.08,
                            duration: 0.5,
                            ease: EASE,
                          }}
                        >
                          <a
                            href={`#${id}`}
                            onClick={() => setOpen(false)}
                            aria-current={
                              active === id ? "location" : undefined
                            }
                            className={clsx(
                              "flex min-h-14 items-center justify-between text-2xl font-semibold tracking-tight",
                              active === id
                                ? "text-accent-strong"
                                : "text-text",
                            )}
                          >
                            {t.nav[labelKey(id)]}
                            <span
                              aria-hidden
                              className="text-xs font-medium text-muted tabular-nums"
                            >
                              0{i + 1}
                            </span>
                          </a>
                        </motion.li>
                      ))}
                    </ul>
                  </nav>
                  <div className="mt-auto flex flex-col gap-4 pt-10">
                    <CallCard compact />
                    <SocialPills />
                    <LanguageSwitcher className="flex self-start" />
                    <Button
                      size="lg"
                      className="w-full"
                      onClick={() => {
                        setOpen(false);
                        requestQuote();
                      }}
                    >
                      {t.common.requestQuote}
                      <ArrowUpRight aria-hidden className="size-4" />
                    </Button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </header>
  );
}
