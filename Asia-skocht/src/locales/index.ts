import uz, { type Dictionary } from "./uz";
import ru from "./ru";
import en from "./en";
import type { Locale } from "@/lib/i18n";

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { uz, ru, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Replace `{key}` placeholders. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k] ?? `{${k}}`));
}
