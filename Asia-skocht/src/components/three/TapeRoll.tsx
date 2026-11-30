"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { tapeLooks, type TapeVariant } from "@/lib/tape";
import { ROLL, acquireTapeTextures, releaseTapeTextures } from "./textures";

interface TapeRollProps {
  variant: TapeVariant;
  /** "high" enables real transmission (refraction); "low" uses cheaper alpha. */
  quality?: "high" | "low";
  /** Seconds to blend between variants (0 = instant). */
  blend?: number;
}

/** Strip that peels off the roll: follows the surface, lifts away and curls slightly. */
function createTailGeometry() {
  const { rOuter: r, width: w } = ROLL;
  const pts: THREE.Vector3[] = [];
  const start = -0.25;
  const wrap = 0.55;
  const segs = 40;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const a = start + t * wrap;
    const lift = 0.004 + t * t * 0.035;
    pts.push(new THREE.Vector3(Math.cos(a) * (r + lift), 0, Math.sin(a) * (r + lift)));
  }
  const last = pts[pts.length - 1]!;
  const prev = pts[pts.length - 2]!;
  const dir = last.clone().sub(prev).normalize();
  const outward = new THREE.Vector3(last.x, 0, last.z).normalize();
  for (let i = 1; i <= 14; i++) {
    const t = i / 14;
    pts.push(last.clone().add(dir.clone().multiplyScalar(t * 0.34)).add(outward.clone().multiplyScalar(t * t * 0.08)));
  }
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  pts.forEach((p, i) => {
    const u = i / (pts.length - 1);
    positions.push(p.x, -w / 2, p.z, p.x, w / 2, p.z);
    uvs.push(u, 0, u, 1);
    if (i < pts.length - 1) {
      const a = i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/**
 * Procedural, physically-based packaging tape roll.
 * Replace with a GLB (see docs/3D-MODELS.md) when a production model exists.
 */
export function TapeRoll({ variant, quality = "high", blend = 0.6 }: TapeRollProps) {
  const invalidate = useThree((s) => s.invalidate);
  const textures = useMemo(() => acquireTapeTextures(), []);
  useEffect(() => () => releaseTapeTextures(), []);

  const geo = useMemo(() => {
    const { rInner, rCore, rOuter, width } = ROLL;
    return {
      outer: new THREE.CylinderGeometry(rOuter, rOuter, width, 160, 1, true),
      side: new THREE.RingGeometry(rCore, rOuter, 160, 1),
      coreInner: new THREE.CylinderGeometry(rInner, rInner, width, 96, 1, true),
      coreEdge: new THREE.RingGeometry(rInner, rCore, 96, 1),
      bevel: new THREE.TorusGeometry(rOuter - 0.004, 0.006, 8, 160),
      tail: createTailGeometry(),
    };
  }, []);

  const mats = useMemo(() => {
    const film = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      roughness: 0.3,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
      ior: 1.46,
      thickness: 0.35,
      side: THREE.DoubleSide,
    });
    const side = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      roughness: 0.32,
      clearcoat: 0.5,
      clearcoatRoughness: 0.3,
      ior: 1.46,
      thickness: 0.2,
      bumpScale: 0.6,
    });
    const card = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.92, metalness: 0, side: THREE.BackSide });
    const cardEdge = new THREE.MeshStandardMaterial({ color: "#9a7448", roughness: 0.95 });
    return { film, side, card, cardEdge };
  }, []);

  useEffect(
    () => () => {
      Object.values(geo).forEach((g) => g.dispose());
      Object.values(mats).forEach((m) => m.dispose());
    },
    [geo, mats],
  );

  // Static texture assignment (shared textures, so assigning is cheap).
  useLayoutEffect(() => {
    mats.side.map = textures.rings;
    mats.side.bumpMap = textures.rings;
    const card = textures.cardboard.clone();
    card.repeat.set(3, 1);
    card.needsUpdate = true;
    mats.card.map = card;
    mats.card.needsUpdate = true;
    if (!mats.film.map) {
      mats.film.map = textures.blank;
      mats.film.needsUpdate = true;
    }
    mats.side.needsUpdate = true;
    return () => card.dispose();
  }, [mats, textures]);

  // Configure transmission path once per quality level.
  useLayoutEffect(() => {
    const transparentMode = quality === "low";
    for (const m of [mats.film, mats.side]) {
      m.transparent = transparentMode;
      m.depthWrite = true;
      m.needsUpdate = true;
    }
  }, [mats, quality]);

  // Animated material blending between variants.
  const target = useRef(tapeLooks[variant]);
  const colorTarget = useMemo(() => new THREE.Color(), []);
  const sideTarget = useMemo(() => new THREE.Color(), []);
  const first = useRef(true);

  useEffect(() => {
    target.current = tapeLooks[variant];
    mats.film.map = tapeLooks[variant].printed ? textures.print : textures.blank;
    if (first.current || blend === 0) {
      first.current = false;
      applyLook(1);
    }
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant]);

  function applyLook(k: number) {
    const look = target.current;
    colorTarget.set(look.printed ? "#ffffff" : look.color);
    sideTarget.set(look.side);
    mats.film.color.lerp(colorTarget, k);
    mats.side.color.lerp(sideTarget, k);
    const lerp = (a: number, b: number) => a + (b - a) * k;
    mats.film.roughness = lerp(mats.film.roughness, look.roughness);
    mats.film.clearcoat = lerp(mats.film.clearcoat, look.clearcoat);
    mats.side.roughness = lerp(mats.side.roughness, look.roughness + 0.12);
    if (quality === "high") {
      mats.film.transmission = lerp(mats.film.transmission, look.transmission);
      mats.side.transmission = lerp(mats.side.transmission, look.transmission * 0.45);
      mats.film.opacity = mats.side.opacity = 1;
    } else {
      mats.film.transmission = mats.side.transmission = 0;
      mats.film.opacity = lerp(mats.film.opacity, look.transmission > 0 ? 0.78 : 1);
      mats.side.opacity = lerp(mats.side.opacity, look.transmission > 0 ? 0.9 : 1);
    }
  }

  useFrame((_, delta) => {
    if (blend <= 0) return;
    const look = target.current;
    const done =
      Math.abs(mats.film.roughness - look.roughness) < 0.002 &&
      Math.abs((quality === "high" ? mats.film.transmission : 0) - (quality === "high" ? look.transmission : 0)) < 0.002 &&
      mats.film.color.equals(colorTarget.set(look.printed ? "#ffffff" : look.color));
    if (done) return;
    applyLook(Math.min(1, delta / (blend / 4)));
    invalidate();
  });

  const half = ROLL.width / 2;
  return (
    <group>
      <mesh geometry={geo.outer} material={mats.film} castShadow />
      <mesh geometry={geo.tail} material={mats.film} castShadow />
      <mesh geometry={geo.side} material={mats.side} position={[0, half, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      <mesh geometry={geo.side} material={mats.side} position={[0, -half, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={geo.bevel} material={mats.film} position={[0, half - 0.004, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={geo.bevel} material={mats.film} position={[0, -half + 0.004, 0]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={geo.coreInner} material={mats.card} />
      <mesh geometry={geo.coreEdge} material={mats.cardEdge} position={[0, half + 0.0015, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      <mesh geometry={geo.coreEdge} material={mats.cardEdge} position={[0, -half - 0.0015, 0]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  );
}
