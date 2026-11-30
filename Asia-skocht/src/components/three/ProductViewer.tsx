"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, Pause, Play, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import clsx from "clsx";
import { useI18n } from "@/components/providers/I18nProvider";
import { useInView } from "@/hooks/useInView";
import { usePageVisible } from "@/hooks/usePageVisible";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useRenderTier } from "@/hooks/useRenderTier";
import type { TapeVariant } from "@/lib/tape";
import { CanvasErrorBoundary, CanvasLoader } from "./CanvasShell";
import { TapeIllustration } from "./TapeIllustration";
import type { ViewerHandle } from "./ViewerScene";
import { IconButton } from "@/components/ui/IconButton";

const ViewerScene = dynamic(() => import("./ViewerScene"), { ssr: false });

interface Props {
  variant: TapeVariant;
  className?: string;
  /** Compact mode hides zoom buttons (used inside the product modal). */
  compact?: boolean;
}

export function ProductViewer({ variant, className, compact = false }: Props) {
  const { t } = useI18n();
  const wrap = useRef<HTMLDivElement>(null);
  const handle = useRef<ViewerHandle>(null);
  const nearViewport = useInView(wrap, { rootMargin: "300px", once: true });
  const inView = useInView(wrap);
  const visible = usePageVisible();
  const reduced = usePrefersReducedMotion();
  const caps = useRenderTier();

  const [autoRotate, setAutoRotate] = useState(true);
  const [optIn, setOptIn] = useState(false);
  const [lost, setLost] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [ready, setReady] = useState(false);

  const effectiveAutoRotate = autoRotate && !reduced;

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await wrap.current?.requestFullscreen();
    } catch {
      /* fullscreen not permitted — ignore */
    }
  }, []);

  const onLost = useCallback(() => setLost(true), []);
  const markReady = useCallback(() => setReady(true), []);

  const tier = caps?.tier ?? "none";
  const canRender = caps?.webgl && !lost && (tier !== "none" || optIn);
  const show3d = canRender && nearViewport;
  const fullscreenSupported = typeof document !== "undefined" && Boolean(document.fullscreenEnabled);

  const fallback = (
    <div className="absolute inset-0 grid place-items-center p-10">
      <TapeIllustration variant={variant} className="h-full max-h-[420px] w-auto" title={t.three.fallbackAlt} />
    </div>
  );

  return (
    <div
      ref={wrap}
      className={clsx(
        "relative isolate overflow-hidden rounded-[28px] border border-line bg-surface",
        fullscreen && "rounded-none",
        className,
      )}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_50%_42%,var(--spot),transparent_70%)]" />

      {show3d ? (
        <CanvasErrorBoundary fallback={fallback}>
          {!ready && <CanvasLoader label={t.three.loading} />}
          <div className={clsx("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
            <ViewerScene
              variant={variant}
              autoRotate={effectiveAutoRotate}
              tier={tier === "high" ? "high" : "low"}
              active={(inView || fullscreen) && visible}
              label={t.three.canvasLabel}
              onContextLost={onLost}
              handleRef={handle}
              onReady={markReady}
            />
          </div>
        </CanvasErrorBoundary>
      ) : (
        fallback
      )}

      {/* Status messages for fallbacks */}
      {caps && !show3d && (
        <div className="absolute inset-x-4 bottom-4 flex flex-col items-center gap-3 text-center">
          {caps.webgl && tier === "none" && !lost && !optIn ? (
            <>
              <p className="text-xs text-muted">{t.viewer.staticNote}</p>
              <button
                type="button"
                onClick={() => setOptIn(true)}
                className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium hover:border-accent"
              >
                {t.viewer.load}
              </button>
            </>
          ) : (
            <p className="text-xs text-muted" role="status">
              {lost ? t.three.contextLost : t.three.unsupported}
            </p>
          )}
        </div>
      )}

      {show3d && (
        <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4 sm:bottom-4">
          <p className={clsx("hidden max-w-[46ch] text-xs text-muted md:block", compact && "md:hidden")}>{t.viewer.hint}</p>
          <div className="ml-auto flex items-center gap-1.5 rounded-full border border-line bg-[var(--glass)] p-1.5 backdrop-blur-md">
            {!reduced && (
              <IconButton
                label={autoRotate ? t.viewer.autoRotateOff : t.viewer.autoRotateOn}
                pressed={autoRotate}
                onClick={() => setAutoRotate((v) => !v)}
              >
                {autoRotate ? <Pause className="size-4" /> : <Play className="size-4" />}
              </IconButton>
            )}
            {!compact && (
              <>
                <IconButton label={t.viewer.zoomIn} onClick={() => handle.current?.zoom(0.85)}>
                  <ZoomIn className="size-4" />
                </IconButton>
                <IconButton label={t.viewer.zoomOut} onClick={() => handle.current?.zoom(1.18)}>
                  <ZoomOut className="size-4" />
                </IconButton>
              </>
            )}
            <IconButton label={t.viewer.reset} onClick={() => handle.current?.reset()}>
              <RotateCcw className="size-4" />
            </IconButton>
            {fullscreenSupported && (
              <IconButton label={fullscreen ? t.viewer.exitFullscreen : t.viewer.fullscreen} onClick={toggleFullscreen}>
                {fullscreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
              </IconButton>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

