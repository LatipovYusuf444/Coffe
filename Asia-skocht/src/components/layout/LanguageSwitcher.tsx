"use client";

import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import {
  LOCALE_STORAGE_KEY,
  localeLabels,
  localePath,
  locales,
  type Locale,
} from "@/lib/i18n";

export function rememberLocale(locale: Locale) {
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
}

/** `className` must include the display utility (e.g. "flex" or "hidden sm:flex"). */
export function LanguageSwitcher({
  className = "flex",
}: {
  className?: string;
}) {
  const { locale, t } = useI18n();
  return (
    <nav
      aria-label={t.nav.language}
      className={clsx(
        "items-center rounded-full border border-line p-0.5",
        className,
      )}
    >
      {locales.map((l) => (
        <a
          key={l}
          href={localePath(l)}
          hrefLang={localeLabels[l].htmlLang}
          lang={localeLabels[l].htmlLang}
          aria-current={l === locale ? "true" : undefined}
          title={localeLabels[l].name}
          onClick={(e) => {
            rememberLocale(l);
            // Keep the current section when switching language.
            if (window.location.hash)
              e.currentTarget.hash = window.location.hash;
          }}
          className={clsx(
            "grid h-9 min-w-10 place-items-center rounded-full px-2 text-xs font-semibold tracking-wider transition-colors",
            l === locale ? "bg-text text-bg" : "text-muted hover:text-text",
          )}
        >
          <span className="sr-only">{localeLabels[l].name}</span>
          <span aria-hidden>{localeLabels[l].short}</span>
        </a>
      ))}
    </nav>
  );
}
