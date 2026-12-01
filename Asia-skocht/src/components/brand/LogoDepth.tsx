"use client";

import { useRef } from "react";
import clsx from "clsx";
import { Logo } from "./Logo";

/** Extrusion layers, front to back: lighter red near the face, deeper red behind. */
const LAYERS = ["#c41419", "#b81217", "#ab1015", "#9e0f13", "#920d11", "#860c0f", "#7b0b0e", "#700a0d", "#650a0c"];

/**
 * Header logo with real depth: the vector logo is stacked in CSS 3D space
 * (front face + extruded red layers), tilts gently with the pointer and
 * sways slowly at rest. Same layout box as the flat logo, so the header
 * does not move. Reduced motion keeps a still, slight tilt.
 */
export function LogoDepth({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(x * 22).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 26).toFixed(2)}deg`);
    el.dataset.active = "";
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.removeProperty("--ry");
    el.style.removeProperty("--rx");
    delete el.dataset.active;
  };

  return (
    <span
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={clsx("logo-depth relative inline-grid", className)}
    >
      <span className="logo-depth__body">
        {LAYERS.map((c, i) => (
          <span
            key={c}
            aria-hidden
            className={clsx("logo-depth__layer", i === LAYERS.length - 1 && "logo-depth__layer--back")}
            style={{ transform: `translateZ(${-(i + 1) * 0.7}px)` }}
          >
            <Logo silhouette={c} decorative className="h-full w-auto" />
          </span>
        ))}
        <span className="logo-depth__face">
          <Logo className="h-full w-auto" />
        </span>
      </span>
    </span>
  );
}
