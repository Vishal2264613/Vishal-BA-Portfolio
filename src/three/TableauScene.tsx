import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBackdropWordTexture, createParticleSpriteTexture } from './backdropText';
import { getSectionWeight, sceneScrollState } from './scrollState';

function PlusMark({
  position,
  scale = 1,
  color,
}: {
  position: [number, number, number];
  scale?: number;
  color: string;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh>
        <boxGeometry args={[0.38, 0.1, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.45} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.1, 0.38, 0.1]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.45} />
      </mesh>
    </group>
  );
}

export function TableauScene() {
  const groupRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Group>(null);

  const backdropTex = useMemo(
    () => createBackdropWordTexture('TABLEAU', '#38bdf8', '#f97316'),
    []
  );
  const particleTex = useMemo(() => createParticleSpriteTexture(), []);

  const particlesGeo = useMemo(() => {
    const count = 95;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const c1 = new THREE.Color('#38bdf8');
    const c2 = new THREE.Color('#f97316');
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
      const c = i % 2 === 0 ? c1 : c2;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  const scatterPoints: { pos: [number, number, number]; color: string; size: number }[] = useMemo(
    () => [
      { pos: [-1.7, -0.95, -1.1], color: '#38bdf8', size: 0.12 },
      { pos: [-1.25, -0.65, -1.3], color: '#f97316', size: 0.15 },
      { pos: [-0.85, -1.25, -0.9], color: '#60a5fa', size: 0.11 },
      { pos: [0.8, -1.1, -1.2], color: '#fb923c', size: 0.14 },
      { pos: [1.3, -0.75, -1.4], color: '#2dd4bf', size: 0.12 },
      { pos: [1.55, -1.35, -1.0], color: '#38bdf8', size: 0.1 },
    ],
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const weight = getSectionWeight(4, sceneScrollState.sectionFloat);
    const offset = sceneScrollState.sectionFloat - 4;

    if (!groupRef.current) return;
    groupRef.current.visible = weight > 0.01;
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      -Math.abs(offset) * 5.5,
      0.1
    );
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      -offset * 1.4,
      0.1
    );
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.7, 1, weight));

    if (logoRef.current && !sceneScrollState.reducedMotion) {
      logoRef.current.rotation.y = Math.sin(t * 0.55) * 0.35 + sceneScrollState.pointerX * 0.2;
      logoRef.current.rotation.z = Math.sin(t * 0.35) * 0.06;
      logoRef.current.position.y = 1.05 + Math.sin(t * 1.0) * 0.09;
    }

    if (orbitRef.current && !sceneScrollState.reducedMotion) {
      orbitRef.current.rotation.y = t * 0.2;
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Oversized TABLEAU Backdrop */}
      <mesh position={[0, 0.25, -4.4]} rotation={[0, -0.04, 0]}>
        <planeGeometry args={[12.8, 3.2]} />
        <meshBasicMaterial map={backdropTex} transparent opacity={0.48} depthWrite={false} />
      </mesh>

      {/* Floating 3D Tableau Plus-Constellation Logo */}
      <group ref={logoRef} position={[-0.2, 1.05, -0.4]}>
        <PlusMark position={[0, 0, 0]} scale={1.25} color="#f97316" />
        <PlusMark position={[-0.62, 0, 0.08]} scale={0.78} color="#38bdf8" />
        <PlusMark position={[0.62, 0, 0.08]} scale={0.78} color="#2563eb" />
        <PlusMark position={[0, 0.62, 0.08]} scale={0.78} color="#60a5fa" />
        <PlusMark position={[0, -0.62, 0.08]} scale={0.78} color="#fb923c" />
        <PlusMark position={[-0.44, 0.44, -0.1]} scale={0.52} color="#2dd4bf" />
        <PlusMark position={[0.44, -0.44, -0.1]} scale={0.52} color="#fbbf24" />
      </group>

      {/* Orbital Data Visualization Ring & Scatter Points */}
      <group ref={orbitRef}>
        <mesh position={[0, -1.05, -1.15]} rotation={[Math.PI / 2.25, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.014, 12, 96]} />
          <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.6} transparent opacity={0.5} />
        </mesh>
        {scatterPoints.map((pt, i) => (
          <mesh key={i} position={pt.pos}>
            <sphereGeometry args={[pt.size, 20, 20]} />
            <meshStandardMaterial
              color={pt.color}
              emissive={pt.color}
              emissiveIntensity={0.45}
              roughness={0.2}
              metalness={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Dual-Tone Blue & Orange Particles */}
      <points geometry={particlesGeo}>
        <pointsMaterial
          map={particleTex}
          vertexColors
          size={0.11}
          transparent
          opacity={0.48}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
