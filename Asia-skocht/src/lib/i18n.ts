export const locales = ["uz", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "uz";
// Set only when the visitor picks a language in the switcher (renamed so old auto-saved values are ignored).
export const LOCALE_STORAGE_KEY = "asia-skoch-lang";

export const localeLabels: Record<
  Locale,
  { short: string; name: string; htmlLang: string; og: string }
> = {
  uz: { short: "UZ", name: "O‘zbekcha", htmlLang: "uz", og: "uz_UZ" },
  ru: { short: "RU", name: "Русский", htmlLang: "ru", og: "ru_RU" },
  en: { short: "EN", name: "English", htmlLang: "en", og: "en_US" },
};

/** URL path of a language: Uzbek lives at the site root, others under /ru/ and /en/. */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}/`;
}

export function isLocale(value: unknown): value is Locale {
  return (
    typeof value === "string" && (locales as readonly string[]).includes(value)
  );
}

/** Text that exists in every locale (used by data files). */
export type Localized<T = string> = Record<Locale, T>;
