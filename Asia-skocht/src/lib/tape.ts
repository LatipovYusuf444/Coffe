/**
 * Visual definition of each tape variant. Shared by the 3D materials and the
 * 2D SVG illustrations so both always match.
 */
export const tapeVariants = [
  "transparent",
  "brown",
  "white",
  "printed",
] as const;
export type TapeVariant = (typeof tapeVariants)[number];

export interface TapeLook {
  /** Base colour of the film body. */
  color: string;
  /** Colour of the visible roll side (layer rings). */
  side: string;
  /** Darker ring lines on the side face. */
  ring: string;
  /** 0 = opaque, 1 = fully transmissive (glass-like). */
  transmission: number;
  roughness: number;
  clearcoat: number;
  /** Whether the outer wrap shows a printed pattern. */
  printed: boolean;
  /** Swatch for UI chips. */
  swatch: string;
}

export const tapeLooks: Record<TapeVariant, TapeLook> = {
  transparent: {
    color: "#efe2bf",
    side: "#d9c38f",
    ring: "#b69a5d",
    transmission: 0.62,
    roughness: 0.16,
    clearcoat: 1,
    printed: false,
    swatch: "linear-gradient(135deg,#f4ead2,#d8c79a)",
  },
  brown: {
    color: "#8a5626",
    side: "#7a4a1f",
    ring: "#5c3613",
    transmission: 0,
    roughness: 0.34,
    clearcoat: 0.7,
    printed: false,
    swatch: "linear-gradient(135deg,#a8703a,#6b4019)",
  },
  white: {
    color: "#ece8e0",
    side: "#e2ddd2",
    ring: "#c4bdae",
    transmission: 0,
    roughness: 0.42,
    clearcoat: 0.45,
    printed: false,
    swatch: "linear-gradient(135deg,#ffffff,#d9d4c9)",
  },
  printed: {
    color: "#ece8e0",
    side: "#ddd6c8",
    ring: "#bdb4a2",
    transmission: 0,
    roughness: 0.4,
    clearcoat: 0.55,
    printed: true,
    swatch: "repeating-linear-gradient(135deg,#ece8e0 0 6px,#db1616 6px 9px)",
  },
};
