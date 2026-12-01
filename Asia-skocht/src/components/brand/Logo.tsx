import clsx from "clsx";
import { logoColors, logoPaths } from "./logoPaths";

/**
 * Official Asia Scotch logo, rebuilt as crisp vector paths.
 * - "horizontal": roll mark + wordmark side by side (header, footer)
 * - "stacked": the original layout, mark above the wordmark
 * - "mark": roll only
 */
export function Logo({
  variant = "horizontal",
  className,
  title = "Asia Scotch",
  silhouette,
  decorative,
  hideMark,
}: {
  variant?: "horizontal" | "stacked" | "mark";
  className?: string;
  title?: string;
  /** Paint the whole logo in one colour (used for the 3D extrusion layers). */
  silhouette?: string;
  /** Hide from assistive tech (duplicate layers). */
  decorative?: boolean;
  /** Fade out the roll mark (the header swaps in a live 3D roll). */
  hideMark?: boolean;
}) {
  const fill = (c: string) => silhouette ?? c;
  const mark = (
    <>
      <path d={logoPaths.red} fill={fill(logoColors.red)} />
      <path d={logoPaths.white} fill={fill("#fff")} />
      <path d={logoPaths.black} fill={fill("#0b0b0c")} />
    </>
  );
  const text = <path d={logoPaths.text} fill={fill(logoColors.text)} />;
  const a11y = decorative
    ? ({ "aria-hidden": true, focusable: "false" } as const)
    : ({ role: "img", "aria-label": title } as const);

  if (variant === "mark") {
    return (
      <svg viewBox="50 56 156 92" className={className} {...a11y}>
        {mark}
      </svg>
    );
  }
  if (variant === "stacked") {
    return (
      <svg viewBox="0 52 256 152" className={className} {...a11y}>
        {mark}
        {text}
      </svg>
    );
  }
  // Horizontal lockup: mark (bbox 55–200 × 63.1–142) on the left, wordmark
  // (bbox 4–252 × 163.5–195.4) scaled ×1.435 and baseline-aligned with the tape band.
  return (
    <svg
      viewBox="0 0 521 79"
      className={clsx("overflow-visible", className)}
      {...a11y}
    >
      <g
        transform="translate(-55 -63.1)"
        style={{ opacity: hideMark ? 0 : 1, transition: "opacity 0.6s ease" }}
      >
        {mark}
      </g>
      <g transform="translate(165 30.2) scale(1.435) translate(-4 -163.49)">
        {text}
      </g>
    </svg>
  );
}
