export type QualityTier = 'high' | 'balanced' | 'performance';

export interface QualitySettings {
  tier: QualityTier;
  isMobile: boolean;
  dpr: [number, number];
  shadowMapSize: number;
  cloudsEnabled: boolean;
  motesCount: number;
  snowCount: number;
  fountainSprayCount: number;
  npcsEnabled: boolean;
  fullInteriorProps: boolean;
  anisotropy: number;
  antialias: boolean;
}

export function detectMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
}

export function detectQualityTier(): QualityTier {
  if (typeof window === 'undefined') return 'high';
  const isMobile = detectMobileViewport();
  if (isMobile) return 'performance';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;

  if (prefersReducedMotion || cores <= 4 || memory <= 4 || window.innerWidth < 1280) {
    return 'balanced';
  }
  return 'high';
}

export function getQualitySettings(tier: QualityTier, isMobile: boolean): QualitySettings {
  if (tier === 'performance' || isMobile) {
    return {
      tier: 'performance',
      isMobile: true,
      dpr: [1, 1.25],
      shadowMapSize: 1024,
      cloudsEnabled: false,
      motesCount: 18,
      snowCount: 130,
      fountainSprayCount: 16,
      npcsEnabled: false,
      fullInteriorProps: false,
      anisotropy: 2,
      antialias: true,
    };
  }

  if (tier === 'balanced') {
    return {
      tier: 'balanced',
      isMobile: false,
      dpr: [1, 1.5],
      shadowMapSize: 1536,
      cloudsEnabled: true,
      motesCount: 32,
      snowCount: 240,
      fountainSprayCount: 24,
      npcsEnabled: true,
      fullInteriorProps: true,
      anisotropy: 3,
      antialias: true,
    };
  }

  return {
    tier: 'high',
    isMobile: false,
    dpr: [1, 1.75],
    shadowMapSize: 2048,
    cloudsEnabled: true,
    motesCount: 55,
    snowCount: 380,
    fountainSprayCount: 36,
    npcsEnabled: true,
    fullInteriorProps: true,
    anisotropy: 4,
    antialias: true,
  };
}
