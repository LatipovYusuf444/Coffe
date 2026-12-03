import type { MetadataRoute } from "next";
import { localeLabels, localePath, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(locales.map((l) => [localeLabels[l].htmlLang, `${site.url}${localePath(l)}`]));
  return locales.map((l) => ({
    url: `${site.url}${localePath(l)}`,
    changeFrequency: "monthly",
    priority: l === "uz" ? 1 : 0.8,
    alternates: { languages },
  }));
}
