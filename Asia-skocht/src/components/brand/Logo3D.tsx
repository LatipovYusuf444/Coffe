"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Float,
  Lightformer,
  useGLTF,
} from "@react-three/drei";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { useInView } from "@/hooks/useInView";
import { usePageVisible } from "@/hooks/usePageVisible";
import { useRenderTier } from "@/hooks/useRenderTier";
import { CanvasErrorBoundary } from "@/components/three/CanvasShell";
import { Logo } from "./Logo";

const MODEL = "/models/asia-scotch-logo.glb";

function Model({ reduced }: { reduced: boolean }) {
  const { scene } = useGLTF(MODEL);
  const group = useRef<THREE.Group>(null);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true;
    });
    invalidate();
  }, [scene, invalidate]);

  // Gentle idle sway + pointer tilt; static for reduced motion.
  useFrame((state, delta) => {
    const g = group.current;
    if (!g || reduced) return;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 1 / 30);
    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      Math.sin(t * 0.5) * 0.35 + state.pointer.x * 0.35,
      4,
      dt,
    );
    g.rotation.x = THREE.MathUtils.damp(
      g.rotation.x,
      -0.12 - state.pointer.y * 0.18,
      4,
      dt,
    );
  });

  return (
    <group ref={group} rotation={[-0.12, 0, 0]}>
      <primitive object={scene} />
    </group>
  );
}

function LightRig() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 3, 4]} intensity={1.8} castShadow />
      <directionalLight position={[-3, 1, 2]} intensity={0.6} color="#ffe3c4" />
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.5}
          position={[0, 3, 4]}
          scale={[8, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3}
          color="#ffd6d2"
          position={[-4, 0, 2]}
          rotation-y={Math.PI / 2}
          scale={[6, 0.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[4, -1, 1]}
          rotation-y={-Math.PI / 2}
          scale={[6, 1, 1]}
        />
      </Environment>
    </>
  );
}

/** Interactive 3D version of the logo. Falls back to the flat vector logo without WebGL. */
export function Logo3D({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { rootMargin: "300px", once: true });
  const inView = useInView(ref);
  const visible = usePageVisible();
  const reduced = usePrefersReducedMotion();
  const caps = useRenderTier();
  const [lost, setLost] = useState(false);

  const fallback = <Logo variant="stacked" className="h-auto w-[78%]" />;
  const canRender = caps?.webgl && caps.tier !== "none" && !lost && near;

  return (
    <div ref={ref} className={className}>
      {canRender ? (
        <CanvasErrorBoundary
          fallback={
            <div className="grid h-full place-items-center">{fallback}</div>
          }
        >
          <Canvas
            aria-label="Asia Scotch 3D logo"
            role="img"
            frameloop={inView && visible && !reduced ? "always" : "demand"}
            dpr={[1, caps?.tier === "high" ? 1.75 : 1.25]}
            camera={{ position: [0, 0, 3.1], fov: 32 }}
            gl={{ antialias: true, alpha: true }}
            shadows
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.domElement.addEventListener("webglcontextlost", (e) => {
                e.preventDefault();
                setLost(true);
              });
            }}
          >
            <LightRig />
            <Suspense fallback={null}>
              <Float
                speed={reduced ? 0 : 1.4}
                rotationIntensity={0}
                floatIntensity={reduced ? 0 : 0.6}
              >
                <Model reduced={reduced} />
              </Float>
            </Suspense>
            <ContactShadows
              position={[0, -0.75, 0]}
              opacity={0.35}
              scale={4}
              blur={2.4}
              far={1.5}
              resolution={256}
            />
          </Canvas>
        </CanvasErrorBoundary>
      ) : (
        <div className="grid h-full place-items-center">{fallback}</div>
      )}
    </div>
  );
}
