"use client";

import { useI18n } from "@/components/providers/I18nProvider";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { site } from "@/lib/site";
import { Logo3D } from "@/components/brand/Logo3D";

/**
 * Editorial brand story. No statistics are shown until verified numbers are
 * supplied — principles are presented as text instead.
 */
export function BrandStory() {
  const { t, locale } = useI18n();
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative overflow-hidden">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden className="h-px w-8 bg-accent" />
              {t.story.eyebrow}
            </p>
            <h2 id="about-title" className="mt-5 text-[2.1rem] leading-[1.06] font-semibold sm:text-5xl lg:text-[3.6rem]">
              {t.story.title}
            </h2>
          </Reveal>
          <Reveal className="mt-8" delay={0.1}>
            <p className="font-serif text-2xl leading-snug text-text/90 italic sm:text-[1.75rem]">{t.story.lead}</p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">{t.story.body}</p>
          </Reveal>
          </div>
          {/* Interactive 3D brand logo */}
          <Reveal className="lg:col-span-6" delay={0.15}>
            <div className="relative overflow-hidden rounded-[32px] border border-line bg-[radial-gradient(70%_70%_at_50%_40%,#ffffff,#ece9e3)]">
              <div aria-hidden className="hairline-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent_80%)]" />
              <Logo3D className="relative aspect-[4/3] w-full" />
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.2em] text-[#17191c] uppercase backdrop-blur">
                {t.story.logoNote}
              </p>
            </div>
          </Reveal>
        </div>

        <ParallaxImage
          src="/images/scenes/story.webp"
          srcSm="/images/scenes/story-sm.webp"
          alt={t.story.imageAlt}
          className="mt-14 aspect-[4/3] sm:aspect-[21/9] lg:mt-20"
          sizes="(min-width: 1320px) 1224px, 100vw"
          strength={60}
        />

        <Reveal stagger className="mt-14 grid gap-px overflow-hidden rounded-[26px] border border-line bg-line md:grid-cols-3 lg:mt-20">
          {t.story.principles.map((p, i) => (
            <RevealItem key={p.title} className="bg-bg p-7 sm:p-9">
              <span className="font-serif text-3xl text-accent-strong italic tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </RevealItem>
          ))}
        </Reveal>

        {/* Company facts: always-true descriptions + official details once filled in site.ts */}
        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <h3 className="text-2xl font-semibold sm:text-3xl">{t.company.title}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{t.company.text}</p>
          </Reveal>
          <Reveal>
            <dl className="divide-y divide-line border-y border-line">
              {[
                ...t.company.facts.map((f) => [f.label, f.value] as const),
                ...(site.company.legalName ? [[t.company.legalName, site.company.legalName] as const] : []),
                ...(site.company.founded ? [[t.company.founded, site.company.founded] as const] : []),
                ...(site.company.tin ? [[t.company.tin, site.company.tin] as const] : []),
                ...(site.company.workingHours
                  ? [[t.company.workingHours, site.company.workingHours[locale] ?? site.company.workingHours.uz ?? ""] as const]
                  : []),
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="text-sm font-medium sm:text-base">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
