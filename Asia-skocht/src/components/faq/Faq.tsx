"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DemoNote } from "@/components/ui/DemoBadge";
import { EASE } from "@/components/ui/Reveal";

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y relative">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading id="faq-title" eyebrow={t.faq.eyebrow} title={t.faq.title} />
          <DemoNote className="mt-6">{t.faq.draftNote}</DemoNote>
        </div>
        <Reveal>
          <div className="border-t border-line">
            {t.faq.items.map((item, i) => {
              const isOpen = open === i;
              const btnId = `${uid}-q-${i}`;
              const panelId = `${uid}-a-${i}`;
              return (
                <div key={item.q} className="border-b border-line">
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold tracking-tight sm:text-xl"
                    >
                      <span className={clsx("transition-colors", isOpen ? "text-text" : "text-text/85 group-hover:text-text")}>{item.q}</span>
                      <span
                        aria-hidden
                        className={clsx(
                          "grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,border-color,background-color] duration-500",
                          isOpen ? "rotate-45 border-accent bg-accent text-accent-contrast" : "border-line group-hover:border-line-strong",
                        )}
                      >
                        <Plus className="size-4" />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-base leading-relaxed text-muted">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
