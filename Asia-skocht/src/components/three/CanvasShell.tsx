"use client";

import { Component, type ReactNode } from "react";

/** Catches any WebGL / three.js runtime error and renders the static fallback instead. */
export class CanvasErrorBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    if (process.env.NODE_ENV !== "production") console.warn("[3D] falling back to static image:", error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function CanvasLoader({ label }: { label: string }) {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="skeleton block size-40 rounded-full opacity-60 sm:size-56" />
        <span className="text-xs tracking-wide text-muted">{label}</span>
      </div>
    </div>
  );
}
