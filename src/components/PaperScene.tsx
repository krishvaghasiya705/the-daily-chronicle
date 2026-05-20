import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Sheet({ position, rotation, color }: { position: [number, number, number]; rotation: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.x = rotation[0] + Math.sin(t * 0.3 + position[0]) * 0.15;
    ref.current.rotation.y = rotation[1] + Math.cos(t * 0.2 + position[1]) * 0.2;
    ref.current.position.y = position[1] + Math.sin(t * 0.4 + position[0]) * 0.3;
    const m = state.mouse;
    ref.current.position.x = position[0] + m.x * 0.4;
  });
  return (
    <mesh ref={ref} position={position} rotation={rotation}>
      <planeGeometry args={[1.6, 2.2, 1, 1]} />
      <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.95} />
    </mesh>
  );
}

function Particles() {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(400 * 3);
    for (let i = 0; i < 400; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);
  useFrame((s) => {
    if (ref.current) ref.current.rotation.y = s.clock.getElapsedTime() * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#999" transparent opacity={0.6} />
    </points>
  );
}

export function PaperScene() {
  return (
    <div className="absolute inset-0 -z-0 pointer-events-none opacity-70">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <Sheet position={[-2.5, 1, -1]} rotation={[0.2, -0.3, 0.1]} color="#f5f1e8" />
        <Sheet position={[2.2, -0.6, -2]} rotation={[-0.1, 0.4, -0.2]} color="#d9c7a2" />
        <Sheet position={[0.3, 1.8, -3]} rotation={[0.3, 0.1, 0.15]} color="#e8e0cc" />
        <Sheet position={[-1.5, -1.5, -1.5]} rotation={[-0.2, 0.5, -0.1]} color="#f0e8d4" />
        <Particles />
      </Canvas>
    </div>
  );
}
