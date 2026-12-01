"use client";

import { ArrowUp } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { sectionIds } from "@/data/navigation";
import { productCategories } from "@/data/products";
import {
  hasAnyContact,
  instagramHandle,
  site,
  telegramHref,
  telegramLabel,
} from "@/lib/site";
import {
  InstagramIcon,
  SocialIcons,
  TelegramIcon,
} from "@/components/ui/Social";
import { Logo } from "@/components/brand/Logo";

export function Footer() {
  const { t, locale } = useI18n();
  const year = new Date().getFullYear();
  const c = site.contacts;

  const toTop = () => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document
      .querySelector<HTMLAnchorElement>("header a")
      ?.focus({ preventScroll: true });
  };

  return (
    <footer className="relative overflow-hidden border-t border-line pb-[max(24px,env(safe-area-inset-bottom))]">
      <div className="container-x pt-16 lg:pt-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="stacked" className="h-20 w-auto" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {t.footer.description}
            </p>
            <p className="eyebrow mt-8">{t.contact.followUs}</p>
            <SocialIcons className="mt-4 flex" />
          </div>
          <nav aria-label={t.footer.navTitle}>
            <h2 className="eyebrow">{t.footer.navTitle}</h2>
            <ul className="mt-5 space-y-1">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="inline-flex min-h-9 items-center text-sm text-muted transition-colors hover:text-text"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="eyebrow">{t.footer.productsTitle}</h2>
            <ul className="mt-5 space-y-1">
              {productCategories.map((cat) => (
                <li key={cat}>
                  <a
                    href="#products"
                    className="inline-flex min-h-9 items-center text-sm text-muted transition-colors hover:text-text"
                  >
                    {t.products.categories[cat]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">{t.footer.contactTitle}</h2>
            <ul className="mt-5 space-y-2 text-sm text-muted">
              {c.phone && (
                <li>
                  <a
                    href={`tel:${c.phone.replace(/[^\d+]/g, "")}`}
                    className="hover:text-text"
                  >
                    {c.phone}
                  </a>
                </li>
              )}
              {c.email && (
                <li>
                  <a href={`mailto:${c.email}`} className="hover:text-text">
                    {c.email}
                  </a>
                </li>
              )}
              {c.address && <li>{c.address[locale] ?? c.address.uz}</li>}
              {telegramHref && (
                <li>
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-text"
                  >
                    <TelegramIcon className="size-4 text-[#229ED9]" />
                    Telegram · {telegramLabel}
                  </a>
                </li>
              )}
              {c.instagram && (
                <li>
                  <a
                    href={c.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-text"
                  >
                    <InstagramIcon className="size-4 text-[#e1306c]" />
                    Instagram · {instagramHandle}
                  </a>
                </li>
              )}
              {!hasAnyContact() && <li>{t.footer.contactPending}</li>}
              <li>
                <a
                  href="#inquiry"
                  className="font-semibold text-accent-strong hover:underline"
                >
                  {t.common.requestQuote}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-20 text-center text-[17vw] leading-[0.8] font-extrabold tracking-[-0.06em] text-text/[0.04] select-none lg:text-[13.5vw]"
        >
          Asia Scotch
        </p>

        <div className="flex flex-col gap-4 border-t border-line py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. {t.footer.rights}
          </p>
          <p className="max-w-md">{t.footer.demo}</p>
          <button
            type="button"
            onClick={toTop}
            className="inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-line px-4 font-semibold text-text transition-colors hover:border-accent sm:self-auto"
          >
            <ArrowUp aria-hidden className="size-3.5" />
            {t.footer.backToTop}
          </button>
        </div>
      </div>
    </footer>
  );
}
