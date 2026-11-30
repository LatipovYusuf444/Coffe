"use client";

import { Suspense, useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { TapeVariant } from "@/lib/tape";
import { TapeRoll } from "./TapeRoll";
import { Studio } from "./Studio";
import { Ready } from "./Ready";

interface HeroSceneProps {
  variant: TapeVariant;
  /** 0..1 scroll progress through the hero, written by GSAP ScrollTrigger. */
  progressRef: RefObject<number>;
  tier: "low" | "high";
  reducedMotion: boolean;
  /** False when the hero is off-screen or the tab is hidden → render loop stops. */
  active: boolean;
  label: string;
  onContextLost: () => void;
  onReady?: () => void;
}

const BASE_ROTATION = new THREE.Euler(1.05, 0.0, -0.42);

function Rig({
  variant,
  progressRef,
  reducedMotion,
  quality,
}: Pick<HeroSceneProps, "variant" | "progressRef" | "reducedMotion"> & { quality: "low" | "high" }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef({ current: 0, target: 0 });
  const prevVariant = useRef(variant);
  const invalidate = useThree((s) => s.invalidate);

  // Each slide change adds a gentle half-turn so the model “presents” the new variant.
  useEffect(() => {
    if (prevVariant.current !== variant) {
      spin.current.target += reducedMotion ? 0 : Math.PI * 0.9;
      prevVariant.current = variant;
      invalidate();
    }
  }, [variant, reducedMotion, invalidate]);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const dt = Math.min(delta, 1 / 30);
    const p = progressRef.current ?? 0;
    const s = spin.current;
    s.current = THREE.MathUtils.damp(s.current, s.target, 3.2, dt);

    if (reducedMotion) {
      g.rotation.set(BASE_ROTATION.x, BASE_ROTATION.y, BASE_ROTATION.z);
      return;
    }
    const t = state.clock.elapsedTime;
    // Pointer parallax only on precise pointers (low tier = touch / small screens).
    const px = quality === "high" ? state.pointer.x : 0;
    const py = quality === "high" ? state.pointer.y : 0;
    // Idle roll + pointer parallax + scroll-driven tilt.
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, BASE_ROTATION.x - py * 0.12 + p * 0.5, 4, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, BASE_ROTATION.z + px * 0.18, 4, dt);
    g.rotation.y = BASE_ROTATION.y + t * 0.18 + s.current + p * 1.4;
    g.position.y = THREE.MathUtils.damp(g.position.y, Math.sin(t * 0.8) * 0.05 - p * 0.9, 6, dt);
    const scale = 1 - p * 0.18;
    g.scale.setScalar(THREE.MathUtils.damp(g.scale.x, scale, 6, dt));
  });

  return (
    <group ref={group} rotation={BASE_ROTATION}>
      <TapeRoll variant={variant} quality={quality} />
    </group>
  );
}

/** Scales the roll so it always fits the canvas, whatever its aspect ratio. */
function FitToView({ children }: { children: React.ReactNode }) {
  const viewport = useThree((s) => s.viewport);
  const s = Math.min(viewport.width, viewport.height) * 0.33;
  return (
    <group scale={s} position={[0, 0.06 * s, 0]}>
      {children}
    </group>
  );
}

function ContextLossWatcher({ onLost }: { onLost: () => void }) {
  const gl = useThree((s) => s.gl);
  useEffect(() => {
    const el = gl.domElement;
    const handler = (e: Event) => {
      e.preventDefault();
      onLost();
    };
    el.addEventListener("webglcontextlost", handler);
    return () => el.removeEventListener("webglcontextlost", handler);
  }, [gl, onLost]);
  return null;
}

export default function HeroScene({ variant, progressRef, tier, reducedMotion, active, label, onContextLost, onReady }: HeroSceneProps) {
  const maxDpr = tier === "high" ? 1.75 : 1.25;
  const [dpr, setDpr] = useState(maxDpr);
  const frameloop = !active ? "never" : reducedMotion ? "demand" : "always";

  return (
    <Canvas
      aria-label={label}
      role="img"
      frameloop={frameloop}
      dpr={dpr}
      camera={{ position: [0, 0, 5.2], fov: 32 }}
      gl={{ antialias: tier === "high", alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <ContextLossWatcher onLost={onContextLost} />
      {/* Drops resolution automatically when the frame rate can't keep up. */}
      <PerformanceMonitor flipflops={3} onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />
      <Suspense fallback={null}>
        <Studio shadows={false} />
        <FitToView>
          <Rig variant={variant} progressRef={progressRef} reducedMotion={reducedMotion} quality={tier} />
          <ContactShadows position={[0, -1.25, 0]} opacity={0.45} scale={4} blur={2.6} far={2} resolution={256} />
        </FitToView>
        <Ready onReady={onReady} />
      </Suspense>
    </Canvas>
  );
}
