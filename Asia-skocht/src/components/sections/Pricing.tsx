"use client";

import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { pricingTiers } from "@/data/pricing";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { DemoNote } from "@/components/ui/DemoBadge";

export function Pricing() {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="section-y relative">
      <div className="container-x">
        <SectionHeading id="pricing-title" eyebrow={t.pricing.eyebrow} title={t.pricing.title} description={t.pricing.description} />

        <Reveal stagger className="mt-14 grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {pricingTiers.map((tier, i) => {
            const copy = t.pricing.tiers[i];
            if (!copy) return null;
            const featured = tier.featured;
            return (
              <RevealItem
                key={tier.id}
                className={clsx(
                  "group relative flex flex-col overflow-hidden rounded-[28px] border p-7 transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 sm:p-9",
                  featured
                    ? "border-accent bg-[radial-gradient(90%_70%_at_50%_0%,var(--spot),transparent_70%),var(--surface)] shadow-[var(--shadow)]"
                    : "border-line bg-surface hover:border-line-strong hover:shadow-[var(--shadow)]",
                )}
              >
                {featured && (
                  <span className="absolute top-6 right-6 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1 text-[0.66rem] font-bold tracking-[0.12em] text-accent-contrast uppercase">
                    <Sparkles aria-hidden className="size-3" />
                    {t.pricing.popular}
                  </span>
                )}
                <p className="font-serif text-lg text-accent-strong italic">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight">{copy.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{copy.for}</p>

                <div className="mt-7 border-y border-line py-6">
                  <p className="text-xs tracking-[0.18em] text-muted uppercase">{t.pricing.priceLabel}</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight">{tier.price?.[locale] ?? t.pricing.priceOnRequest}</p>
                  <p className="mt-1 text-sm text-muted">{copy.min}</p>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {copy.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent-strong">
                        <Check aria-hidden className="size-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  size="lg"
                  variant={featured ? "primary" : "secondary"}
                  className="mt-9 w-full"
                  onClick={() => requestQuote(tier.productHint)}
                >
                  {t.pricing.cta}
                  <ArrowUpRight aria-hidden className="size-4" />
                </Button>
              </RevealItem>
            );
          })}
        </Reveal>

        <DemoNote className="mt-8">{t.pricing.note}</DemoNote>
      </div>
    </section>
  );
}
