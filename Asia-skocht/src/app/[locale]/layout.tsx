import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaultLocale, isLocale, locales, type Locale } from "@/lib/i18n";
import { LocaleHtml, buildMetadata } from "../_shell/shell";

export { viewport } from "../_shell/shell";

export const dynamicParams = false;

/** Uzbek is served at “/” (see app/(root)); this route only builds /ru/ and /en/. */
export function generateStaticParams() {
  return locales.filter((l) => l !== defaultLocale).map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return isLocale(locale) ? buildMetadata(locale) : {};
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) notFound();
  return <LocaleHtml locale={locale as Locale}>{children}</LocaleHtml>;
}
