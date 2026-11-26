import { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { HERO_CHARACTER_CONFIG } from '../data/projects';
import { getSectionWeight, sceneScrollState } from './scrollState';

/**
 * Interactive 3D Stylized Business Analyst Character
 * Built with clean sculptural geometry: tailored navy blazer, crisp teal-accent shirt,
 * articulated head/neck tracking pointer, expressive blinking eyes, breathing motion,
 * and subtle floating analytical rings.
 */
function StylizedAnalyst3D() {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const blinkTimer = useRef(0);

  // Materials memoized for zero GC churn
  const materials = useMemo(() => {
    return {
      skin: new THREE.MeshStandardMaterial({
        color: '#d99b72',
        roughness: 0.48,
        metalness: 0.04,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: '#171a24',
        roughness: 0.55,
        metalness: 0.08,
      }),
      blazer: new THREE.MeshStandardMaterial({
        color: '#132038',
        roughness: 0.52,
        metalness: 0.14,
      }),
      shirt: new THREE.MeshStandardMaterial({
        color: '#e2edf5',
        roughness: 0.42,
        metalness: 0.04,
      }),
      tie: new THREE.MeshStandardMaterial({
        color: '#0d9488',
        roughness: 0.35,
        metalness: 0.22,
      }),
      eyeWhite: new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        roughness: 0.15,
      }),
      iris: new THREE.MeshStandardMaterial({
        color: '#1e1b18',
        roughness: 0.15,
        metalness: 0.1,
      }),
      eyeHighlight: new THREE.MeshBasicMaterial({
        color: '#ffffff',
      }),
      glassesFrame: new THREE.MeshStandardMaterial({
        color: '#38bdf8',
        roughness: 0.2,
        metalness: 0.85,
      }),
      ring: new THREE.MeshStandardMaterial({
        color: '#2dd4bf',
        emissive: '#0d9488',
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.8,
        transparent: true,
        opacity: 0.45,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const reduced = sceneScrollState.reducedMotion;
    const weight = getSectionWeight(0, sceneScrollState.sectionFloat);

    if (rootRef.current) {
      rootRef.current.visible = weight > 0.01;
      // Smooth entrance + scroll exit (recedes into depth and slides slightly down)
      const scrollExit = Math.max(0, sceneScrollState.sectionFloat);
      const targetZ = -scrollExit * 6.5;
      const targetY = -0.78 - scrollExit * 1.15 + (reduced ? 0 : Math.sin(t * 1.3) * 0.035);
      const targetScale = THREE.MathUtils.lerp(0.65, 1.0, weight);

      rootRef.current.position.z = THREE.MathUtils.lerp(rootRef.current.position.z, targetZ, 0.1);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.1);
      rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.1));

      // Subtle body turn toward pointer
      const bodyYaw = reduced ? 0 : sceneScrollState.pointerX * 0.14;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, bodyYaw, 0.06);
    }

    if (torsoRef.current && !reduced) {
      // Gentle breathing cycle
      const breath = Math.sin(t * 1.85);
      torsoRef.current.scale.y = 1 + breath * 0.014;
      torsoRef.current.scale.x = 1 + breath * 0.008;
    }

    if (headRef.current) {
      const targetYaw = reduced ? 0 : sceneScrollState.pointerX * 0.32 + Math.sin(t * 0.7) * 0.04;
      const targetPitch = reduced ? 0 : -sceneScrollState.pointerY * 0.22 + Math.sin(t * 1.1) * 0.025;
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetYaw, 0.08);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetPitch, 0.08);
    }

    // Natural eye blinking every ~4 seconds
    if (!reduced && leftEyeRef.current && rightEyeRef.current) {
      blinkTimer.current += delta;
      const cycle = blinkTimer.current % 4.2;
      const isBlinking = cycle > 4.02;
      const targetScaleY = isBlinking ? 0.12 : 1;
      leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, targetScaleY, 0.45);
      rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, targetScaleY, 0.45);
    }

    if (ringOneRef.current && ringTwoRef.current && !reduced) {
      ringOneRef.current.rotation.z = t * 0.22;
      ringOneRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.4) * 0.08;
      ringTwoRef.current.rotation.z = -t * 0.18;
      ringTwoRef.current.rotation.y = t * 0.15;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.78, 0]}>
      {/* Torso / Tailored Blazer */}
      <group ref={torsoRef} position={[0, 0.1, 0]}>
        {/* Main Jacket Torso */}
        <mesh position={[0, -0.32, 0]} material={materials.blazer} castShadow receiveShadow>
          <capsuleGeometry args={[0.56, 0.72, 16, 24]} />
        </mesh>
        {/* Left & Right Shoulders */}
        <mesh position={[-0.64, -0.05, 0]} rotation={[0, 0, 0.22]} material={materials.blazer} castShadow>
          <capsuleGeometry args={[0.24, 0.56, 12, 16]} />
        </mesh>
        <mesh position={[0.64, -0.05, 0]} rotation={[0, 0, -0.22]} material={materials.blazer} castShadow>
          <capsuleGeometry args={[0.24, 0.56, 12, 16]} />
        </mesh>
        {/* Crisp Shirt V-Insert */}
        <mesh position={[0, -0.04, 0.45]} rotation={[0.14, 0, 0]} material={materials.shirt}>
          <boxGeometry args={[0.34, 0.62, 0.22]} />
        </mesh>
        {/* Teal Analyst Tie */}
        <mesh position={[0, -0.14, 0.57]} rotation={[0.12, 0, 0]} material={materials.tie}>
          <boxGeometry args={[0.11, 0.52, 0.05]} />
        </mesh>
        {/* Blazer Lapels */}
        <mesh position={[-0.22, -0.06, 0.49]} rotation={[0.12, 0.18, 0.22]} material={materials.blazer}>
          <boxGeometry args={[0.16, 0.62, 0.1]} />
        </mesh>
        <mesh position={[0.22, -0.06, 0.49]} rotation={[0.12, -0.18, -0.22]} material={materials.blazer}>
          <boxGeometry args={[0.16, 0.62, 0.1]} />
        </mesh>
        {/* Neck */}
        <mesh position={[0, 0.44, 0]} material={materials.skin} castShadow>
          <cylinderGeometry args={[0.17, 0.2, 0.34, 20]} />
        </mesh>
      </group>

      {/* Articulated Head */}
      <group ref={headRef} position={[0, 0.92, 0.02]}>
        {/* Cranium / Face */}
        <mesh material={materials.skin} castShadow receiveShadow>
          <sphereGeometry args={[0.48, 32, 32]} />
        </mesh>
        {/* Subtle Jawline Sculpt */}
        <mesh position={[0, -0.16, 0.06]} scale={[0.92, 0.95, 0.92]} material={materials.skin}>
          <sphereGeometry args={[0.42, 24, 24]} />
        </mesh>
        {/* Ears */}
        <mesh position={[-0.47, -0.02, -0.02]} material={materials.skin}>
          <sphereGeometry args={[0.095, 16, 16]} />
        </mesh>
        <mesh position={[0.47, -0.02, -0.02]} material={materials.skin}>
          <sphereGeometry args={[0.095, 16, 16]} />
        </mesh>
        {/* Nose */}
        <mesh position={[0, -0.03, 0.47]} rotation={[0.25, 0, 0]} material={materials.skin}>
          <capsuleGeometry args={[0.045, 0.07, 8, 12]} />
        </mesh>

        {/* Stylized Neat Hair */}
        <group position={[0, 0.14, -0.04]}>
          <mesh scale={[1.05, 0.92, 1.05]} material={materials.hair} castShadow>
            <sphereGeometry args={[0.48, 28, 28, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
          </mesh>
          {/* Side-swept front volume */}
          <mesh position={[-0.08, 0.24, 0.24]} rotation={[-0.35, -0.15, 0.24]} scale={[1.35, 0.65, 0.8]} material={materials.hair}>
            <sphereGeometry args={[0.26, 20, 20]} />
          </mesh>
          <mesh position={[0.16, 0.21, 0.22]} rotation={[-0.28, 0.22, -0.22]} scale={[1.1, 0.55, 0.75]} material={materials.hair}>
            <sphereGeometry args={[0.22, 18, 18]} />
          </mesh>
        </group>

        {/* Expressive Eyes */}
        <group ref={leftEyeRef} position={[-0.17, 0.04, 0.43]}>
          <mesh material={materials.eyeWhite}>
            <sphereGeometry args={[0.075, 18, 18]} />
          </mesh>
          <mesh position={[0, 0, 0.045]} material={materials.iris}>
            <sphereGeometry args={[0.045, 16, 16]} />
          </mesh>
          <mesh position={[0.018, 0.02, 0.082]} material={materials.eyeHighlight}>
            <sphereGeometry args={[0.014, 10, 10]} />
          </mesh>
        </group>

        <group ref={rightEyeRef} position={[0.17, 0.04, 0.43]}>
          <mesh material={materials.eyeWhite}>
            <sphereGeometry args={[0.075, 18, 18]} />
          </mesh>
          <mesh position={[0, 0, 0.045]} material={materials.iris}>
            <sphereGeometry args={[0.045, 16, 16]} />
          </mesh>
          <mesh position={[0.018, 0.02, 0.082]} material={materials.eyeHighlight}>
            <sphereGeometry args={[0.014, 10, 10]} />
          </mesh>
        </group>

        {/* Eyebrows */}
        <mesh position={[-0.17, 0.16, 0.44]} rotation={[0, 0, 0.08]} material={materials.hair}>
          <boxGeometry args={[0.14, 0.028, 0.04]} />
        </mesh>
        <mesh position={[0.17, 0.16, 0.44]} rotation={[0, 0, -0.08]} material={materials.hair}>
          <boxGeometry args={[0.14, 0.028, 0.04]} />
        </mesh>

        {/* Friendly Subtle Smile */}
        <mesh position={[0, -0.18, 0.44]} rotation={[0.15, 0, Math.PI]} material={materials.hair}>
          <torusGeometry args={[0.095, 0.016, 10, 24, Math.PI * 0.72]} />
        </mesh>

        {/* Sleek Analytical Half-Rim Glasses Accent */}
        <group position={[0, 0.04, 0.49]}>
          <mesh position={[-0.17, 0, 0]} material={materials.glassesFrame}>
            <torusGeometry args={[0.105, 0.011, 10, 28]} />
          </mesh>
          <mesh position={[0.17, 0, 0]} material={materials.glassesFrame}>
            <torusGeometry args={[0.105, 0.011, 10, 28]} />
          </mesh>
          <mesh position={[0, 0.02, 0]} material={materials.glassesFrame}>
            <boxGeometry args={[0.13, 0.016, 0.016]} />
          </mesh>
        </group>
      </group>

      {/* Subtle Orbital Analytical Rings Framing the Character */}
      <mesh ref={ringOneRef} position={[0, 0.35, -0.25]} material={materials.ring}>
        <torusGeometry args={[1.55, 0.012, 12, 96]} />
      </mesh>
      <mesh ref={ringTwoRef} position={[0, 0.35, -0.25]} rotation={[0.9, 0.4, 0]} material={materials.ring}>
        <torusGeometry args={[1.82, 0.008, 12, 96]} />
      </mesh>
    </group>
  );
}

/**
 * Polished 2.5D Depth-Parallax Portrait for public/images/character-reference.png
 * Preserves the exact uploaded character (hairstyle, face shape, expressive eyes, proportions)
 * with subtle breathing, idle float, mouse-responsive 2.5D parallax, rim halo, and orbital rings.
 */
function ReferenceImagePortrait({ imagePath }: { imagePath: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const portraitRef = useRef<THREE.Mesh>(null);
  const haloRef = useRef<THREE.Mesh>(null);
  const ringOneRef = useRef<THREE.Mesh>(null);
  const ringTwoRef = useRef<THREE.Mesh>(null);
  const entranceProgress = useRef(0);

  const texture = useTexture(imagePath);
  texture.colorSpace = THREE.SRGBColorSpace;

  const haloTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d')!;
    const grad = ctx.createRadialGradient(128, 120, 18, 128, 128, 124);
    grad.addColorStop(0, 'rgba(45, 212, 191, 0.55)');
    grad.addColorStop(0.45, 'rgba(56, 189, 248, 0.24)');
    grad.addColorStop(1, 'rgba(3, 7, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const reduced = sceneScrollState.reducedMotion;
    const weight = getSectionWeight(0, sceneScrollState.sectionFloat);
    if (!groupRef.current) return;

    entranceProgress.current = Math.min(1, entranceProgress.current + delta * 1.4);
    const easeIn = 1 - Math.pow(1 - entranceProgress.current, 3);

    groupRef.current.visible = weight > 0.01;
    const scrollExit = Math.max(0, sceneScrollState.sectionFloat);
    const targetZ = -scrollExit * 6.5;
    const targetY =
      -0.18 -
      scrollExit * 1.1 +
      (reduced ? 0 : Math.sin(t * 1.25) * 0.045) -
      (1 - easeIn) * 0.35;
    const targetScale = THREE.MathUtils.lerp(0.68, 1.0, weight) * THREE.MathUtils.lerp(0.92, 1, easeIn);

    groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.1);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.1);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.1));

    const targetYaw = reduced ? 0 : sceneScrollState.pointerX * 0.16 + Math.sin(t * 0.65) * 0.025;
    const targetPitch = reduced ? 0 : -sceneScrollState.pointerY * 0.1 + Math.sin(t * 0.9) * 0.015;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetYaw, 0.07);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetPitch, 0.07);

    // Subtle breathing on portrait mesh
    if (portraitRef.current && !reduced) {
      const breath = Math.sin(t * 1.75);
      portraitRef.current.scale.set(1 + breath * 0.008, 1 + breath * 0.014, 1);
      portraitRef.current.position.x = THREE.MathUtils.lerp(
        portraitRef.current.position.x,
        sceneScrollState.pointerX * 0.06,
        0.08
      );
    }

    // Parallax offset on back halo for genuine 2.5D separation
    if (haloRef.current && !reduced) {
      haloRef.current.position.x = THREE.MathUtils.lerp(
        haloRef.current.position.x,
        -sceneScrollState.pointerX * 0.12,
        0.06
      );
      haloRef.current.position.y = THREE.MathUtils.lerp(
        haloRef.current.position.y,
        0.1 - sceneScrollState.pointerY * 0.08,
        0.06
      );
    }

    if (ringOneRef.current && ringTwoRef.current && !reduced) {
      ringOneRef.current.rotation.z = t * 0.2;
      ringOneRef.current.rotation.x = Math.PI / 2.45 + Math.sin(t * 0.4) * 0.07;
      ringTwoRef.current.rotation.z = -t * 0.16;
      ringTwoRef.current.rotation.y = t * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.18, 0]}>
      {/* Soft Teal/Blue Rim Halo behind character */}
      <mesh ref={haloRef} position={[0, 0.1, -0.35]}>
        <planeGeometry args={[4.4, 4.4]} />
        <meshBasicMaterial map={haloTexture} transparent depthWrite={false} opacity={0.9} />
      </mesh>

      {/* Main 2.5D Character Layer */}
      <mesh ref={portraitRef} position={[0, 0, 0.08]}>
        <planeGeometry args={[3.35, 3.36]} />
        <meshBasicMaterial map={texture} transparent alphaTest={0.02} toneMapped={false} />
      </mesh>

      {/* Subtle Orbital Analytical Rings Framing the Character */}
      <mesh ref={ringOneRef} position={[0, 0.05, -0.2]}>
        <torusGeometry args={[1.85, 0.012, 12, 96]} />
        <meshStandardMaterial
          color="#2dd4bf"
          emissive="#0d9488"
          emissiveIntensity={0.45}
          roughness={0.25}
          metalness={0.8}
          transparent
          opacity={0.42}
        />
      </mesh>
      <mesh ref={ringTwoRef} position={[0, 0.05, -0.25]} rotation={[0.9, 0.4, 0]}>
        <torusGeometry args={[2.12, 0.008, 12, 96]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#0284c7"
          emissiveIntensity={0.4}
          roughness={0.25}
          metalness={0.8}
          transparent
          opacity={0.32}
        />
      </mesh>
    </group>
  );
}

/**
 * Optional GLB/GLTF Character Loader if public/models/character.glb is provided.
 */
function GlbCharacterModel({ modelPath }: { modelPath: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const gltf = useGLTF(modelPath);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const weight = getSectionWeight(0, sceneScrollState.sectionFloat);
    if (!groupRef.current) return;
    groupRef.current.visible = weight > 0.01;
    const scrollExit = Math.max(0, sceneScrollState.sectionFloat);
    groupRef.current.position.z = -scrollExit * 6;
    groupRef.current.position.y = -0.9 + Math.sin(t * 1.4) * 0.04 - scrollExit;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      sceneScrollState.pointerX * 0.25,
      0.08
    );
  });

  return (
    <group ref={groupRef} scale={1.35}>
      <primitive object={gltf.scene} />
    </group>
  );
}

export function HeroScene() {
  return (
    <group>
      {HERO_CHARACTER_CONFIG.mode === 'reference-image' ? (
        <Suspense fallback={<StylizedAnalyst3D />}>
          <ReferenceImagePortrait imagePath={HERO_CHARACTER_CONFIG.referenceImagePath} />
        </Suspense>
      ) : HERO_CHARACTER_CONFIG.mode === 'glb-model' ? (
        <Suspense fallback={<StylizedAnalyst3D />}>
          <GlbCharacterModel modelPath={HERO_CHARACTER_CONFIG.glbModelPath} />
        </Suspense>
      ) : (
        <StylizedAnalyst3D />
      )}
    </group>
  );
}
