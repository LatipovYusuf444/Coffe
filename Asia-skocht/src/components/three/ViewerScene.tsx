"use client";

import { Suspense, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { TapeVariant } from "@/lib/tape";
import { TapeRoll } from "./TapeRoll";
import { Studio } from "./Studio";
import { Ready } from "./Ready";

export interface ViewerHandle {
  reset: () => void;
  zoom: (factor: number) => void;
}

interface Props {
  variant: TapeVariant;
  autoRotate: boolean;
  tier: "low" | "high";
  active: boolean;
  label: string;
  onContextLost: () => void;
  handleRef?: Ref<ViewerHandle>;
  onReady?: () => void;
}

const MIN_DIST = 3.2;
const MAX_DIST = 8;
const START = new THREE.Vector3(2.6, 1.7, 3.8);

function Controls({ autoRotate, handleRef }: Pick<Props, "autoRotate" | "handleRef">) {
  const controls = useRef<OrbitControlsImpl>(null);
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);

  useImperativeHandle(handleRef, () => ({
    reset() {
      camera.position.copy(START);
      controls.current?.target.set(0, 0, 0);
      controls.current?.update();
      invalidate();
    },
    zoom(factor) {
      const c = controls.current;
      if (!c) return;
      const offset = camera.position.clone().sub(c.target);
      const len = THREE.MathUtils.clamp(offset.length() * factor, MIN_DIST, MAX_DIST);
      camera.position.copy(c.target).add(offset.setLength(len));
      c.update();
      invalidate();
    },
  }));

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.08}
      minDistance={MIN_DIST}
      maxDistance={MAX_DIST}
      minPolarAngle={0.25}
      maxPolarAngle={Math.PI - 0.25}
      autoRotate={autoRotate}
      autoRotateSpeed={1.4}
      rotateSpeed={0.7}
      zoomSpeed={0.8}
    />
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

export default function ViewerScene({ variant, autoRotate, tier, active, label, onContextLost, handleRef, onReady }: Props) {
  const maxDpr = tier === "high" ? 1.75 : 1.25;
  const [dpr, setDpr] = useState(maxDpr);
  // Damping + auto-rotate need continuous frames; otherwise render on demand.
  const frameloop = !active ? "never" : autoRotate ? "always" : "demand";

  return (
    <Canvas
      aria-label={label}
      role="img"
      frameloop={frameloop}
      dpr={dpr}
      camera={{ position: START.toArray(), fov: 32 }}
      gl={{ antialias: tier === "high", alpha: true }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
      style={{ touchAction: "none" }}
    >
      <ContextLossWatcher onLost={onContextLost} />
      <PerformanceMonitor flipflops={3} onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />
      <Suspense fallback={null}>
        <Studio shadowY={-0.72} />
        <group rotation={[0.25, 0, 0]}>
          <TapeRoll variant={variant} quality={tier} />
        </group>
        <Ready onReady={onReady} />
      </Suspense>
      <Controls autoRotate={autoRotate} handleRef={handleRef} />
    </Canvas>
  );
}
