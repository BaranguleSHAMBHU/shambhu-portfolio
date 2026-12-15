"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Universe() {
  const group = useRef<THREE.Group>(null);
  const particles = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 4000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorA = new THREE.Color("#7c3aed");
    const colorB = new THREE.Color("#22d3ee");
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const r = 1.3 + Math.sin(i * 12.9898) * 0.09;

      positions[i * 3] = Math.cos(theta) * radius * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * radius * r;

      const color = colorA.clone().lerp(colorB, (Math.sin(i * 0.17) + 1) / 2);

      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    return { positions, colors };
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;

    if (particles.current) {
      particles.current.rotation.y = time * 0.12;
      particles.current.rotation.z = time * 0.03;
    }

    if (group.current) {
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        state.pointer.y * 0.35,
        4,
        delta,
      );

      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        state.pointer.x * 0.4,
        4,
        delta,
      );

      group.current.position.y = Math.sin(time * 0.8) * 0.08;
    }
  });

  return (
    <group ref={group}>
      <points ref={particles}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />

          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>

        <pointsMaterial
          size={0.022}
          vertexColors
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
        />
      </points>

      <mesh rotation={[Math.PI / 2.5, 0.3, 0]}>
        <torusGeometry args={[1.65, 0.006, 8, 160]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
      </mesh>

      <mesh rotation={[Math.PI / 3, 0.8, 0.5]}>
        <torusGeometry args={[1.82, 0.005, 8, 160]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.35} />
      </mesh>

      <mesh rotation={[0.4, 0.6, 1.2]}>
        <torusGeometry args={[1.96, 0.004, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.25} />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial
          color="#7c3aed"
          wireframe
          transparent
          opacity={0.07}
        />
      </mesh>
    </group>
  );
}

export default function ParticleUniverse() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.8], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      fallback={<div className="universe-fallback" />}
    >
      <Universe />
    </Canvas>
  );
}
