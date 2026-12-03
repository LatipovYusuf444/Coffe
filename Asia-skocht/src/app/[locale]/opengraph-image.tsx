import { defaultLocale, isLocale, locales } from "@/lib/i18n";
import { ogImage, ogSize } from "../_shell/shell";

export const dynamic = "force-static";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Asia Scotch";

export function generateStaticParams() {
  return locales.filter((l) => l !== defaultLocale).map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return ogImage(isLocale(locale) ? locale : defaultLocale);
}
