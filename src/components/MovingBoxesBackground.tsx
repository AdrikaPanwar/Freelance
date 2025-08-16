"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

// All bubbles are white
const COLORS = [
  "#ffffff"
];

function MovingParticle({ position, speed }: { position: [number, number, number]; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.position.x += speed;
      if (ref.current.position.x > 8) ref.current.position.x = -8;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.07, 16, 16]} />
      <meshStandardMaterial
        color="#ffffff"
        transparent
        opacity={0.8}
        emissive="#ffffff"
        emissiveIntensity={0.7}
        metalness={0.5}
        roughness={0.7}
      />
    </mesh>
  );
}

export default function MovingBoxesBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        position: [Math.random() * 16 - 8, Math.random() * 8 - 4, Math.random() * 2 - 1] as [number, number, number],
        speed: 0.005 + Math.random() * 0.01,
        key: i,
      })),
    []
  );

  return (
    <div className="absolute inset-0 -z-10 w-full h-full pointer-events-none">
      <Canvas camera={{ position: [0, 0, 10], fov: 75 }}>
        <ambientLight intensity={3} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        {particles.map(({ position, speed, key }) => (
          <MovingParticle key={key} position={position} speed={speed} />
        ))}
      </Canvas>
    </div>
  );
}