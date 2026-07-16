"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NODE_COUNT = 90;
const CONNECT_DISTANCE = 2.6;

/**
 * Generates a cloud of nodes with soft drifting motion, connected by thin
 * lines when within range — a stylised "neural network" for the hero.
 */
function NetworkPoints() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, velocities } = useMemo(() => {
    const positions = new Float32Array(NODE_COUNT * 3);
    const velocities = new Float32Array(NODE_COUNT * 3);
    for (let i = 0; i < NODE_COUNT; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 7;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;
      velocities[i * 3] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.004;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.004;
    }
    return { positions, velocities };
  }, []);

  const lineGeometry = useMemo(() => new THREE.BufferGeometry(), []);
  const maxLines = NODE_COUNT * 8;
  const linePositions = useMemo(() => new Float32Array(maxLines * 2 * 3), [maxLines]);

  useFrame((state) => {
    const pos = pointsRef.current?.geometry.attributes.position;
    if (!pos) return;
    const arr = pos.array as Float32Array;

    for (let i = 0; i < NODE_COUNT; i++) {
      arr[i * 3] += velocities[i * 3];
      arr[i * 3 + 1] += velocities[i * 3 + 1];
      arr[i * 3 + 2] += velocities[i * 3 + 2];

      // Gentle bounce within bounds
      if (Math.abs(arr[i * 3]) > 6) velocities[i * 3] *= -1;
      if (Math.abs(arr[i * 3 + 1]) > 3.5) velocities[i * 3 + 1] *= -1;
      if (Math.abs(arr[i * 3 + 2]) > 3) velocities[i * 3 + 2] *= -1;
    }
    pos.needsUpdate = true;

    // Recompute connecting lines between nearby nodes
    let lineIdx = 0;
    for (let i = 0; i < NODE_COUNT && lineIdx < maxLines; i++) {
      for (let j = i + 1; j < NODE_COUNT && lineIdx < maxLines; j++) {
        const dx = arr[i * 3] - arr[j * 3];
        const dy = arr[i * 3 + 1] - arr[j * 3 + 1];
        const dz = arr[i * 3 + 2] - arr[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < CONNECT_DISTANCE) {
          linePositions[lineIdx * 6] = arr[i * 3];
          linePositions[lineIdx * 6 + 1] = arr[i * 3 + 1];
          linePositions[lineIdx * 6 + 2] = arr[i * 3 + 2];
          linePositions[lineIdx * 6 + 3] = arr[j * 3];
          linePositions[lineIdx * 6 + 4] = arr[j * 3 + 1];
          linePositions[lineIdx * 6 + 5] = arr[j * 3 + 2];
          lineIdx++;
        }
      }
    }
    lineGeometry.setDrawRange(0, lineIdx * 2);
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(linePositions, 3));
    lineGeometry.attributes.position.needsUpdate = true;

    // Slow overall rotation for cinematic drift
    const t = state.clock.getElapsedTime();
    if (pointsRef.current) pointsRef.current.rotation.y = t * 0.02;
    if (linesRef.current) linesRef.current.rotation.y = t * 0.02;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#60a5fa" transparent opacity={0.85} sizeAttenuation />
      </points>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#4f46e5" transparent opacity={0.18} />
      </lineSegments>
    </group>
  );
}

export default function NeuralNetwork() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 60 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.6} />
      <NetworkPoints />
    </Canvas>
  );
}
