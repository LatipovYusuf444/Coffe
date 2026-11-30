"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DemoNote } from "@/components/ui/DemoBadge";
import { StepArt } from "./StepArt";

export function Manufacturing() {
  const { t } = useI18n();
  const reduced = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);

  // GSAP: a single scrubbed progress line along the timeline.
  useEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line) return;
    if (reduced) {
      gsap.set(line, { scaleY: 1 });
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const tween = gsap.fromTo(
      line,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: list, start: "top 70%", end: "bottom 60%", scrub: 0.6 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [reduced]);

  return (
    <section id="quality" aria-labelledby="quality-title" className="section-y relative overflow-hidden">
      <div className="container-x">
        <SectionHeading id="quality-title" eyebrow={t.manufacturing.eyebrow} title={t.manufacturing.title} description={t.manufacturing.description} />

        <ol ref={listRef} className="relative mt-16 lg:mt-24">
          <span aria-hidden className="absolute top-0 bottom-0 left-[19px] w-px bg-line lg:left-1/2" />
          <span
            ref={lineRef}
            aria-hidden
            className="absolute top-0 bottom-0 left-[19px] w-px origin-top bg-accent lg:left-1/2"
            style={{ transform: "scaleY(0)" }}
          />
          {t.manufacturing.steps.map((step, i) => {
            const flip = i % 2 === 1;
            return (
              <li key={step.title} className="relative grid gap-6 pb-16 pl-14 last:pb-0 lg:grid-cols-2 lg:gap-24 lg:pb-24 lg:pl-0">
                <span
                  aria-hidden
                  className="absolute top-1 left-0 grid size-10 place-items-center rounded-full border border-line-strong bg-bg text-xs font-semibold text-accent-strong tabular-nums lg:left-1/2 lg:-translate-x-1/2"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Reveal className={clsx("lg:pt-1", flip ? "lg:order-2 lg:pl-4" : "lg:pr-4 lg:text-right")}>
                  <p className="eyebrow">
                    {t.manufacturing.stepLabel} {i + 1}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">{step.title}</h3>
                  <p className={clsx("mt-3 max-w-md text-base leading-relaxed text-muted", !flip && "lg:ml-auto")}>{step.text}</p>
                </Reveal>
                <Reveal className={clsx(flip ? "lg:order-1" : "")} delay={0.1}>
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[24px] border border-line bg-surface">
                    <div aria-hidden className="hairline-grid absolute inset-0 opacity-50 [background-size:32px_32px]" />
                    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_50%,var(--spot),transparent_75%)]" />
                    <div className="absolute inset-[10%]">
                      <StepArt step={i} />
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <DemoNote className="mt-12">{t.footer.demo}</DemoNote>
      </div>
    </section>
  );
}
