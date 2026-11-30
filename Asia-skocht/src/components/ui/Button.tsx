import clsx from "clsx";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group/btn relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-[-0.01em] whitespace-nowrap transition-[background-color,color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-contrast shadow-[0_8px_24px_-10px_var(--accent)] hover:shadow-[0_14px_34px_-12px_var(--accent)] hover:brightness-[1.06]",
  secondary: "border border-line-strong bg-transparent text-text hover:border-accent hover:text-accent-strong",
  ghost: "text-text hover:text-accent-strong",
};

const sizes: Record<Size, string> = {
  md: "px-5 text-sm",
  lg: "px-7 text-[0.95rem] min-h-13",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return clsx(base, variants[variant], sizes[size], className);
}

/** Subtle light sweep on hover for primary buttons (CSS only). */
function Sheen({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-white/25 opacity-0 transition-[transform,opacity] duration-700 group-hover/btn:translate-x-[300%] group-hover/btn:opacity-100 motion-reduce:hidden"
    />
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size; children: ReactNode }) {
  return (
    <button type="button" className={buttonClass(variant, size, className)} {...rest}>
      <Sheen show={variant === "primary"} />
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size; children: ReactNode }) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      <Sheen show={variant === "primary"} />
      {children}
    </a>
  );
}
