"use client";

"use strict";

import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo } from "react";
import * as THREE from "three";
import { OrbitControls, Stars } from "@react-three/drei";
import { useMouse } from "@/hooks/useMouse";

/* Build a stylized 3D camera object from primitives */
function CameraBody() {
  return (
    <group>
      {/* Main body */}
      <mesh
        castShadow
        receiveShadow
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <cylinderGeometry args={[0.9, 0.9, 1.6, 24]} />
        <meshStandardMaterial
          color="#0a0a0a"
          metalness={0.9}
          roughness={0.25}
          envMapIntensity={1.5}
        />
      </mesh>
      {/* Lens barrel */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.9, 24]} />
        <meshStandardMaterial
          color="#111111"
          metalness={1}
          roughness={0.1}
          envMapIntensity={2}
        />
      </mesh>
      {/* Front lens ring */}
      <mesh position={[0, 0, 0.82]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.3, 0.6, 32]} />
        <meshStandardMaterial
          color="#a855f7"
          emissive="#a855f7"
          emissiveIntensity={2}
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      {/* Inner lens glass */}
      <mesh position={[0, 0, 0.85]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.45, 32]} />
        <meshStandardMaterial
          color="#000000"
          metalness={0}
          roughness={0}
          envMapIntensity={1}
          transparent
          opacity={0.35}
        />
      </mesh>
      {/* Grip / handle */}
      <mesh position={[-0.95, -0.55, 0]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[0.5, 1.2, 0.6]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.3} />
      </mesh>
      {/* Viewfinder bump */}
      <mesh position={[0.35, 0.45, 0]} rotation={[0.2, 0, 0]}>
        <boxGeometry args={[0.35, 0.2, 0.35]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Accent ring around body */}
      <mesh position={[0, 0, -0.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.85, 0.03, 16, 64]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={3}
        />
      </mesh>
    </group>
  );
}

/* Floating decorative geometric object */
function FloatingObject({ type = "icosa", color, speed = 1 }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const floatOffset = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime * speed;
    meshRef.current.position.y = Math.sin(time + floatOffset) * 0.15;
    meshRef.current.rotation.x += 0.008 * delta * speed;
    meshRef.current.rotation.y += 0.005 * delta * speed;
  });

  const geom =
    type === "icosa"
      ? <icosahedronGeometry args={[0.4, 0]} />
      : type === "torus"
      ? <torusKnotGeometry args={[0.35, 0.12, 64, 16]} />
      : <octahedronGeometry args={[0.45, 0]} />;

  return (
    <mesh ref={meshRef} castShadow>
      {geom}
      <meshStandardMaterial
        color={color}
        metalness={0.8}
        roughness={0.15}
        envMapIntensity={1.5}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

/* Particle system */
function Particles({ count = 220 }: any) {
  const pointsRef = useRef<THREE.Points>(null);
  const geoRef = useRef<THREE.BufferGeometry>(null);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
  });

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color1 = new THREE.Color("#a855f7");
    const color2 = new THREE.Color("#22d3ee");

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      const mixed = color1.clone().lerp(color2, Math.random());
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }
    return { positions, colors };
  }, [count]);

  useMemo(() => {
    if (!geoRef.current) return;
    geoRef.current.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    geoRef.current.setAttribute(
      "color",
      new THREE.BufferAttribute(colors, 3),
    );
  }, [positions, colors, geoRef]);

  return (
    <points ref={pointsRef}>
      <bufferGeometry ref={geoRef} attach="geometry" />
      <pointsMaterial
        vertexColors
        size={0.06}
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

export function HeroCanvas() {
  const { size } = useThree();
  const mouse = useMouse();
  const [hovered, setHovered] = useState(false);

  const aspect = size.width / size.height;

  return (
    <Canvas
      shadows
      camera={{ position: [0, 0, 5.5], fov: 45, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true, premultipliedAlpha: false }}
      className="inset-0 w-full h-full"
    >
      <ambientLight intensity={0.5} color="#ffffff" />
      <pointLight
        position={[4, 4, 4]}
        intensity={2}
        color="#a855f7"
        distance={20}
        decay={1.5}
      />
      <pointLight
        position={[-4, -2, 4]}
        intensity={1.5}
        color="#22d3ee"
        distance={20}
        decay={1.5}
      />
      <spotLight
        position={[0, 6, 6]}
        angle={0.4}
        penumbra={0.5}
        intensity={3}
        color="#ffffff"
        distance={20}
        castShadow
      />

      {/* Orbit controls only on desktop */}
      {typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches ? (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={true}
          autoRotateSpeed={0.4}
          makeDefault
        />
      ) : null}

      <Stars radius={60} depth={50} count={400} factor={4} saturation={0} speed={1} />

      {/* Main camera object */}
      <group
        rotation={[
          mouse.y * 0.15,
          (mouse.x * 0.2 + (hovered ? 0 : 0)),
          0,
        ]}
        scale={hovered ? 1.05 : 1}
      >
        <CameraBody />
      </group>

      {/* Floating objects around */}
      <FloatingObject type="icosa" position={[-2.2, 0.6, -1]} color="#a855f7" speed={0.8} />
      <FloatingObject type="torus" position={[2.4, -0.4, -1.5]} color="#22d3ee" speed={1.1} />
      <FloatingObject type="octa" position={[-1.5, -1.4, 0.5]} color="#ff6b6b" speed={0.6} />
      <FloatingObject type="icosa" position={[3.2, 1.6, -2]} color="#a855f7" speed={0.9} />

      <Particles count={220} />
    </Canvas>
  );
}
