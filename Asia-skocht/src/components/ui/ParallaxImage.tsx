"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import clsx from "clsx";
import { EASE } from "./Reveal";

/**
 * Editorial image with a curtain (clip-path) reveal on entry and a gentle
 * scroll parallax. Both are disabled for reduced-motion users.
 */
export function ParallaxImage({
  src,
  srcSm,
  alt,
  className,
  caption,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  strength = 40,
}: {
  src: string;
  srcSm?: string;
  alt: string;
  className?: string;
  caption?: string;
  sizes?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength]);

  return (
    <motion.figure
      ref={ref}
      className={clsx("relative overflow-hidden rounded-[24px] border border-line bg-[#141518]", className)}
      initial={reduce ? false : { clipPath: "inset(12% 12% 12% 12% round 24px)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.3, ease: EASE }}
    >
      <motion.div className="absolute -inset-y-[12%] inset-x-0" style={reduce ? undefined : { y }}>
        <picture>
          {srcSm && <source media="(max-width: 767px)" srcSet={srcSm} />}
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        </picture>
      </motion.div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
      {caption && (
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/40 px-3 py-1 text-[0.65rem] tracking-wide text-white/80 backdrop-blur">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
