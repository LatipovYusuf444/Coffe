import { notFound } from "next/navigation";
import { defaultLocale, isLocale, locales } from "@/lib/i18n";
import { LocaleLanding } from "../_shell/shell";

export function generateStaticParams() {
  return locales.filter((l) => l !== defaultLocale).map((locale) => ({ locale }));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) notFound();
  return <LocaleLanding locale={locale} />;
}
