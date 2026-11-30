"use client";

import { useI18n } from "@/components/providers/I18nProvider";

/**
 * Slow, infinite editorial band of product categories (CSS animation only,
 * paused on hover and disabled for reduced-motion users). Decorative.
 */
export function Marquee() {
  const { t } = useI18n();
  const items = [...t.marquee, ...t.marquee];
  return (
    <div aria-hidden className="relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:py-8">
      <div className="flex w-max items-center gap-10 hover:[animation-play-state:paused] motion-safe:animate-[marquee_48s_linear_infinite] sm:gap-14">
        {items.map((word, i) => (
          <span key={i} className="flex items-center gap-10 sm:gap-14">
            <span
              className={
                i % 2 === 0
                  ? "text-3xl font-semibold tracking-[-0.03em] whitespace-nowrap text-text/85 sm:text-5xl"
                  : "font-serif text-3xl whitespace-nowrap text-accent-strong italic sm:text-5xl"
              }
            >
              {word}
            </span>
            <span className="size-2 rotate-45 bg-accent/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
