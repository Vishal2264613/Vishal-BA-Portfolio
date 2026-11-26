import * as THREE from 'three';

/**
 * Creates a soft circular radial sprite texture for subtle 3D ambient particles.
 */
export function createParticleSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an oversized, razor-sharp transparent CanvasTexture for 3D background typography.
 * Works completely offline without remote font fetch delays.
 */
export function createBackdropWordTexture(
  word: string,
  primaryHex: string,
  secondaryHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const fontSize = word.length > 6 ? 250 : 320;
  ctx.font = `700 ${fontSize}px "Space Grotesk", "Inter", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const grad = ctx.createLinearGradient(200, 100, 1848, 412);
  grad.addColorStop(0, primaryHex);
  grad.addColorStop(0.55, '#e2e8f0');
  grad.addColorStop(1, secondaryHex);

  // Subtle wide ambient glow behind text
  ctx.save();
  ctx.shadowColor = primaryHex;
  ctx.shadowBlur = 42;
  ctx.fillStyle = grad;
  ctx.globalAlpha = 0.24;
  ctx.fillText(word, canvas.width / 2, canvas.height / 2);
  ctx.restore();

  // Crisp stroke outline for architectural depth
  ctx.lineWidth = 3;
  ctx.strokeStyle = primaryHex;
  ctx.globalAlpha = 0.35;
  ctx.strokeText(word, canvas.width / 2, canvas.height / 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a sharp glassmorphic mini-card texture for floating SQL / KPI snippets in 3D space.
 */
export function createCodeFragmentTexture(
  header: string,
  lines: string[],
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Dark translucent card base
  ctx.fillStyle = 'rgba(7, 14, 30, 0.86)';
  roundRect(ctx, 8, 8, 496, 240, 20);
  ctx.fill();

  ctx.lineWidth = 2;
  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.45;
  roundRect(ctx, 8, 8, 496, 240, 20);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Header
  ctx.fillStyle = accentHex;
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillText(header, 30, 52);

  // Code / KPI lines
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '400 21px "JetBrains Mono", monospace';
  lines.forEach((line, idx) => {
    ctx.fillText(line, 30, 100 + idx * 36);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
