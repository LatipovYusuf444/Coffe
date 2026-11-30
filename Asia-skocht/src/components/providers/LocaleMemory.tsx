"use client";

import { useEffect } from "react";
import { useI18n } from "./I18nProvider";
import { rememberLocale } from "@/components/layout/LanguageSwitcher";

/** Persists the language of the page the visitor is reading. */
export function LocaleMemory() {
  const { locale } = useI18n();
  useEffect(() => rememberLocale(locale), [locale]);
  return null;
}
