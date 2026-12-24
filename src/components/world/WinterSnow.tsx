import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WinterSnowProps {
  count?: number;
}

function createSnowflakeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
  grad.addColorStop(0.45, 'rgba(241, 248, 255, 0.72)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Lightweight city-wide snowfall in a single Points draw call.
 * Gently drifts flakes across the entire 3D marketplace without obscuring UI or landmarks.
 */
export function WinterSnow({ count = 340 }: WinterSnowProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const spriteTexture = useMemo(() => createSnowflakeTexture(), []);

  const { geometry, speeds, phases, baseX } = useMemo(() => {
    const safeCount = Math.max(40, count);
    const positions = new Float32Array(safeCount * 3);
    const fallSpeeds = new Float32Array(safeCount);
    const swayPhases = new Float32Array(safeCount);
    const originX = new Float32Array(safeCount);

    for (let i = 0; i < safeCount; i++) {
      const x = (Math.random() - 0.5) * 86;
      const y = 0.25 + Math.random() * 25;
      const z = (Math.random() - 0.5) * 82;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      originX[i] = x;
      fallSpeeds[i] = 1.05 + Math.random() * 1.15;
      swayPhases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { geometry: geo, speeds: fallSpeeds, phases: swayPhases, baseX: originX };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useEffect(() => {
    return () => {
      spriteTexture.dispose();
    };
  }, [spriteTexture]);

  useFrame(({ clock }, delta) => {
    if (!pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    const t = clock.elapsedTime;
    const posAttr = pointsRef.current.geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const total = posAttr.count;

    for (let i = 0; i < total; i++) {
      const idx = i * 3;
      let y = arr[idx + 1] - speeds[i] * dt;
      if (y < 0.15) {
        y = 25.2;
      }
      arr[idx + 1] = y;
      arr[idx] = baseX[i] + Math.sin(t * 0.75 + phases[i]) * 0.55;
      arr[idx + 2] += Math.cos(t * 0.55 + phases[i]) * 0.12 * dt;
      if (arr[idx + 2] > 41) arr[idx + 2] = -41;
      else if (arr[idx + 2] < -41) arr[idx + 2] = 41;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        map={spriteTexture}
        color="#ffffff"
        size={0.34}
        transparent
        opacity={0.78}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
