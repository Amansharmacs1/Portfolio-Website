import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const imageTextureCache = new Map<string, THREE.Texture>();
const plaqueTextureCache = new Map<string, THREE.CanvasTexture>();
let preferredAnisotropy = 4;

export function setTextureAnisotropy(anisotropy: number) {
  preferredAnisotropy = Math.max(1, Math.min(8, anisotropy));
}

function drawFallbackScreen(canvas: HTMLCanvasElement, label: string) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 4;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);
  ctx.fillStyle = '#14b8a6';
  ctx.fillRect(32, 32, 8, canvas.height - 64);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 28px "Plus Jakarta Sans", "Inter", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 58, canvas.height / 2 - 14);
  ctx.fillStyle = '#94a3b8';
  ctx.font = '500 18px "Inter", system-ui, sans-serif';
  ctx.fillText("Aman Sharma · Virtual World Exhibit", 58, canvas.height / 2 + 20);
}

/**
 * Loads and caches real portfolio images from /portfolio/* for 3D exhibition screens,
 * applying a clean CanvasTexture fallback if any image fails to load.
 */
export function getPortfolioTexture(path: string): THREE.Texture {
  const cached = imageTextureCache.get(path);
  if (cached) return cached;

  const tex = loader.load(
    path,
    (loaded) => {
      loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.anisotropy = preferredAnisotropy;
      loaded.needsUpdate = true;
    },
    undefined,
    () => {
      console.warn(`[PortfolioTexture] Failed to load "${path}", applying fallback exhibit card.`);
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 320;
      const cleanName = path.split('/').pop()?.replace(/\.\w+$/, '') ?? 'Exhibit Preview';
      drawFallbackScreen(canvas, cleanName);
      (tex as unknown as { image: HTMLCanvasElement }).image = canvas;
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.needsUpdate = true;
    }
  );
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = preferredAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  imageTextureCache.set(path, tex);
  return tex;
}

/**
 * Generates clean, editorial museum/gallery nameplates (light ivory or deep slate)
 * integrated onto architectural walls and furniture bezels.
 */
export function getPlaqueTexture(
  title: string,
  subtitle: string | undefined,
  accentColor: string,
  variant: 'light' | 'dark' = 'light'
): THREE.CanvasTexture {
  const key = `${title}|${subtitle ?? ''}|${accentColor}|${variant}`;
  const cached = plaqueTextureCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = variant === 'light' ? '#f8fafc' : '#172030';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = variant === 'light' ? '#cbd5e1' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);

  // Left accent bar
  ctx.fillStyle = accentColor;
  ctx.fillRect(16, 22, 10, canvas.height - 44);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  let fontSize = subtitle ? 44 : 52;
  ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  while (ctx.measureText(title).width > canvas.width - 72 && fontSize > 24) {
    fontSize -= 2;
    ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  }

  ctx.fillStyle = variant === 'light' ? '#0f172a' : '#f8fafc';
  ctx.fillText(title, 44, subtitle ? 72 : 96);

  if (subtitle) {
    ctx.fillStyle = variant === 'light' ? '#475569' : '#cbd5e1';
    ctx.font = `500 26px "Inter", system-ui, sans-serif`;
    ctx.fillText(subtitle, 44, 130);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = preferredAnisotropy;
  texture.needsUpdate = true;
  plaqueTextureCache.set(key, texture);
  return texture;
}
