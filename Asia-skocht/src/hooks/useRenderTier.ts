"use client";

import { useEffect, useState } from "react";
import { detectRenderTier, hasWebGL, type RenderTier } from "@/lib/device";

let cached: { tier: RenderTier; webgl: boolean } | null = null;

/** `null` until detected on the client (avoids hydration mismatches). */
export function useRenderTier() {
  const [value, setValue] = useState(cached);
  useEffect(() => {
    if (!cached) cached = { tier: detectRenderTier(), webgl: hasWebGL() };
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client capability detection
    setValue(cached);
  }, []);
  return value;
}
