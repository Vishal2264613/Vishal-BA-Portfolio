/**
 * Shared mutable scroll & pointer state read directly inside useFrame
 * so GSAP ScrollTrigger drives 3D transforms at 60fps with zero React re-renders.
 */
export const sceneScrollState = {
  /** Global normalized progress from 0 (Hero top) to 1 (Tableau bottom) */
  globalProgress: 0,
  /** Continuous section index in [0, 4] (0=hero, 1=excel, 2=sql, 3=powerbi, 4=tableau) */
  sectionFloat: 0,
  /** Normalized mouse coordinates in [-1, 1] */
  pointerX: 0,
  pointerY: 0,
  /** Reduced motion preference flag */
  reducedMotion: false,
};

/**
 * Computes smooth bell-curve visibility [0..1] for a given section index [0..4]
 * so adjacent scenes crossfade smoothly during scroll transitions.
 */
export function getSectionWeight(sectionIndex: number, currentFloat: number): number {
  const dist = Math.abs(currentFloat - sectionIndex);
  if (dist >= 1.15) return 0;
  const t = 1 - dist / 1.15;
  return t * t * (3 - 2 * t);
}
