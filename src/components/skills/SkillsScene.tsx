"use client";

import { useMemo, useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Billboard, Text, OrbitControls } from "@react-three/drei";
import type { Skill } from "./skills-data";

type Position = [number, number, number];

type SceneProps = {
  skills: Skill[];
  selected: string;
  onSelect: (name: string) => void;
  autoRotate: boolean;
  active: boolean;
};

function Constellation({ skills, selected, onSelect }: SceneProps) {
  const [hovered, setHovered] = useState<string | null>(null);

  const positions = useMemo<Position[]>(() => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return skills.map((_, index) => {
      const y = 1 - ((index + 0.5) / skills.length) * 2;

      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * index;
      const distance = 2.25;

      return [
        Math.cos(theta) * radius * distance,
        y * distance,
        Math.sin(theta) * radius * distance,
      ];
    });
  }, [skills]);

  const connections = useMemo(() => {
    const vertices: number[] = [];

    positions.forEach((position) => {
      vertices.push(0, 0, 0);
      vertices.push(...position);
    });

    return new Float32Array(vertices);
  }, [positions]);

  return (
    <group>
      {/* Central engineering core */}

      <mesh>
        <icosahedronGeometry args={[0.7, 2]} />

        <meshBasicMaterial
          color="#a78bfa"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.48, 24, 24]} />

        <meshBasicMaterial color="#7c3aed" transparent opacity={0.2} />
      </mesh>

      {/* Orbital rings */}

      {[0, 1, 2].map((index) => (
        <mesh
          key={index}
          rotation={[Math.PI / 2 + index * 0.65, index * 0.55, index * 0.4]}
        >
          <torusGeometry args={[2.65 + index * 0.1, 0.006, 6, 96]} />

          <meshBasicMaterial
            color={index === 1 ? "#22d3ee" : "#a78bfa"}
            transparent
            opacity={0.2}
          />
        </mesh>
      ))}

      {/* Network connections */}

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[connections, 3]}
          />
        </bufferGeometry>

        <lineBasicMaterial color="#8b5cf6" transparent opacity={0.22} />
      </lineSegments>

      {/* Interactive technology nodes */}

      {skills.map((skill, index) => {
        const active = selected === skill.name;
        const focused = hovered === skill.name;

        return (
          <group key={skill.name} position={positions[index]}>
            <mesh
              scale={active || focused ? 1.35 : 1}
              onPointerOver={(event) => {
                event.stopPropagation();
                setHovered(skill.name);
              }}
              onPointerOut={() => {
                setHovered(null);
              }}
              onClick={(event) => {
                event.stopPropagation();

                if (event.delta < 5) {
                  onSelect(skill.name);
                }
              }}
            >
              <icosahedronGeometry args={[0.17, 1]} />

              <meshBasicMaterial color={skill.color} />
            </mesh>

            {/* Outer glowing node shell */}

            <mesh scale={active ? 1.5 : 1}>
              <icosahedronGeometry args={[0.24, 1]} />

              <meshBasicMaterial
                color={skill.color}
                transparent
                opacity={active ? 0.4 : 0.12}
                wireframe
              />
            </mesh>

            {/* Selected or hovered technology label */}

            {(active || focused) && (
              <Suspense fallback={null}>
                <Billboard position={[0, 0.4, 0]}>
                  <Text
                    fontSize={0.15}
                    color={skill.color}
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.008}
                    outlineColor="#08080e"
                  >
                    {skill.short}
                  </Text>
                </Billboard>
              </Suspense>
            )}
          </group>
        );
      })}
    </group>
  );
}

export default function SkillsScene(props: SceneProps) {
  return (
    <Canvas
      camera={{
        position: [0, 0, 8.5],
        fov: 45,
      }}
      dpr={[1, 1.5]}
      frameloop={!props.active ? "never" : props.autoRotate ? "always" : "demand"}
      gl={{
        alpha: true,
        antialias: true,
      }}
      fallback={
        <div className="skills-scene-fallback">
          WebGL unavailable. Explore the technologies below.
        </div>
      }
    >
      <Constellation {...props} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enabled={props.active}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.7}
        autoRotate={props.autoRotate}
        autoRotateSpeed={0.8}
      />
    </Canvas>
  );
}
