"use client";

import { useEffect, useRef, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP ScrollTrigger is used only for this one scroll-linked timeline: it
 * writes hero scroll progress (0..1) into a ref that the 3D scene reads every
 * frame. Native scrolling is never hijacked.
 */
export function useHeroScroll(section: RefObject<HTMLElement | null>, disabled: boolean) {
  const progress = useRef(0);
  useEffect(() => {
    const el = section.current;
    if (!el || disabled) {
      progress.current = 0;
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom top",
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    return () => st.kill();
  }, [section, disabled]);
  return progress;
}
