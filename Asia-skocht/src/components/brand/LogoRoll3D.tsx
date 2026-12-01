"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/**
 * The Asia Scotch roll mark as a real 3D tape roll: brand-red tape with the
 * wordmark printed on it, a white cardboard core and a dark centre (like the
 * logo), and a strip of tape pulled out to the left. The roll spins as if the
 * tape were being unwound, sways gently and tilts towards the pointer.
 * Proportions follow the logo: tape Ø 1 → core 0.62 → hole 0.49.
 */
const R = {
  outer: 1,
  core: 0.62,
  hole: 0.49,
  width: 0.62,
  tail: 1.55,
} as const;
const RED = "#d41920";

function printedTexture() {
  const w = 2048;
  const h = 200;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, "#b8121a");
  g.addColorStop(0.5, RED);
  g.addColorStop(1, "#b8121a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = "#ffffff";
  ctx.font = "italic 700 104px Arial, Helvetica, sans-serif";
  ctx.textBaseline = "middle";
  const reps = 4;
  for (let i = 0; i < reps; i++) {
    const x = (w / reps) * i + 70;
    // Small roll mark before each wordmark.
    ctx.beginPath();
    ctx.arc(x + 34, h / 2, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.arc(x + 36, h / 2 + 2, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillText("Asia Scotch", x + 88, h / 2 + 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

/** Wound layers on the side of the roll: fine concentric rings, red. */
function sideTexture() {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = RED;
  ctx.fillRect(0, 0, s, s);
  let seed = 11;
  const rand = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  for (let r = (R.core / R.outer) * (s / 2); r < s / 2; r += 1.3) {
    ctx.strokeStyle = `rgba(${rand() > 0.5 ? "255,255,255" : "60,0,0"},${0.04 + rand() * 0.08})`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Maps the planar ring UVs to the square side texture. */
function ringGeometry(inner: number, outer: number) {
  const geo = new THREE.RingGeometry(inner, outer, 96, 1);
  const pos = geo.attributes.position!;
  const uv = geo.attributes.uv!;
  for (let i = 0; i < pos.count; i++)
    uv.setXY(
      i,
      pos.getX(i) / (2 * outer) + 0.5,
      pos.getY(i) / (2 * outer) + 0.5,
    );
  return geo;
}

function Roll({ reduced }: { reduced: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const sway = useRef<THREE.Group>(null);
  const tailMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const invalidate = useThree((s) => s.invalidate);

  const { printed, tailTex, side, ring, coreRing } = useMemo(() => {
    const printed = printedTexture();
    const tailTex = printed.clone();
    tailTex.wrapS = THREE.RepeatWrapping;
    tailTex.repeat.set(R.tail / (2 * Math.PI * R.outer), 1);
    tailTex.needsUpdate = true;
    return {
      printed,
      tailTex,
      side: sideTexture(),
      ring: ringGeometry(R.core, R.outer),
      coreRing: ringGeometry(R.hole, R.core),
    };
  }, []);
  useEffect(() => {
    invalidate();
    return () => {
      printed.dispose();
      tailTex.dispose();
      side.dispose();
      ring.dispose();
      coreRing.dispose();
    };
  }, [printed, tailTex, side, ring, coreRing, invalidate]);

  useFrame((state, delta) => {
    if (reduced) return;
    const dt = Math.min(delta, 1 / 30);
    const t = state.clock.elapsedTime;
    const speed = 0.9; // rad/s
    // Unwinding: the bottom of the roll moves left, so the tail slides left too.
    if (spin.current) spin.current.rotation.z -= speed * dt;
    const map = tailMat.current?.map;
    if (map) map.offset.x += (speed * R.outer * dt) / (2 * Math.PI * R.outer);
    if (sway.current) {
      sway.current.rotation.y = THREE.MathUtils.damp(
        sway.current.rotation.y,
        -0.26 + Math.sin(t * 0.6) * 0.16 + state.pointer.x * 0.3,
        4,
        dt,
      );
      sway.current.rotation.x = THREE.MathUtils.damp(
        sway.current.rotation.x,
        0.38 + Math.sin(t * 0.45) * 0.05 - state.pointer.y * 0.2,
        4,
        dt,
      );
    }
  });

  const half = R.width / 2;
  const tapeMat = {
    roughness: 0.32,
    clearcoat: 0.8,
    clearcoatRoughness: 0.25,
  } as const;

  return (
    <group ref={sway} rotation={[0.38, -0.26, 0]}>
      <group ref={spin}>
        {/* Printed outer surface of the tape */}
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[R.outer, R.outer, R.width, 128, 1, true]} />
          <meshPhysicalMaterial map={printed} {...tapeMat} />
        </mesh>
        {/* Sides: wound layers */}
        <mesh geometry={ring} position-z={half}>
          <meshPhysicalMaterial map={side} {...tapeMat} />
        </mesh>
        <mesh geometry={ring} position-z={-half} rotation-y={Math.PI}>
          <meshPhysicalMaterial map={side} {...tapeMat} />
        </mesh>
        {/* White cardboard core, a touch wider than the tape */}
        <mesh geometry={coreRing} position-z={half + 0.012}>
          <meshStandardMaterial color="#f6f3ee" roughness={0.85} />
        </mesh>
        <mesh
          geometry={coreRing}
          position-z={-half - 0.012}
          rotation-y={Math.PI}
        >
          <meshStandardMaterial color="#f6f3ee" roughness={0.85} />
        </mesh>
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry
            args={[R.hole, R.hole, R.width + 0.024, 64, 1, true]}
          />
          <meshStandardMaterial
            color="#2a2a2d"
            roughness={0.9}
            side={THREE.BackSide}
          />
        </mesh>
        <mesh rotation-x={Math.PI / 2}>
          <cylinderGeometry
            args={[R.core, R.core, R.width + 0.024, 64, 1, true]}
          />
          <meshStandardMaterial color="#f6f3ee" roughness={0.85} />
        </mesh>
        {/* Dark centre, as in the logo */}
        <mesh position-z={-half + 0.02}>
          <circleGeometry args={[R.hole, 48]} />
          <meshStandardMaterial color="#0b0b0c" roughness={0.6} />
        </mesh>
      </group>
      {/* Tape pulled out to the left from the bottom of the roll */}
      <mesh position={[-R.tail / 2, -R.outer + 0.006, 0]}>
        <boxGeometry args={[R.tail, 0.012, R.width]} />
        <meshPhysicalMaterial attach="material-0" color={RED} {...tapeMat} />
        <meshPhysicalMaterial attach="material-1" color={RED} {...tapeMat} />
        <meshPhysicalMaterial
          ref={tailMat}
          attach="material-2"
          map={tailTex}
          {...tapeMat}
        />
        <meshPhysicalMaterial
          attach="material-3"
          color="#9e0f15"
          {...tapeMat}
        />
        <meshPhysicalMaterial attach="material-4" color={RED} {...tapeMat} />
        <meshPhysicalMaterial attach="material-5" color={RED} {...tapeMat} />
      </mesh>
    </group>
  );
}

function FirstFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    done.current = true;
    requestAnimationFrame(onReady);
  });
  return null;
}

export default function LogoRoll3D({
  active,
  reduced,
  hiDpi,
  onReady,
  onLost,
}: {
  active: boolean;
  reduced: boolean;
  hiDpi: boolean;
  onReady: () => void;
  onLost: () => void;
}) {
  return (
    <Canvas
      aria-hidden
      frameloop={active && !reduced ? "always" : "demand"}
      dpr={[1, hiDpi ? 2.5 : 1.5]}
      camera={{ position: [0, 0, 6.2], fov: 26 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onLost();
        });
      }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[2.5, 3, 4]} intensity={2} />
      <directionalLight
        position={[-3, -1, 2]}
        intensity={0.5}
        color="#ffd6d2"
      />
      <Environment resolution={128} frames={1}>
        <Lightformer
          form="rect"
          intensity={3}
          position={[0, 3, 4]}
          scale={[8, 2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2}
          position={[-4, 0, 2]}
          rotation-y={Math.PI / 2}
          scale={[6, 0.6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#ffe9e6"
          position={[4, -1, 1]}
          rotation-y={-Math.PI / 2}
          scale={[6, 1, 1]}
        />
      </Environment>
      {/* Centre the roll + tail like the flat mark */}
      <group position={[0.55, 0.12, 0]}>
        <Roll reduced={reduced} />
      </group>
      <FirstFrame onReady={onReady} />
    </Canvas>
  );
}
