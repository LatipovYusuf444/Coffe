import type { Metadata, Viewport } from "next";
import { ImageResponse } from "next/og";
import "@fontsource-variable/manrope";
import "@fontsource/playfair-display/400-italic.css";
import "../globals.css";
import { ThemeScript } from "@/components/providers/ThemeScript";
import { LandingPage } from "@/components/LandingPage";
import { defaultLocale, localeLabels, localePath, locales, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getDictionary } from "@/locales";

/** Shared by the Uzbek root (“/”) and the /ru/, /en/ routes. */
export function buildMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((l) => [localeLabels[l].htmlLang, localePath(l)]));
  return {
    metadataBase: new URL(site.url),
    title: t.meta.title,
    description: t.meta.description,
    applicationName: site.name,
    keywords: t.meta.keywords,
    ...(site.verification.google || site.verification.yandex
      ? {
          verification: {
            ...(site.verification.google ? { google: site.verification.google } : {}),
            ...(site.verification.yandex ? { yandex: site.verification.yandex } : {}),
          },
        }
      : {}),
    alternates: { canonical: localePath(locale), languages: { ...languages, "x-default": localePath(defaultLocale) } },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.meta.title,
      description: t.meta.description,
      url: localePath(locale),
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

export function LocaleHtml({ locale, children, head }: { locale: Locale; children: React.ReactNode; head?: React.ReactNode }) {
  return (
    <html lang={localeLabels[locale].htmlLang} data-theme="dark" suppressHydrationWarning>
      <head>
        <ThemeScript />
        {head}
        {/* Without JS, scroll-reveal content would stay hidden — show it immediately. */}
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"],[style*="105%"],[style*="clip-path"]{opacity:1!important;transform:none!important;filter:none!important;clip-path:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}

export function LocaleLanding({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  // Structured data for search engines. Truthful facts only: no ratings, prices or invented addresses.
  const url = `${site.url}${localePath(locale)}`;
  const org = `${site.url}/#organization`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: site.name,
        alternateName: ["Asia Skotch", "Азия Скотч", "Asia Scotch Uzbekistan"],
        url: site.url,
        logo: `${site.url}/brand/asia-scotch-logo.png`,
        image: `${site.url}/brand/asia-scotch-roll-3d.png`,
        description: dict.meta.description,
        ...(site.contacts.email ? { email: site.contacts.email } : {}),
        ...(site.contacts.phone
          ? {
              telephone: site.contacts.phone,
              contactPoint: {
                "@type": "ContactPoint",
                telephone: site.contacts.phone,
                contactType: "sales",
                areaServed: "UZ",
                availableLanguage: ["uz", "ru", "en"],
              },
            }
          : {}),
        ...(site.contacts.instagram ? { sameAs: [site.contacts.instagram] } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: "Asia Skotch",
        inLanguage: ["uz", "ru", "en"],
        publisher: { "@id": org },
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: dict.meta.title,
        description: dict.meta.description,
        inLanguage: localeLabels[locale].htmlLang,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": org },
        primaryImageOfPage: `${site.url}/brand/asia-scotch-roll-3d.png`,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: dict.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingPage locale={locale} dict={dict} />
    </>
  );
}

export const ogSize = { width: 1200, height: 630 };

export function ogImage(locale: Locale) {
  const t = getDictionary(locale);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "radial-gradient(60% 70% at 75% 45%, #3a1214 0%, #0f0f11 70%)",
          color: "#f7f5f1",
          padding: 80,
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 28, letterSpacing: 10, color: "#ff5a5f" }}>Asia Scotch</div>
          <div style={{ fontSize: 60, fontWeight: 700, lineHeight: 1.08, marginTop: 28 }}>{t.meta.title.split("—")[1]?.trim() ?? t.meta.title}</div>
        </div>
        <div
          style={{
            width: 340,
            height: 340,
            borderRadius: 999,
            border: "70px solid #db1616",
            boxShadow: "0 30px 80px rgba(0,0,0,.6), inset 0 0 0 18px #e3262c",
            display: "flex",
          }}
        />
      </div>
    ),
    ogSize,
  );
}
