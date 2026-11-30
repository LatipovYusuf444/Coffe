"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Fade from "embla-carousel-fade";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { heroSlides } from "@/data/slides";
import { format } from "@/locales";
import { useInView } from "@/hooks/useInView";
import { usePageVisible } from "@/hooks/usePageVisible";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useRenderTier } from "@/hooks/useRenderTier";
import { ButtonLink, Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { EASE } from "@/components/ui/Reveal";
import { CanvasErrorBoundary, CanvasLoader } from "@/components/three/CanvasShell";
import { TapeIllustration } from "@/components/three/TapeIllustration";
import { useHeroScroll } from "./useHeroScroll";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

const AUTOPLAY_MS = 6500;

export function Hero() {
  const { t } = useI18n();
  const { requestQuote } = useInquiry();
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const caps = useRenderTier();
  const inView = useInView(sectionRef);
  const visible = usePageVisible();
  const progressRef = useHeroScroll(sectionRef, reduced);

  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 30 }, [Fade()]);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPause, setHoverPause] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [lost, setLost] = useState(false);

  const slides = t.hero.slides;
  const variant = heroSlides[index]?.variant ?? "transparent";

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setIndex(embla.selectedScrollSnap());
    embla.on("select", onSelect);
    // Any drag/swipe counts as user interaction → stop autoplay for this visit.
    const onPointer = () => setUserPaused(true);
    embla.on("pointerDown", onPointer);
    return () => {
      embla.off("select", onSelect);
      embla.off("pointerDown", onPointer);
    };
  }, [embla]);

  // Autoplay only when: motion allowed, hero visible, tab visible, not paused.
  const autoplay = !reduced && !userPaused && !hoverPause && inView && visible;
  useEffect(() => {
    if (!autoplay || !embla) return;
    const id = window.setTimeout(() => embla.scrollNext(), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplay, embla, index]);

  const go = useCallback(
    (dir: "prev" | "next" | number) => {
      if (!embla) return;
      setUserPaused(true);
      if (dir === "prev") embla.scrollPrev();
      else if (dir === "next") embla.scrollNext();
      else embla.scrollTo(dir);
    },
    [embla],
  );

  const onLost = useCallback(() => setLost(true), []);
  const onReady = useCallback(() => setSceneReady(true), []);

  const tier = caps?.tier ?? "none";
  const use3d = caps !== null && tier !== "none" && !lost;

  const fallbackVisual = (
    <div className="absolute inset-0 grid place-items-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={variant}
          initial={{ opacity: 0, rotate: -8, scale: 0.94 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 8, scale: 0.96 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="w-[78%] max-w-[520px]"
        >
          <TapeIllustration variant={variant} title={t.three.fallbackAlt} className="h-auto w-full" />
        </motion.div>
      </AnimatePresence>
    </div>
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={t.hero.carouselLabel}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[calc(var(--header-h)+env(safe-area-inset-top))]"
      onMouseEnter={() => setHoverPause(true)}
      onMouseLeave={() => setHoverPause(false)}
      onFocusCapture={() => setHoverPause(true)}
      onBlurCapture={() => setHoverPause(false)}
    >
      {/* Atmosphere: spotlight, hairline grid, grain */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_72%_40%,var(--spot),transparent_70%)]" />
        <div className="hairline-grid absolute inset-0 [mask-image:radial-gradient(70%_60%_at_60%_40%,black,transparent_75%)] opacity-60" />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="absolute top-[22%] right-[6%] h-[1px] w-[38%] bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-x grid flex-1 grid-cols-1 items-center gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-4 lg:py-10">
        {/* Visual — first on mobile so the product is the hero */}
        <div className="relative order-1 mx-auto aspect-square w-full max-w-[420px] md:max-w-[min(480px,46svh)] lg:order-2 lg:aspect-auto lg:h-[min(76vh,760px)] lg:max-w-none">
          {use3d ? (
            <CanvasErrorBoundary fallback={fallbackVisual}>
              {!sceneReady && <CanvasLoader label={t.three.loading} />}
              <div className={clsx("absolute inset-0 transition-opacity duration-1000", sceneReady ? "opacity-100" : "opacity-0")}>
                <HeroScene
                  variant={variant}
                  progressRef={progressRef}
                  tier={tier === "high" ? "high" : "low"}
                  reducedMotion={reduced}
                  active={inView && visible}
                  label={t.three.canvasLabel}
                  onContextLost={onLost}
                  onReady={onReady}
                />
              </div>
            </CanvasErrorBoundary>
          ) : caps ? (
            fallbackVisual
          ) : (
            <CanvasLoader label={t.three.loading} />
          )}
          {/* Variant caption */}
          <div className="pointer-events-none absolute bottom-[6%] left-1/2 -translate-x-1/2 lg:bottom-[8%]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.4 }}
                className="rounded-full border border-line bg-[var(--glass)] px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.2em] whitespace-nowrap text-muted uppercase backdrop-blur-md"
              >
                {slides[index]?.eyebrow}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Copy */}
        <div className="order-2 min-w-0 lg:order-1">
          <div ref={emblaRef} className="overflow-hidden" aria-live={autoplay ? "off" : "polite"}>
            <div className="flex touch-pan-y">
              {slides.map((s, i) => (
                <div
                  key={i}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={format(t.hero.slideLabel, { n: i + 1, total: slides.length })}
                  aria-hidden={i !== index}
                  className="min-w-0 flex-[0_0_100%]"
                >
                  <SlideCopy slide={s} active={i === index} first={i === 0} />
                </div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9, ease: EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <ButtonLink href="#products" size="lg">
              {t.hero.ctaPrimary}
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </ButtonLink>
            <Button variant="secondary" size="lg" onClick={() => requestQuote(heroSlides[index]?.productId)}>
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>

          {/* Carousel controls */}
          <div className="mt-10 flex items-center gap-4 lg:mt-14">
            <div className="flex items-center gap-1">
              <IconButton label={t.hero.prev} onClick={() => go("prev")} className="border border-line">
                <ChevronLeft aria-hidden className="size-4" />
              </IconButton>
              <IconButton label={t.hero.next} onClick={() => go("next")} className="border border-line">
                <ChevronRight aria-hidden className="size-4" />
              </IconButton>
            </div>
            <div className="flex flex-1 items-center gap-2" role="group" aria-label={t.hero.carouselLabel}>
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={format(t.hero.slideLabel, { n: i + 1, total: slides.length })}
                  aria-current={i === index ? "true" : undefined}
                  className="group relative flex h-11 flex-1 items-center"
                >
                  <span className="relative block h-[2px] w-full overflow-hidden rounded-full bg-line-strong">
                    {i === index && (
                      <motion.span
                        key={`${index}-${autoplay}`}
                        className="absolute inset-y-0 left-0 bg-accent"
                        initial={{ width: autoplay ? "0%" : "100%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: autoplay ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
                      />
                    )}
                    {i < index && <span className="absolute inset-0 bg-text/40" />}
                  </span>
                </button>
              ))}
            </div>
            {!reduced && (
              <IconButton
                label={userPaused ? t.hero.play : t.hero.pause}
                pressed={!userPaused}
                onClick={() => setUserPaused((v) => !v)}
                className="border border-line"
              >
                {userPaused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
              </IconButton>
            )}
            <span className="hidden text-xs text-muted tabular-nums sm:inline">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>

      <a
        href="#products"
        className="mx-auto mb-[max(20px,env(safe-area-inset-bottom))] hidden items-center gap-2 text-xs tracking-[0.2em] text-muted uppercase hover:text-text lg:inline-flex"
      >
        <ArrowDown aria-hidden className="size-3.5 motion-safe:animate-bounce" />
        {t.hero.scroll}
      </a>
    </section>
  );
}

function SlideCopy({
  slide,
  active,
  first,
}: {
  slide: { eyebrow: string; title: string; accent: string; tail: string; description: string };
  active: boolean;
  first: boolean;
}) {
  const Heading = first ? "h1" : "p";
  const show = { opacity: 1, y: 0, filter: "blur(0px)" };
  const hide = { opacity: 0, y: 18, filter: "blur(6px)" };
  return (
    <div className="pr-1">
      <motion.p
        className="eyebrow flex items-center gap-3"
        initial={false}
        animate={active ? show : hide}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <span aria-hidden className="h-px w-8 bg-accent" />
        {slide.eyebrow}
      </motion.p>
      <Heading className="mt-5 text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]">
        <motion.span
          className="block"
          initial={false}
          animate={active ? show : hide}
          transition={{ duration: 0.8, delay: active ? 0.06 : 0, ease: EASE }}
        >
          {slide.title}
        </motion.span>
        <motion.span
          className="block font-serif font-normal text-accent-strong italic"
          initial={false}
          animate={active ? show : hide}
          transition={{ duration: 0.8, delay: active ? 0.14 : 0, ease: EASE }}
        >
          {slide.accent}
          {slide.tail && <span className="font-sans font-semibold text-text not-italic"> {slide.tail}</span>}
        </motion.span>
      </Heading>
      <motion.p
        className="mt-6 max-w-[34rem] text-base leading-relaxed text-muted sm:text-lg"
        initial={false}
        animate={active ? show : hide}
        transition={{ duration: 0.8, delay: active ? 0.22 : 0, ease: EASE }}
      >
        {slide.description}
      </motion.p>
    </div>
  );
}
