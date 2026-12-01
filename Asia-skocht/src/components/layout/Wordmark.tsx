import clsx from "clsx";

/**
 * Typographic wordmark. This is NOT the official ASIA SCOTCH logo — replace with
 * the approved logo file (e.g. /public/images/brand/logo.svg) when supplied.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={clsx("inline-flex items-baseline gap-1.5 leading-none tracking-[0.18em] uppercase", className)}>
      <span className="font-extrabold">Asia</span>
      <span className="font-light text-accent-strong">Scotch</span>
    </span>
  );
}
