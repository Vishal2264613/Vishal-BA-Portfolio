import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SectionId } from '../data/projects';
import { WebGLErrorBoundary } from '../components/ErrorBoundary';
import { WebGLFallback } from '../components/WebGLFallback';
import { ExcelScene } from './ExcelScene';
import { SqlScene } from './SqlScene';
import { PowerBiScene } from './PowerBiScene';
import { TableauScene } from './TableauScene';
import { sceneScrollState } from './scrollState';

const SECTION_LIGHTS: { key: string; rim: string; fog: string }[] = [
  { key: '#e0f2fe', rim: '#14b8a6', fog: '#030712' }, // 0: Hero
  { key: '#d1fae5', rim: '#10b981', fog: '#030b12' }, // 1: Excel
  { key: '#e0f2fe', rim: '#06b6d4', fog: '#030916' }, // 2: SQL
  { key: '#fef3c7', rim: '#f59e0b', fog: '#050a18' }, // 3: Power BI
  { key: '#ffedd5', rim: '#38bdf8', fog: '#040817' }, // 4: Tableau
];

function CameraAndLightingRig() {
  const { camera, size, scene } = useThree();
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const targetRimColor = useRef(new THREE.Color('#14b8a6'));
  const targetKeyColor = useRef(new THREE.Color('#e0f2fe'));
  const targetFogColor = useRef(new THREE.Color('#030712'));

  useFrame(() => {
    const sf = sceneScrollState.sectionFloat;
    const reduced = sceneScrollState.reducedMotion;
    const isMobile = size.width < 768;

    // Responsive camera distance so central character & 3D objects stay well framed
    const baseZ = isMobile ? 8.8 : size.width < 1100 ? 7.6 : 6.7;
    const px = reduced ? 0 : sceneScrollState.pointerX * 0.28;
    const py = reduced ? 0 : sceneScrollState.pointerY * 0.16;

    // Gentle orbital camera shift per section
    const camX = Math.sin(sf * 0.75) * 0.35 + px;
    const camY = 0.22 + Math.cos(sf * 0.6) * 0.08 + py;
    const camZ = baseZ + Math.sin(sf * Math.PI * 0.5) * 0.25;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camX, 0.07);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camY, 0.07);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camZ, 0.07);
    camera.lookAt(0, 0.08, -0.6);

    // Smoothly interpolate scene lighting across the 5 environments
    const idxA = Math.min(4, Math.max(0, Math.floor(sf)));
    const idxB = Math.min(4, idxA + 1);
    const frac = THREE.MathUtils.clamp(sf - idxA, 0, 1);

    targetRimColor.current
      .set(SECTION_LIGHTS[idxA].rim)
      .lerp(new THREE.Color(SECTION_LIGHTS[idxB].rim), frac);
    targetKeyColor.current
      .set(SECTION_LIGHTS[idxA].key)
      .lerp(new THREE.Color(SECTION_LIGHTS[idxB].key), frac);
    targetFogColor.current
      .set(SECTION_LIGHTS[idxA].fog)
      .lerp(new THREE.Color(SECTION_LIGHTS[idxB].fog), frac);

    if (rimLightRef.current) {
      rimLightRef.current.color.lerp(targetRimColor.current, 0.08);
    }
    if (keyLightRef.current) {
      keyLightRef.current.color.lerp(targetKeyColor.current, 0.08);
    }
    if (scene.fog && scene.fog instanceof THREE.FogExp2) {
      scene.fog.color.lerp(targetFogColor.current, 0.08);
    }
  });

  return (
    <>
      <fogExp2 attach="fog" args={['#030712', 0.055]} />
      <ambientLight intensity={0.48} color="#94a3b8" />
      <directionalLight
        ref={keyLightRef}
        position={[3.5, 4.5, 5]}
        intensity={1.75}
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight
        ref={rimLightRef}
        position={[-3.2, 2.2, 1.5]}
        intensity={22}
        distance={16}
        decay={2}
      />
      <pointLight position={[3.2, -1.2, 2]} intensity={10} color="#3b82f6" distance={14} decay={2} />

      {/* Subtle architectural perspective floor grid */}
      <gridHelper
        args={[28, 28, '#1e293b', '#0f172a']}
        position={[0, -3.1, -2]}
        rotation={[0, 0, 0]}
      />
    </>
  );
}

function detectWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function ExperienceCanvas({ activeSection }: { activeSection: SectionId }) {
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setWebglReady(detectWebGLSupport());
  }, []);

  if (!webglReady) {
    return <WebGLFallback activeSection={activeSection} />;
  }

  return (
    <WebGLErrorBoundary fallback={<WebGLFallback activeSection={activeSection} />}>
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.25, 6.7], fov: 44, near: 0.1, far: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <color attach="background" args={['#030712']} />
          <CameraAndLightingRig />
          <ExcelScene />
          <SqlScene />
          <PowerBiScene />
          <TableauScene />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
