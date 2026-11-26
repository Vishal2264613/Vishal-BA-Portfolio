import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  createBackdropWordTexture,
  createCodeFragmentTexture,
  createParticleSpriteTexture,
} from './backdropText';
import { getSectionWeight, sceneScrollState } from './scrollState';

export function PowerBiScene() {
  const groupRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);
  const barsRef = useRef<THREE.Group>(null);

  const backdropTex = useMemo(
    () => createBackdropWordTexture('POWER BI', '#f59e0b', '#3b82f6'),
    []
  );
  const particleTex = useMemo(() => createParticleSpriteTexture(), []);
  const kpiTex = useMemo(
    () =>
      createCodeFragmentTexture(
        'GLOBAL SUPERSTORE KPI',
        ['Sales: $12.64M', 'Qty:   178K Units', 'APAC:  31.98% Share'],
        '#fbbf24'
      ),
    []
  );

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

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const weight = getSectionWeight(3, sceneScrollState.sectionFloat);
    const offset = sceneScrollState.sectionFloat - 3;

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
      logoRef.current.rotation.y = Math.sin(t * 0.6) * 0.32 + sceneScrollState.pointerX * 0.18;
      logoRef.current.position.y = 1.05 + Math.sin(t * 1.15) * 0.09;
    }

    if (barsRef.current && !sceneScrollState.reducedMotion) {
      barsRef.current.children.forEach((bar, i) => {
        bar.scale.y = 0.88 + Math.sin(t * 1.4 + i * 0.7) * 0.14;
      });
    }
  });

  return (
    <group ref={groupRef} visible={false}>
      {/* Oversized POWER BI Backdrop */}
      <mesh position={[0, 0.25, -4.4]} rotation={[0, 0.04, 0]}>
        <planeGeometry args={[12.8, 3.2]} />
        <meshBasicMaterial map={backdropTex} transparent opacity={0.46} depthWrite={false} />
      </mesh>

      {/* Floating 3D Power BI Stepped Golden Bars Logo */}
      <group ref={logoRef} position={[-0.25, 1.05, -0.4]}>
        <mesh position={[-0.36, -0.22, -0.06]} castShadow>
          <boxGeometry args={[0.28, 0.72, 0.2]} />
          <meshStandardMaterial color="#d97706" roughness={0.24} metalness={0.62} />
        </mesh>
        <mesh position={[0, -0.05, 0.04]} castShadow>
          <boxGeometry args={[0.28, 1.06, 0.2]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.2} metalness={0.58} />
        </mesh>
        <mesh position={[0.36, 0.14, 0.14]} castShadow>
          <boxGeometry args={[0.28, 1.44, 0.2]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#b45309"
            emissiveIntensity={0.22}
            roughness={0.18}
            metalness={0.52}
          />
        </mesh>
      </group>

      {/* Floating Animated 3D Bar Chart Sculpture */}
      <group ref={barsRef} position={[-1.4, -1.25, -1.2]} rotation={[0.1, 0.45, 0]}>
        {[0.55, 0.9, 1.25, 0.75, 1.1].map((h, i) => (
          <mesh key={i} position={[(i - 2) * 0.26, h / 2 - 0.35, 0]}>
            <boxGeometry args={[0.16, h, 0.16]} />
            <meshStandardMaterial
              color={i % 2 === 0 ? '#fbbf24' : '#3b82f6'}
              emissive={i % 2 === 0 ? '#92400e' : '#1d4ed8'}
              emissiveIntensity={0.3}
              roughness={0.25}
              metalness={0.6}
              transparent
              opacity={0.82}
            />
          </mesh>
        ))}
      </group>

      {/* Floating KPI Glass Slab */}
      <mesh position={[1.15, -1.3, -1.45]} rotation={[-0.08, -0.3, 0]}>
        <planeGeometry args={[1.8, 0.9]} />
        <meshBasicMaterial map={kpiTex} transparent opacity={0.72} />
      </mesh>

      {/* Amber & Blue Particles */}
      <points geometry={particlesGeo}>
        <pointsMaterial
          map={particleTex}
          color="#fbbf24"
          size={0.11}
          transparent
          opacity={0.42}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
