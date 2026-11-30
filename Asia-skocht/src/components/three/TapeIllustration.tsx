import { useId } from "react";
import { tapeLooks, type TapeVariant } from "@/lib/tape";

export type IllustrationView = "angle" | "front" | "side";

interface Props {
  variant: TapeVariant;
  view?: IllustrationView;
  className?: string;
  /** Accessible name. Omit for decorative usage. */
  title?: string;
}

/**
 * Vector illustration of a tape roll. Used for product cards, galleries and as
 * the static fallback for every 3D canvas — so there is never a broken image.
 * Swap for real product photography via `Product.images` when available.
 */
export function TapeIllustration({ variant, view = "angle", className, title }: Props) {
  const uid = useId().replace(/:/g, "");
  const look = tapeLooks[variant];
  const id = (n: string) => `${n}-${uid}`;
  const translucent = look.transmission > 0;
  const bodyOpacity = translucent ? 0.82 : 1;

  const a11y = title ? { role: "img" as const, "aria-label": title } : { "aria-hidden": true as const };

  const defs = (
    <defs>
      <linearGradient id={id("body")} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={look.color} stopOpacity={bodyOpacity} />
        <stop offset="0.18" stopColor="#ffffff" stopOpacity={translucent ? 0.75 : 0.35} />
        <stop offset="0.34" stopColor={look.color} stopOpacity={bodyOpacity} />
        <stop offset="1" stopColor={look.ring} stopOpacity={bodyOpacity} />
      </linearGradient>
      <radialGradient id={id("face")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.6" stopColor={look.side} />
        <stop offset="0.85" stopColor={look.color} />
        <stop offset="1" stopColor={look.ring} />
      </radialGradient>
      <linearGradient id={id("core")} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c9a072" />
        <stop offset="1" stopColor="#8d6740" />
      </linearGradient>
      <linearGradient id={id("hole")} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#3b2a19" />
        <stop offset="1" stopColor="#7b5a37" />
      </linearGradient>
      <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#000" stopOpacity="0.35" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <pattern id={id("print")} width="60" height="300" patternUnits="userSpaceOnUse">
        <rect width="60" height="300" fill="#ece8e0" />
        <rect x="14" y="70" width="10" height="110" fill="#b38b51" />
        <rect x="30" y="70" width="16" height="160" fill="#1e2024" />
      </pattern>
    </defs>
  );

  const rings = (cx: number, cy: number, rx: number, ry: number, inner: number) =>
    Array.from({ length: 9 }, (_, i) => {
      const k = inner + ((1 - inner) * (i + 1)) / 10;
      return (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={rx * k}
          ry={ry * k}
          fill="none"
          stroke={look.ring}
          strokeOpacity={0.22 + (i % 3) * 0.06}
          strokeWidth={1}
        />
      );
    });

  if (view === "front") {
    return (
      <svg viewBox="0 0 400 400" className={className} {...a11y}>
        {title && <title>{title}</title>}
        {defs}
        <ellipse cx="200" cy="370" rx="130" ry="14" fill={`url(#${id("shadow")})`} />
        <circle cx="200" cy="200" r="160" fill={`url(#${id("face")})`} />
        {rings(200, 200, 160, 160, 0.7)}
        <circle cx="200" cy="200" r="113" fill={`url(#${id("core")})`} />
        <circle cx="200" cy="200" r="101" fill={`url(#${id("hole")})`} />
        <circle cx="200" cy="200" r="159" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="2" />
      </svg>
    );
  }

  if (view === "side") {
    return (
      <svg viewBox="0 0 400 400" className={className} {...a11y}>
        {title && <title>{title}</title>}
        {defs}
        <ellipse cx="200" cy="350" rx="150" ry="14" fill={`url(#${id("shadow")})`} />
        <rect x="70" y="60" width="260" height="280" rx="10" fill={look.printed ? `url(#${id("print")})` : `url(#${id("body")})`} />
        <rect x="70" y="60" width="260" height="280" rx="10" fill={`url(#${id("body")})`} opacity={look.printed ? 0.25 : 0} />
        <rect x="70" y="60" width="260" height="6" rx="3" fill="#fff" opacity="0.5" />
        <path d="M70 300 C 120 300 150 330 150 372 L 70 372 Z" fill={look.color} opacity={translucent ? 0.5 : 0.85} />
      </svg>
    );
  }

  // Angled 3/4 view
  const body = "M150 55 L250 55 A86 145 0 0 1 250 345 L150 345 Z";
  return (
    <svg viewBox="0 0 400 400" className={className} {...a11y}>
      {title && <title>{title}</title>}
      {defs}
      <clipPath id={id("clip")}>
        <path d={body} />
      </clipPath>
      <ellipse cx="215" cy="360" rx="150" ry="16" fill={`url(#${id("shadow")})`} />
      <path d={body} fill={look.printed ? `url(#${id("print")})` : `url(#${id("body")})`} />
      {look.printed && <path d={body} fill={`url(#${id("body")})`} opacity="0.3" />}
      <g clipPath={`url(#${id("clip")})`}>
        <path d="M240 345 C 290 345 320 360 330 392 L 250 392 Z" fill={look.color} opacity={translucent ? 0.55 : 0.9} />
      </g>
      <ellipse cx="150" cy="200" rx="86" ry="145" fill={`url(#${id("face")})`} />
      {rings(150, 200, 86, 145, 0.7)}
      <ellipse cx="150" cy="200" rx="61" ry="103" fill={`url(#${id("core")})`} />
      <ellipse cx="150" cy="200" rx="54" ry="92" fill={`url(#${id("hole")})`} />
      <ellipse cx="150" cy="200" rx="85" ry="144" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" />
    </svg>
  );
}
