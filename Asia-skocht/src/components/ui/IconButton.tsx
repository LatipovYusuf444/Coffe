"use client";

import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface Props extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  label: string;
  pressed?: boolean;
  children: ReactNode;
  size?: "sm" | "md";
}

/** Square icon-only button with accessible name + native tooltip. */
export function IconButton({ label, pressed, children, className, size = "md", ...rest }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      className={clsx(
        "inline-grid shrink-0 place-items-center rounded-full text-text transition-colors duration-200 hover:bg-surface-2 hover:text-accent-strong disabled:opacity-40",
        size === "md" ? "size-10" : "size-9",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
