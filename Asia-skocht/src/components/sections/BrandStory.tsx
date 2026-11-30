"use client";

import { useI18n } from "@/components/providers/I18nProvider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";

/**
 * Editorial brand story. No statistics are shown until verified numbers are
 * supplied — principles are presented as text instead.
 */
export function BrandStory() {
  const { t } = useI18n();
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative overflow-hidden">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="h-px w-8 bg-accent" />
            {t.story.eyebrow}
          </p>
          <h2 id="about-title" className="mt-5 text-[2.1rem] leading-[1.06] font-semibold sm:text-5xl lg:text-[3.6rem]">
            {t.story.title}
          </h2>
          <p className="mt-8 font-serif text-2xl leading-snug text-text/90 italic sm:text-3xl">{t.story.lead}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">{t.story.body}</p>
        </Reveal>

        <div className="relative lg:col-span-5">
          <Reveal stagger className="relative flex flex-col divide-y divide-line border-y border-line">
            {t.story.principles.map((p, i) => (
              <RevealItem key={p.title} className="grid grid-cols-[3rem_1fr] gap-4 py-7">
                <span className="font-serif text-2xl text-accent-strong italic tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
