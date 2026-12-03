"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Fade from "embla-carousel-fade";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Package, Pause, Play, Truck } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInquiry } from "@/components/providers/InquiryProvider";
import { heroSlides } from "@/data/slides";
import { getProduct, imageUrl } from "@/data/products";
import { format } from "@/locales";
import { openProduct } from "@/lib/openProduct";
import { phoneHref, site } from "@/lib/site";
import { PhoneIcon } from "@/components/ui/CallButton";
import { useInView } from "@/hooks/useInView";
import { usePageVisible } from "@/hooks/usePageVisible";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { ButtonLink, Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { EASE } from "@/components/ui/Reveal";

const AUTOPLAY_MS = 6500;

export function Hero() {
  const { t, locale } = useI18n();
  const { requestQuote } = useInquiry();
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const inView = useInView(sectionRef);
  const visible = usePageVisible();

  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 30 }, [Fade()]);
  const [index, setIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hoverPause, setHoverPause] = useState(false);

  // Gentle scroll parallax for the photo card.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  const slides = t.hero.slides;
  const slide = heroSlides[index] ?? heroSlides[0]!;
  const product = getProduct(slide.productId);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setIndex(embla.selectedScrollSnap());
    const onPointer = () => setUserPaused(true);
    embla.on("select", onSelect);
    embla.on("pointerDown", onPointer);
    return () => {
      embla.off("select", onSelect);
      embla.off("pointerDown", onPointer);
    };
  }, [embla]);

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

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label={t.hero.carouselLabel}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-[calc(var(--header-h)+var(--announce-h)+env(safe-area-inset-top))]"
      onMouseEnter={() => setHoverPause(true)}
      onMouseLeave={() => setHoverPause(false)}
      onFocusCapture={() => setHoverPause(true)}
      onBlurCapture={() => setHoverPause(false)}
    >
      <h1 className="sr-only">{t.meta.h1}</h1>
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_72%_40%,var(--spot),transparent_70%)]" />
        <div className="hairline-grid absolute inset-0 [mask-image:radial-gradient(70%_60%_at_60%_40%,black,transparent_75%)] opacity-60" />
        <div className="grain absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="container-x grid flex-1 grid-cols-1 items-center gap-8 py-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] lg:gap-12 lg:py-10">
        {/* Photo banner */}
        <motion.div className="relative order-1 lg:order-2" style={reduced ? undefined : { y: cardY, scale: cardScale }}>
          {/* Soft coloured glow taken from the photo itself */}
          <AnimatePresence initial={false}>
            <motion.div
              key={`glow-${slide.image}`}
              aria-hidden
              className="absolute -inset-6 -z-10 opacity-60 blur-3xl saturate-150"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.2 }}
            >
              <Image src={imageUrl(slide.image, "sm")} alt="" fill sizes="200px" className="object-cover" />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => openProduct(slide.productId, slide.variantId)}
            aria-label={`${t.products.details}: ${product?.name[locale] ?? ""}`}
            className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#d9e2e5] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)] sm:aspect-[3/2] lg:rounded-[36px]"
          >
            <AnimatePresence initial={false}>
              <motion.div
                key={slide.image}
                className="absolute inset-0"
                initial={{ opacity: 0, clipPath: "inset(0% 0% 0% 100%)" }}
                animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.5 } }}
                transition={{ duration: 1.1, ease: EASE }}
              >
                {/* Ken Burns: slow push-in while the slide is shown */}
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.12 }}
                  animate={{ scale: reduced ? 1.04 : 1 }}
                  transition={{ duration: reduced ? 0 : AUTOPLAY_MS / 1000 + 1.5, ease: "linear" }}
                >
                  <Image
                    src={imageUrl(slide.image)}
                    alt={`${product?.name[locale] ?? ""}`}
                    fill
                    priority={index === 0}
                    sizes="(min-width: 1024px) 55vw, 100vw"
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

            {/* Info chip */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`chip-${index}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.6, delay: 0.35, ease: EASE }}
                className="absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/45 py-2.5 pr-4 pl-3 text-left text-white backdrop-blur-xl sm:bottom-6 sm:left-6"
              >
                <span className="grid size-9 place-items-center rounded-full bg-accent text-accent-contrast transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight aria-hidden className="size-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{product?.name[locale]}</span>
                  {product && product.variants.length > 1 && (
                    <span className="block text-xs text-white/70">
                      {format(t.products.variantsCount[product.variantKind], { n: product.variants.length })}
                    </span>
                  )}
                </span>
              </motion.span>
            </AnimatePresence>
            <span className="absolute top-4 right-4 rounded-full bg-white/85 px-3 py-1 text-[0.68rem] font-semibold tracking-[0.18em] text-[#17191c] uppercase sm:top-6 sm:right-6">
              Asia Scotch
            </span>
          </button>

          {/* Thumbnail rail (desktop) */}
          <div className="mt-4 hidden gap-3 lg:flex" role="group" aria-label={t.hero.carouselLabel}>
            {heroSlides.map((s, i) => (
              <button
                key={s.image}
                type="button"
                onClick={() => go(i)}
                aria-label={format(t.hero.slideLabel, { n: i + 1, total: heroSlides.length })}
                aria-current={i === index ? "true" : undefined}
                className={
                  "relative aspect-[3/2] flex-1 overflow-hidden rounded-xl border-2 transition-[opacity,border-color,transform] duration-500 " +
                  (i === index ? "border-accent" : "border-transparent opacity-55 hover:-translate-y-0.5 hover:opacity-100")
                }
              >
                <Image src={imageUrl(s.image, "sm")} alt="" fill sizes="120px" className="object-cover" />
              </button>
            ))}
          </div>
        </motion.div>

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
            <Button variant="secondary" size="lg" onClick={() => requestQuote(slide.productId)}>
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>
          {phoneHref && (
            <motion.a
              href={phoneHref}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="group mt-5 inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-text"
            >
              <PhoneIcon className="size-9 bg-accent/15 text-accent-strong" />
              <span>
                {t.hero.orCall} <span className="font-semibold text-text tabular-nums underline-offset-4 group-hover:underline">{site.contacts.phone}</span>
              </span>
            </motion.a>
          )}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease: EASE }}
            className="mt-5 flex flex-wrap gap-2"
          >
            {(
              [
                [Truck, t.hero.chipDelivery],
                [Package, t.hero.chipMin],
              ] as const
            ).map(([Icon, label]) => (
              <a
                key={label}
                href="#delivery"
                className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line bg-surface/60 px-3.5 text-xs font-semibold backdrop-blur transition-colors hover:border-accent"
              >
                <Icon aria-hidden className="size-3.5 text-accent-strong" />
                {label}
              </a>
            ))}
          </motion.div>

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
  // The page’s single <h1> is the brand line rendered in <Hero>; slide titles are visual.
  const Heading = first ? "h2" : "p";
  const show = { opacity: 1, y: 0, filter: "blur(0px)" };
  const hide = { opacity: 0, y: 18, filter: "blur(6px)" };
  return (
    <div className="pr-1">
      <motion.p className="eyebrow flex items-center gap-3" initial={false} animate={active ? show : hide} transition={{ duration: 0.7, ease: EASE }}>
        <span aria-hidden className="h-px w-8 bg-accent" />
        {slide.eyebrow}
      </motion.p>
      <Heading className="mt-5 text-[2.5rem] leading-[1.02] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[4.2rem] xl:text-[4.8rem]">
        <motion.span className="block" initial={false} animate={active ? show : hide} transition={{ duration: 0.8, delay: active ? 0.06 : 0, ease: EASE }}>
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
