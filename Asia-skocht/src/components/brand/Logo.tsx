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
}: {
  variant?: "horizontal" | "stacked" | "mark";
  className?: string;
  title?: string;
}) {
  const mark = (
    <>
      <path d={logoPaths.red} fill={logoColors.red} />
      <path d={logoPaths.white} fill="#fff" />
      <path d={logoPaths.black} fill="#0b0b0c" />
    </>
  );
  const text = <path d={logoPaths.text} fill={logoColors.text} />;

  if (variant === "mark") {
    return (
      <svg viewBox="50 56 156 92" className={className} role="img" aria-label={title}>
        {mark}
      </svg>
    );
  }
  if (variant === "stacked") {
    return (
      <svg viewBox="0 52 256 152" className={className} role="img" aria-label={title}>
        {mark}
        {text}
      </svg>
    );
  }
  // Horizontal lockup: mark (bbox 55–200 × 63.1–142) on the left, wordmark
  // (bbox 4–252 × 163.5–195.4) scaled ×1.435 and baseline-aligned with the tape band.
  return (
    <svg viewBox="0 0 521 79" className={clsx("overflow-visible", className)} role="img" aria-label={title}>
      <g transform="translate(-55 -63.1)">{mark}</g>
      <g transform="translate(165 30.2) scale(1.435) translate(-4 -163.49)">{text}</g>
    </svg>
  );
}
