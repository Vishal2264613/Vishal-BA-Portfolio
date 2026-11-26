import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createBackdropWordTexture, createParticleSpriteTexture } from './backdropText';
import { getSectionWeight, sceneScrollState } from './scrollState';

export function ExcelScene() {
  const groupRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);
  const cellsRef = useRef<THREE.Group>(null);
  const chartRef = useRef<THREE.Group>(null);

  const backdropTex = useMemo(
    () => createBackdropWordTexture('EXCEL', '#10b981', '#14b8a6'),
    []
  );
  const particleTex = useMemo(() => createParticleSpriteTexture(), []);

  const particlesGeo = useMemo(() => {
    const count = 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const cellOffsets = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        x: ((i % 4) - 1.5) * 0.55,
        y: (Math.floor(i / 4) - 1) * 0.36,
        phase: i * 0.45,
      })),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const weight = getSectionWeight(1, sceneScrollState.sectionFloat);
    const offset = sceneScrollState.sectionFloat - 1;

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
    const scale = THREE.MathUtils.lerp(0.7, 1, weight);
    groupRef.current.scale.setScalar(scale);

    if (logoRef.current && !sceneScrollState.reducedMotion) {
      logoRef.current.rotation.y = Math.sin(t * 0.65) * 0.35 + offset * 0.8 + sceneScrollState.pointerX * 0.15;
      logoRef.current.position.y = 1.05 + Math.sin(t * 1.1) * 0.1;
    }

    if (cellsRef.current && !sceneScrollState.reducedMotion) {
      cellsRef.current.children.forEach((child, idx) => {
        const phase = cellOffsets[idx]?.phase ?? 0;
        child.position.z = Math.sin(t * 1.6 + phase) * 0.14;
      });
    }

    if (chartRef.current && !sceneScrollState.reducedMotion) {
      chartRef.current.rotation.y = -0.35 + Math.sin(t * 0.5) * 0.08;
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Oversized Low-Opacity EXCEL Typography Backdrop */}
      <mesh position={[0, 0.25, -4.4]} rotation={[0, 0.05, 0]}>
        <planeGeometry args={[12.5, 3.2]} />
        <meshBasicMaterial map={backdropTex} transparent opacity={0.48} depthWrite={false} />
      </mesh>

      {/* Floating 3D Microsoft Excel Emblem (Center-Upper Zone) */}
      <group ref={logoRef} position={[-0.25, 1.05, -0.4]}>
        {/* Workbook Base Slab */}
        <mesh position={[0.16, 0, -0.08]} castShadow>
          <boxGeometry args={[1.25, 1.38, 0.14]} />
          <meshStandardMaterial color="#065f46" roughness={0.35} metalness={0.45} />
        </mesh>
        {/* Grid Cells Surface */}
        <mesh position={[0.35, 0, 0.01]}>
          <boxGeometry args={[0.78, 1.15, 0.04]} />
          <meshStandardMaterial color="#10b981" roughness={0.28} metalness={0.35} />
        </mesh>
        {/* Front Green X Tile */}
        <mesh position={[-0.36, 0, 0.16]} castShadow>
          <boxGeometry args={[0.82, 0.88, 0.18]} />
          <meshStandardMaterial color="#059669" roughness={0.22} metalness={0.5} />
        </mesh>
        {/* Sculpted 3D White 'X' */}
        <mesh position={[-0.36, 0, 0.27]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.52, 0.11, 0.06]} />
          <meshStandardMaterial color="#ecfdf5" emissive="#a7f3d0" emissiveIntensity={0.25} roughness={0.2} />
        </mesh>
        <mesh position={[-0.36, 0, 0.27]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.52, 0.11, 0.06]} />
          <meshStandardMaterial color="#ecfdf5" emissive="#a7f3d0" emissiveIntensity={0.25} roughness={0.2} />
        </mesh>
      </group>

      {/* Animated Floating Spreadsheet Cells Matrix */}
      <group ref={cellsRef} position={[-1.4, -1.25, -1.3]} rotation={[0.18, 0.42, -0.06]}>
        {cellOffsets.map((cell, idx) => (
          <mesh key={idx} position={[cell.x, cell.y, 0]}>
            <boxGeometry args={[0.45, 0.26, 0.04]} />
            <meshStandardMaterial
              color={idx % 3 === 0 ? '#10b981' : '#0f766e'}
              transparent
              opacity={0.42}
              roughness={0.25}
              metalness={0.6}
            />
          </mesh>
        ))}
      </group>

      {/* Floating 3D Chart Bars */}
      <group ref={chartRef} position={[1.1, -1.35, -1.5]}>
        {[0.55, 0.95, 0.72, 1.25, 0.85].map((h, idx) => (
          <mesh key={idx} position={[(idx - 2) * 0.28, h / 2 - 0.4, 0]}>
            <boxGeometry args={[0.18, h, 0.18]} />
            <meshStandardMaterial
              color={idx % 2 === 0 ? '#34d399' : '#14b8a6'}
              emissive="#065f46"
              emissiveIntensity={0.35}
              roughness={0.28}
              metalness={0.5}
              transparent
              opacity={0.78}
            />
          </mesh>
        ))}
      </group>

      {/* Subtle Emerald Particles */}
      <points geometry={particlesGeo}>
        <pointsMaterial
          map={particleTex}
          color="#34d399"
          size={0.11}
          transparent
          opacity={0.45}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
