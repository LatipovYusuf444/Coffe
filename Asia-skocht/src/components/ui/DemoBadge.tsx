import { Info } from "lucide-react";
import clsx from "clsx";

/** Small, honest marker for placeholder / unverified content. */
export function DemoNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={clsx("inline-flex items-start gap-2 text-xs leading-relaxed text-muted", className)}>
      <Info aria-hidden className="mt-px size-3.5 shrink-0 text-accent-strong" />
      <span>{children}</span>
    </p>
  );
}
