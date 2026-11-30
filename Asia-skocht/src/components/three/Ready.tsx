"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

/** Placed inside <Suspense> in a scene: fires after the first frame with content. */
export function Ready({ onReady }: { onReady?: () => void }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    invalidate();
    const id = requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
    return () => cancelAnimationFrame(id);
  }, [onReady, invalidate]);
  return null;
}
