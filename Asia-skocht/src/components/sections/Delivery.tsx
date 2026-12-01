"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowUpRight, Ban, ClipboardCheck, Package, PackageCheck, Phone, Truck, type LucideIcon } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { MIN_BOXES } from "@/lib/inquiry";
import { phoneHref, site } from "@/lib/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem, EASE } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const cardIcons: LucideIcon[] = [Package, Truck, Phone];
const stepIcons: LucideIcon[] = [PackageCheck, Phone, ClipboardCheck, Truck];

/** Order terms: minimum order of 5 boxes + delivery service. */
export function Delivery() {
  const { t } = useI18n();
  const { requestQuote } = useInquiry();
  const stepsRef = useRef<HTMLOListElement>(null);
  const stepsInView = useInView(stepsRef, { once: true, margin: "0px 0px -20% 0px" });

  return (
    <section id="delivery" aria-labelledby="delivery-title" className="section-y relative overflow-hidden border-y border-line bg-surface/40">
      <div aria-hidden className="hairline-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_60%_at_80%_20%,black,transparent_70%)]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading id="delivery-title" eyebrow={t.delivery.eyebrow} title={t.delivery.title} description={t.delivery.description} />
            <Reveal className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => requestQuote()}>
                {t.common.requestQuote}
                <ArrowUpRight aria-hidden className="size-4" />
              </Button>
              {phoneHref && (
                <a
                  href={phoneHref}
                  className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full border border-line-strong px-7 text-[0.95rem] font-semibold tabular-nums transition-colors hover:border-accent hover:text-accent-strong"
                >
                  <Phone aria-hidden className="size-4" />
                  {site.contacts.phone}
                </a>
              )}
            </Reveal>
          </div>

          {/* Big minimum-order badge */}
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] border border-line bg-bg p-8 shadow-[var(--shadow)] sm:p-10">
              <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-accent/15 blur-3xl" />
              <div className="relative flex items-end gap-5">
                <motion.span
                  className="font-serif text-[7.5rem] leading-[0.8] text-accent-strong italic sm:text-[9.5rem]"
                  initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  {MIN_BOXES}
                </motion.span>
                <div className="pb-3">
                  <p className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.delivery.badgeTitle}</p>
                  <p className="mt-1 text-sm text-muted">{t.delivery.badgeText}</p>
                </div>
              </div>
              {/* Box row: 5 filled boxes, then crossed-out 1–2 box note */}
              <div className="relative mt-8 flex items-end gap-2" aria-hidden>
                {Array.from({ length: MIN_BOXES }, (_, i) => (
                  <motion.span
                    key={i}
                    className="grid size-11 place-items-center rounded-xl border border-accent/40 bg-accent/10 text-accent-strong sm:size-12"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.09, ease: EASE }}
                  >
                    <Package className="size-5" strokeWidth={1.8} />
                  </motion.span>
                ))}
                <span className="ml-1 pb-3 text-xl font-semibold text-accent-strong">+</span>
              </div>
              <p className="relative mt-6 flex items-center gap-2 rounded-2xl border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
                <Ban aria-hidden className="size-4 shrink-0" />
                {t.delivery.notSold}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Terms cards */}
        <Reveal stagger className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20">
          {t.delivery.cards.map((c, i) => {
            const Icon = cardIcons[i] ?? Package;
            return (
              <RevealItem
                key={c.title}
                className="group rounded-[24px] border border-line bg-bg p-7 transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow)]"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-accent/12 text-accent-strong transition-transform duration-500 group-hover:-rotate-6">
                  <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-6 text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{i === 2 && site.contacts.phone ? c.text.replace("{phone}", site.contacts.phone) : c.text}</p>
              </RevealItem>
            );
          })}
        </Reveal>

        {/* How ordering works */}
        <div className="mt-16 lg:mt-20">
          <Reveal>
            <h3 className="text-2xl font-semibold sm:text-3xl">{t.delivery.stepsTitle}</h3>
          </Reveal>
          <ol ref={stepsRef} className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-6">
            <span aria-hidden className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-line md:block" />
            <motion.span
              aria-hidden
              className="absolute top-6 left-[12.5%] hidden h-px origin-left bg-accent md:block"
              style={{ right: "12.5%" }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: stepsInView ? 1 : 0 }}
              transition={{ duration: 1.6, ease: EASE }}
            />
            {t.delivery.steps.map((s, i) => {
              const Icon = stepIcons[i] ?? Package;
              return (
                <motion.li
                  key={s.title}
                  className="relative flex gap-4 md:flex-col md:items-center md:text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={stepsInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.25, ease: EASE }}
                >
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-full border border-accent bg-bg text-accent-strong">
                    <Icon aria-hidden className="size-5" strokeWidth={1.8} />
                    <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-accent text-[0.65rem] font-bold text-accent-contrast">
                      {i + 1}
                    </span>
                  </span>
                  <div className="md:mt-5">
                    <p className="font-semibold">{s.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
