"use client";

import clsx from "clsx";
import { motion } from "motion/react";
import { EASE, Reveal } from "./Reveal";

interface Props {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  children?: React.ReactNode;
}

/** Section title with a line-by-line word rise (masked), shared across the page. */
export function SectionHeading({ id, eyebrow, title, description, align = "left", className, children }: Props) {
  const words = title.split(" ");
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <Reveal>
        <p className={clsx("eyebrow flex items-center gap-3", align === "center" && "justify-center")}>
          <span aria-hidden className={clsx("h-px w-8 bg-accent", align === "center" && "hidden")} />
          {eyebrow}
        </p>
      </Reveal>
      <motion.h2
        id={id}
        className="mt-5 text-[2.1rem] leading-[1.08] font-semibold sm:text-5xl lg:text-[3.6rem]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06 } } }}
      >
        {words.map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                className="inline-block"
                variants={{ hidden: { y: "105%" }, show: { y: 0, transition: { duration: 0.9, ease: EASE } } }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </span>
        ))}
      </motion.h2>
      {description && (
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
