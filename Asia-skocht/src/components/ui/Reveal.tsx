"use client";

import { motion, type HTMLMotionProps, type Variants } from "motion/react";

/**
 * Motion system — one place for reveal timings so every section feels coherent.
 * Reduced motion is handled globally by <MotionConfig reducedMotion="user">.
 */
export const EASE = [0.16, 1, 0.3, 1] as const;

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export const staggerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

type Props = HTMLMotionProps<"div"> & { delay?: number; stagger?: boolean };

export function Reveal({ delay = 0, stagger = false, children, ...rest }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={stagger ? staggerVariants : revealVariants}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, ...rest }: HTMLMotionProps<"div">) {
  return (
    <motion.div variants={revealVariants} {...rest}>
      {children}
    </motion.div>
  );
}
