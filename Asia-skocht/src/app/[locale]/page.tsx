import { notFound } from "next/navigation";
import { isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getDictionary } from "@/locales";
import { LandingPage } from "@/components/LandingPage";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  // Truthful structured data only: organisation name and website. No ratings, addresses or numbers.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: `${site.url}/${locale}/`,
    description: dict.meta.description,
    ...(site.contacts.email ? { email: site.contacts.email } : {}),
    ...(site.contacts.phone ? { telephone: site.contacts.phone } : {}),
    ...(site.contacts.instagram ? { sameAs: [site.contacts.instagram] } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <LandingPage locale={locale} dict={dict} />
    </>
  );
}
