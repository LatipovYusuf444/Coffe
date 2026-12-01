"use client";

import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { tapeLooks, type TapeVariant } from "@/lib/tape";

/** Accessible radio group of colour swatches. */
export function VariantPicker({
  variants,
  value,
  onChange,
  name,
  size = "sm",
  showLabels = false,
}: {
  variants: TapeVariant[];
  value: TapeVariant;
  onChange: (v: TapeVariant) => void;
  name: string;
  size?: "sm" | "md";
  showLabels?: boolean;
}) {
  const { t } = useI18n();
  return (
    <fieldset className="flex flex-wrap items-center gap-2">
      <legend className="sr-only">{t.products.variant}</legend>
      {variants.map((v) => {
        const checked = v === value;
        return (
          <label
            key={v}
            className={clsx(
              "relative inline-flex cursor-pointer items-center gap-2 rounded-full border transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
              checked
                ? "border-accent"
                : "border-line hover:border-line-strong",
              showLabels ? "py-1.5 pr-3.5 pl-1.5" : "p-1",
            )}
          >
            <input
              type="radio"
              name={name}
              value={v}
              checked={checked}
              onChange={() => onChange(v)}
              className="sr-only"
            />
            <span
              aria-hidden
              className={clsx(
                "block rounded-full ring-1 ring-black/10",
                size === "sm" ? "size-6" : "size-7",
              )}
              style={{ background: tapeLooks[v].swatch }}
            />
            <span
              className={clsx(showLabels ? "text-sm font-medium" : "sr-only")}
            >
              {t.viewer.variants[v]}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
