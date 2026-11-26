import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import {
  createBackdropWordTexture,
  createCodeFragmentTexture,
  createParticleSpriteTexture,
} from './backdropText';
import { getSectionWeight, sceneScrollState } from './scrollState';

export function SqlScene() {
  const groupRef = useRef<THREE.Group>(null);
  const dbStackRef = useRef<THREE.Group>(null);
  const nodesRef = useRef<THREE.Group>(null);

  const backdropTex = useMemo(
    () => createBackdropWordTexture('SQL', '#06b6d4', '#3b82f6'),
    []
  );
  const particleTex = useMemo(() => createParticleSpriteTexture(), []);

  const codeCardOne = useMemo(
    () =>
      createCodeFragmentTexture(
        'RANK() WINDOW',
        ['RANK() OVER (', '  ORDER BY rating DESC', ') AS performance_rank'],
        '#38bdf8'
      ),
    []
  );
  const codeCardTwo = useMemo(
    () =>
      createCodeFragmentTexture(
        '1:M RELATIONAL JOIN',
        ['FROM Employees e', 'JOIN Evaluations ev', 'ON e.emp_id = ev.emp_id'],
        '#22d3ee'
      ),
    []
  );

  const nodePositions: [number, number, number][] = useMemo(
    () => [
      [-1.75, 0.25, -1.1],
      [-0.2, 0.85, -0.5],
      [1.35, 0.2, -1.2],
      [-0.95, -0.95, -0.9],
      [0.85, -0.85, -0.8],
    ],
    []
  );

  const particlesGeo = useMemo(() => {
    const count = 95;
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

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const weight = getSectionWeight(2, sceneScrollState.sectionFloat);
    const offset = sceneScrollState.sectionFloat - 2;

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

    if (dbStackRef.current && !sceneScrollState.reducedMotion) {
      dbStackRef.current.rotation.y = t * 0.32 + sceneScrollState.pointerX * 0.2;
      dbStackRef.current.position.y = 0.95 + Math.sin(t * 1.05) * 0.09;
    }

    if (nodesRef.current && !sceneScrollState.reducedMotion) {
      nodesRef.current.rotation.y = Math.sin(t * 0.35) * 0.14;
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Oversized SQL Backdrop */}
      <mesh position={[0, 0.25, -4.4]} rotation={[0, -0.04, 0]}>
        <planeGeometry args={[11.5, 3.1]} />
        <meshBasicMaterial map={backdropTex} transparent opacity={0.48} depthWrite={false} />
      </mesh>

      {/* Floating 3D Database Cylinder Stack */}
      <group ref={dbStackRef} position={[-0.25, 0.95, -0.45]}>
        {[-0.42, 0, 0.42].map((y, i) => (
          <group key={i} position={[0, y, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.68, 0.68, 0.28, 36]} />
              <meshStandardMaterial
                color="#0f294a"
                roughness={0.25}
                metalness={0.78}
              />
            </mesh>
            <mesh position={[0, 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.68, 0.018, 12, 48]} />
              <meshStandardMaterial
                color="#22d3ee"
                emissive="#06b6d4"
                emissiveIntensity={0.9}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Connected Relational Data Nodes */}
      <group ref={nodesRef}>
        {nodePositions.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.14, 0]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.65}
              roughness={0.2}
              metalness={0.7}
            />
          </mesh>
        ))}

        {/* Blue Data Connections */}
        <Line points={[nodePositions[0], nodePositions[1], nodePositions[2]]} color="#38bdf8" lineWidth={1.2} transparent opacity={0.45} />
        <Line points={[nodePositions[1], nodePositions[3], nodePositions[4], nodePositions[1]]} color="#22d3ee" lineWidth={1.2} transparent opacity={0.35} />
      </group>

      {/* Floating SQL Code Fragment Planes */}
      <mesh position={[-1.45, -1.25, -1.25]} rotation={[-0.1, 0.35, 0.04]}>
        <planeGeometry args={[1.85, 0.92]} />
        <meshBasicMaterial map={codeCardOne} transparent opacity={0.75} />
      </mesh>
      <mesh position={[1.1, -1.35, -1.55]} rotation={[-0.08, -0.32, -0.03]}>
        <planeGeometry args={[1.75, 0.88]} />
        <meshBasicMaterial map={codeCardTwo} transparent opacity={0.65} />
      </mesh>

      {/* Cobalt-Cyan Particles */}
      <points geometry={particlesGeo}>
        <pointsMaterial
          map={particleTex}
          color="#38bdf8"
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
