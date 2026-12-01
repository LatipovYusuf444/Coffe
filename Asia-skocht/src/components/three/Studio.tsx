"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

/**
 * Studio lighting built from local Lightformers — no HDR download, so it works
 * offline and costs one small cube render (resolution 256, rendered once).
 */
export function Studio({ shadows = true, shadowY = -1.25 }: { shadows?: boolean; shadowY?: number }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 5, 4]} intensity={1.6} color="#fff4e2" />
      <directionalLight position={[-4, -2, -3]} intensity={0.45} color="#c9d7ff" />
      <Environment resolution={256} frames={1}>
        {/* Large soft key */}
        <Lightformer form="rect" intensity={3} color="#fff3e0" position={[0, 4, 4]} scale={[10, 3, 1]} />
        {/* Warm strip — soft rosy edge highlight to echo the brand red */}
        <Lightformer form="rect" intensity={4} color="#ffd2cf" position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[8, 0.6, 1]} />
        {/* Cool rim */}
        <Lightformer form="rect" intensity={2} color="#dfe7ff" position={[5, 0, -2]} rotation-y={-Math.PI / 2} scale={[8, 1.2, 1]} />
        <Lightformer form="ring" intensity={1.2} color="#ffffff" position={[0, -3, 3]} scale={3} />
        <mesh scale={30}>
          <sphereGeometry args={[1, 32, 16]} />
          <meshBasicMaterial color="#1b1c20" side={1} />
        </mesh>
      </Environment>
      {shadows && (
        <ContactShadows position={[0, shadowY, 0]} opacity={0.5} scale={6} blur={2.6} far={2.4} resolution={256} color="#000000" />
      )}
    </>
  );
}
