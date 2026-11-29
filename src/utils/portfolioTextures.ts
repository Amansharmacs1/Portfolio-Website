import { useEffect, useState } from 'react';
import * as THREE from 'three';

const loader = new THREE.TextureLoader();
const imageTextureCache = new Map<string, THREE.Texture>();
const imageAspectCache = new Map<string, number>();
const aspectListeners = new Map<string, Set<(aspect: number) => void>>();
const plaqueTextureCache = new Map<string, THREE.CanvasTexture>();
let preferredAnisotropy = 4;

export function setTextureAnisotropy(anisotropy: number) {
  preferredAnisotropy = Math.max(1, Math.min(8, anisotropy));
}

function notifyAspectListeners(path: string, aspect: number) {
  imageAspectCache.set(path, aspect);
  const listeners = aspectListeners.get(path);
  if (listeners) {
    listeners.forEach((cb) => cb(aspect));
  }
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
 * recording natural aspect ratios and falling back cleanly if an asset fails to load.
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
      const img = loaded.image as { naturalWidth?: number; naturalHeight?: number; width?: number; height?: number } | undefined;
      const w = img?.naturalWidth || img?.width || 0;
      const h = img?.naturalHeight || img?.height || 0;
      if (w > 0 && h > 0) {
        notifyAspectListeners(path, w / h);
      }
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
      notifyAspectListeners(path, 512 / 320);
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
 * React hook returning the cached texture and its natural width/height aspect ratio
 * so 3D frames always render images in their true unstretched proportions.
 */
export function usePortfolioTexture(path?: string): {
  texture: THREE.Texture | null;
  aspect: number | null;
} {
  const [aspect, setAspect] = useState<number | null>(() =>
    path ? imageAspectCache.get(path) ?? null : null
  );

  const texture = path ? getPortfolioTexture(path) : null;

  useEffect(() => {
    if (!path) {
      setAspect(null);
      return;
    }

    const existing = imageAspectCache.get(path);
    if (existing) {
      setAspect(existing);
      return;
    }

    // Check if image element already finished decoding synchronously
    const cachedTex = imageTextureCache.get(path);
    const img = cachedTex?.image as
      | { naturalWidth?: number; naturalHeight?: number; width?: number; height?: number }
      | undefined;
    const w = img?.naturalWidth || img?.width || 0;
    const h = img?.naturalHeight || img?.height || 0;
    if (w > 0 && h > 0) {
      const ratio = w / h;
      imageAspectCache.set(path, ratio);
      setAspect(ratio);
      return;
    }

    let set = aspectListeners.get(path);
    if (!set) {
      set = new Set();
      aspectListeners.set(path, set);
    }
    const listener = (ratio: number) => setAspect(ratio);
    set.add(listener);

    return () => {
      set?.delete(listener);
    };
  }, [path]);

  return { texture, aspect };
}

/**
 * Generates clean, unstretched editorial nameplates and display cards whose pixel
 * dimensions strictly match the target 3D plane's aspect ratio (targetWidth / targetHeight).
 */
export function getPlaqueTexture(
  title: string,
  subtitle: string | undefined,
  accentColor: string,
  variant: 'light' | 'dark' = 'light',
  targetWidth: number = 4,
  targetHeight: number = 1
): THREE.CanvasTexture {
  const aspect = Math.max(0.5, targetWidth / Math.max(0.1, targetHeight));
  const key = `${title}|${subtitle ?? ''}|${accentColor}|${variant}|${aspect.toFixed(2)}`;
  const cached = plaqueTextureCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = Math.max(128, Math.round(1024 / aspect));
  const ctx = canvas.getContext('2d')!;

  const h = canvas.height;
  const w = canvas.width;

  ctx.fillStyle = variant === 'light' ? '#f8fafc' : '#172030';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = variant === 'light' ? '#cbd5e1' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = Math.max(4, Math.round(h * 0.025));
  const bw = ctx.lineWidth / 2;
  ctx.strokeRect(bw, bw, w - ctx.lineWidth, h - ctx.lineWidth);

  // Left accent bar scaled cleanly to canvas height
  const padY = Math.round(h * 0.14);
  const padX = Math.round(h * 0.12) + 12;
  ctx.fillStyle = accentColor;
  ctx.fillRect(padX, padY, 12, h - padY * 2);

  const textX = padX + 32;
  const maxTextWidth = w - textX - 32;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  let fontSize = Math.round(subtitle ? h * 0.24 : h * 0.34);
  fontSize = Math.min(72, Math.max(24, fontSize));
  ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  while (ctx.measureText(title).width > maxTextWidth && fontSize > 20) {
    fontSize -= 2;
    ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  }

  ctx.fillStyle = variant === 'light' ? '#0f172a' : '#f8fafc';
  ctx.fillText(title, textX, subtitle ? h * 0.38 : h * 0.5);

  if (subtitle) {
    let subSize = Math.min(42, Math.max(18, Math.round(h * 0.14)));
    ctx.font = `500 ${subSize}px "Inter", system-ui, sans-serif`;
    while (ctx.measureText(subtitle).width > maxTextWidth && subSize > 14) {
      subSize -= 2;
      ctx.font = `500 ${subSize}px "Inter", system-ui, sans-serif`;
    }
    ctx.fillStyle = variant === 'light' ? '#475569' : '#cbd5e1';
    ctx.fillText(subtitle, textX, h * 0.68);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = preferredAnisotropy;
  texture.needsUpdate = true;
  plaqueTextureCache.set(key, texture);
  return texture;
}
