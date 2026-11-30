"use client";

import { Boxes, Gauge, Handshake, Layers, ShieldCheck, type LucideIcon } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

const icons: LucideIcon[] = [ShieldCheck, Layers, Gauge, Boxes, Handshake];

export function Advantages() {
  const { t } = useI18n();
  return (
    <section id="advantages" aria-labelledby="advantages-title" className="section-y relative border-y border-line bg-surface/40">
      <div className="container-x">
        <SectionHeading id="advantages-title" eyebrow={t.advantages.eyebrow} title={t.advantages.title} description={t.advantages.description} />
        <Reveal stagger className="mt-14 grid gap-px overflow-hidden rounded-[26px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-6">
          {t.advantages.items.map((item, i) => {
            const Icon = icons[i] ?? ShieldCheck;
            return (
              <RevealItem
                key={item.title}
                className={clsx(
                  "group relative flex flex-col gap-10 bg-bg p-7 transition-colors duration-500 hover:bg-surface sm:p-9",
                  i < 2 ? "lg:col-span-3" : "lg:col-span-2",
                  i === 4 && "sm:col-span-2 lg:col-span-2",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-line text-accent-strong transition-[transform,border-color] duration-500 group-hover:-translate-y-0.5 group-hover:border-accent">
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </span>
                  <span aria-hidden className="text-xs text-muted tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
