import { useMemo } from 'react';
import * as THREE from 'three';

interface ArchitecturalSignProps {
  text: string;
  subtitle?: string;
  width?: number;
  height?: number;
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
  emissiveIntensity?: number;
}

const textureCache = new Map<string, THREE.CanvasTexture>();

function getSignTexture(
  text: string,
  subtitle: string | undefined,
  bgColor: string,
  textColor: string,
  accentColor: string,
  aspect: number
): THREE.CanvasTexture {
  const key = `${text}|${subtitle ?? ''}|${bgColor}|${textColor}|${accentColor}|${aspect.toFixed(2)}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = Math.max(256, Math.round(1024 / aspect));
  const ctx = canvas.getContext('2d')!;

  // Background panel
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle architectural border
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  // Accent bar at bottom
  ctx.fillStyle = accentColor;
  ctx.fillRect(24, canvas.height - 22, canvas.width - 48, 10);

  // Primary Typography
  ctx.fillStyle = textColor;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const maxTextWidth = canvas.width - 96;
  let fontSize = subtitle ? Math.round(canvas.height * 0.34) : Math.round(canvas.height * 0.44);
  ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  while (ctx.measureText(text).width > maxTextWidth && fontSize > 26) {
    fontSize -= 4;
    ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", "Inter", system-ui, sans-serif`;
  }

  const mainY = subtitle ? canvas.height * 0.41 : canvas.height * 0.49;
  ctx.fillText(text, canvas.width / 2, mainY);

  if (subtitle) {
    ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
    ctx.font = `600 ${Math.round(canvas.height * 0.16)}px "JetBrains Mono", monospace`;
    ctx.fillText(subtitle, canvas.width / 2, canvas.height * 0.72);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  textureCache.set(key, texture);
  return texture;
}

export function ArchitecturalSign({
  text,
  subtitle,
  width = 4.6,
  height = 1.05,
  bgColor = '#172030',
  textColor = '#f8fafc',
  accentColor = '#14b8a6',
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  emissiveIntensity = 0.25,
}: ArchitecturalSignProps) {
  const texture = useMemo(
    () => getSignTexture(text, subtitle, bgColor, textColor, accentColor, width / height),
    [text, subtitle, bgColor, textColor, accentColor, width, height]
  );

  return (
    <group position={position} rotation={rotation}>
      {/* Metallic backing frame */}
      <mesh castShadow>
        <boxGeometry args={[width + 0.16, height + 0.14, 0.16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} metalness={0.5} />
      </mesh>

      {/* Sign face */}
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={emissiveIntensity}
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>
    </group>
  );
}
