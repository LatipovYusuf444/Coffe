/**
 * Decides how much 3D the current device should get.
 *  - "none": no WebGL, Save-Data on, or very weak hardware → static image
 *  - "low": phones / modest hardware → reduced DPR, no transmission
 *  - "high": desktops / capable devices
 */
export type RenderTier = "none" | "low" | "high";

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return false;
    (gl as WebGLRenderingContext)
      .getExtension("WEBGL_lose_context")
      ?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function detectRenderTier(): RenderTier {
  if (typeof window === "undefined") return "none";
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData) return "none";
  if (!hasWebGL()) return "none";
  const cores = nav.hardwareConcurrency ?? 4;
  const memory = nav.deviceMemory ?? 4;
  if (cores <= 2 || memory <= 1) return "none";
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = window.innerWidth < 768;
  if (coarse || small || cores <= 4 || memory <= 4) return "low";
  return "high";
}
