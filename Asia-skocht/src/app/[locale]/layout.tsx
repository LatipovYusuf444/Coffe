import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/manrope";
import "@fontsource/playfair-display/400-italic.css";
import "../globals.css";
import { ThemeScript } from "@/components/providers/ThemeScript";
import { isLocale, localeLabels, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getDictionary } from "@/locales";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((l) => [localeLabels[l].htmlLang, `/${l}/`]));
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: site.name,
    alternates: { canonical: `/${locale}/`, languages: { ...languages, "x-default": "/uz/" } },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      url: `/${locale}/`,
      locale: localeLabels[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeLabels[l].og),
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f3" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f11" },
  ],
};

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={localeLabels[locale as Locale].htmlLang} data-theme="dark" suppressHydrationWarning>
      <head>
        <ThemeScript />
        {/* Without JS, scroll-reveal content would stay hidden — show it immediately. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"],[style*="105%"],[style*="clip-path"]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
