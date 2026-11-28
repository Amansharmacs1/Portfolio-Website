import { useMemo } from 'react';
import { getPlaqueTexture, getPortfolioTexture } from '../../utils/portfolioTextures';

interface WallScreenPanelProps {
  title: string;
  subtitle?: string;
  imagePath?: string;
  accentColor: string;
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  isHighlighted?: boolean;
}

/**
 * Wall-mounted framed exhibition display with top gallery light hood,
 * real portfolio visual (when provided), and integrated museum nameplate.
 */
export function WallScreenPanel({
  title,
  subtitle,
  imagePath,
  accentColor,
  position,
  rotationY = 0,
  width = 3.2,
  height = 1.85,
  isHighlighted = false,
}: WallScreenPanelProps) {
  const screenTexture = useMemo(
    () => (imagePath ? getPortfolioTexture(imagePath) : null),
    [imagePath]
  );
  const plaqueTexture = useMemo(
    () => getPlaqueTexture(title, subtitle, accentColor, 'light'),
    [title, subtitle, accentColor]
  );

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Architectural backing frame */}
      <mesh position={[0, 0, 0.05]} castShadow>
        <boxGeometry args={[width + 0.24, height + 0.24, 0.1]} />
        <meshStandardMaterial color="#1e293b" roughness={0.42} metalness={0.45} />
      </mesh>

      {/* Screen surface */}
      <mesh position={[0, 0, 0.11]}>
        <planeGeometry args={[width, height]} />
        {screenTexture ? (
          <meshStandardMaterial
            map={screenTexture}
            emissive="#ffffff"
            emissiveMap={screenTexture}
            emissiveIntensity={isHighlighted ? 0.32 : 0.18}
            roughness={0.3}
          />
        ) : (
          <meshStandardMaterial color="#f8fafc" roughness={0.45} />
        )}
      </mesh>

      {/* Top gallery light hood */}
      <mesh position={[0, height / 2 + 0.16, 0.18]} castShadow>
        <boxGeometry args={[width * 0.65, 0.07, 0.24]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh position={[0, height / 2 + 0.12, 0.22]}>
        <boxGeometry args={[width * 0.58, 0.025, 0.08]} />
        <meshStandardMaterial
          color="#fffbeb"
          emissive="#fde68a"
          emissiveIntensity={isHighlighted ? 1.0 : 0.55}
        />
      </mesh>

      {/* Integrated museum nameplate directly below bezel */}
      <mesh position={[0, -height / 2 - 0.36, 0.06]}>
        <boxGeometry args={[Math.min(width, 2.6), 0.44, 0.06]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.36, 0.095]}>
        <planeGeometry args={[Math.min(width, 2.6) - 0.08, 0.38]} />
        <meshStandardMaterial map={plaqueTexture} roughness={0.4} />
      </mesh>
    </group>
  );
}

interface ExhibitionDeskStationProps {
  title: string;
  subtitle?: string;
  imagePath?: string;
  accentColor: string;
  isHighlighted: boolean;
  deskWidth?: number;
}

/**
 * Grounded architectural exhibition desk with solid steel legs, oak/ivory tabletop,
 * aluminum monitor stand arm holding a tilted screen, and integrated desk nameplate.
 */
export function ExhibitionDeskStation({
  title,
  subtitle,
  imagePath,
  accentColor,
  isHighlighted,
  deskWidth = 2.05,
}: ExhibitionDeskStationProps) {
  const screenTexture = useMemo(
    () => (imagePath ? getPortfolioTexture(imagePath) : null),
    [imagePath]
  );
  const plaqueTexture = useMemo(
    () => getPlaqueTexture(title, subtitle, accentColor, 'light'),
    [title, subtitle, accentColor]
  );

  return (
    <group>
      {/* Steel desk legs */}
      {[
        [-deskWidth / 2 + 0.12, 0.42, -0.4],
        [deskWidth / 2 - 0.12, 0.42, -0.4],
        [-deskWidth / 2 + 0.12, 0.42, 0.4],
        [deskWidth / 2 - 0.12, 0.42, 0.4],
      ].map((pos, idx) => (
        <mesh key={idx} position={pos as [number, number, number]} castShadow>
          <boxGeometry args={[0.07, 0.84, 0.07]} />
          <meshStandardMaterial color="#334155" metalness={0.55} roughness={0.4} />
        </mesh>
      ))}

      {/* Desk privacy apron & front accent bar */}
      <mesh position={[0, 0.62, -0.36]} castShadow>
        <boxGeometry args={[deskWidth - 0.16, 0.38, 0.05]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
      </mesh>

      {/* Warm oak/ivory tabletop */}
      <mesh position={[0, 0.86, 0]} castShadow receiveShadow>
        <boxGeometry args={[deskWidth, 0.08, 1.0]} />
        <meshStandardMaterial color="#f5f0e6" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.86, 0.51]}>
        <boxGeometry args={[deskWidth - 0.1, 0.04, 0.02]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={isHighlighted ? 1.0 : 0.45}
        />
      </mesh>

      {/* Solid aluminum monitor stand base & neck */}
      <mesh position={[0, 0.92, -0.22]} castShadow>
        <boxGeometry args={[0.42, 0.04, 0.28]} />
        <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 1.22, -0.26]} castShadow>
        <boxGeometry args={[0.08, 0.58, 0.08]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* Mounted Monitor Display */}
      <group position={[0, 1.48, -0.18]} rotation={[-0.14, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.42, 0.86, 0.06]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[1.32, 0.76]} />
          {screenTexture ? (
            <meshStandardMaterial
              map={screenTexture}
              emissive="#ffffff"
              emissiveMap={screenTexture}
              emissiveIntensity={isHighlighted ? 0.34 : 0.2}
              roughness={0.25}
            />
          ) : (
            <meshStandardMaterial map={plaqueTexture} roughness={0.35} />
          )}
        </mesh>
      </group>

      {/* Sleek keyboard & desk prop */}
      <mesh position={[0, 0.915, 0.16]} castShadow>
        <boxGeometry args={[0.62, 0.025, 0.22]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>

      {/* Integrated Front Desk Nameplate */}
      <mesh position={[0, 0.55, 0.45]}>
        <boxGeometry args={[1.5, 0.36, 0.04]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.55, 0.475]}>
        <planeGeometry args={[1.44, 0.32]} />
        <meshStandardMaterial map={plaqueTexture} roughness={0.4} />
      </mesh>
    </group>
  );
}

interface ExhibitionKioskProps {
  title: string;
  subtitle?: string;
  imagePath?: string;
  accentColor: string;
  isHighlighted: boolean;
}

/**
 * Grounded museum lectern / kiosk pedestal with solid stone base,
 * angled integrated screen, and front plaque.
 */
export function ExhibitionKiosk({
  title,
  subtitle,
  imagePath,
  accentColor,
  isHighlighted,
}: ExhibitionKioskProps) {
  const screenTexture = useMemo(
    () => (imagePath ? getPortfolioTexture(imagePath) : null),
    [imagePath]
  );
  const plaqueTexture = useMemo(
    () => getPlaqueTexture(title, subtitle, accentColor, 'light'),
    [title, subtitle, accentColor]
  );

  return (
    <group>
      {/* Solid stepped pedestal base */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.16, 1.05]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.22, 0.94, 0.82]} />
        <meshStandardMaterial color="#f8fafc" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.1, 0]}>
        <boxGeometry args={[1.24, 0.05, 0.84]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={isHighlighted ? 1.0 : 0.42}
        />
      </mesh>

      {/* Solid angled display lectern mounted directly onto pedestal top */}
      <group position={[0, 1.38, -0.05]} rotation={[-0.38, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.38, 0.84, 0.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.45} />
        </mesh>
        <mesh position={[0, 0, 0.056]}>
          <planeGeometry args={[1.28, 0.74]} />
          {screenTexture ? (
            <meshStandardMaterial
              map={screenTexture}
              emissive="#ffffff"
              emissiveMap={screenTexture}
              emissiveIntensity={isHighlighted ? 0.35 : 0.2}
              roughness={0.25}
            />
          ) : (
            <meshStandardMaterial map={plaqueTexture} roughness={0.35} />
          )}
        </mesh>
      </group>

      {/* Front pedestal nameplate */}
      <mesh position={[0, 0.66, 0.42]}>
        <planeGeometry args={[1.1, 0.28]} />
        <meshStandardMaterial map={plaqueTexture} roughness={0.4} />
      </mesh>
    </group>
  );
}

interface GlassTrophyCaseProps {
  title: string;
  subtitle?: string;
  accentColor?: string;
  isHighlighted: boolean;
}

export function GlassTrophyCase({
  title,
  subtitle,
  accentColor = '#f59e0b',
  isHighlighted,
}: GlassTrophyCaseProps) {
  const plaqueTexture = useMemo(
    () => getPlaqueTexture(title, subtitle, accentColor, 'light'),
    [title, subtitle, accentColor]
  );

  return (
    <group>
      {/* Stone museum plinth */}
      <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.05, 1.04, 1.05]} />
        <meshStandardMaterial color="#f5efe4" roughness={0.62} />
      </mesh>
      {/* Brass nameplate on plinth */}
      <mesh position={[0, 0.65, 0.535]}>
        <planeGeometry args={[0.92, 0.24]} />
        <meshStandardMaterial map={plaqueTexture} roughness={0.4} />
      </mesh>

      {/* Trophy sculpture inside glass */}
      <mesh position={[0, 1.12, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.24, 0.14, 14]} />
        <meshStandardMaterial color="#1e293b" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.38, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.1, 0.4, 16]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f59e0b"
          emissiveIntensity={isHighlighted ? 0.75 : 0.35}
          metalness={0.82}
          roughness={0.18}
        />
      </mesh>

      {/* Museum glass showcase hood */}
      <mesh position={[0, 1.46, 0]}>
        <boxGeometry args={[0.88, 0.84, 0.88]} />
        <meshStandardMaterial
          color="#fef3c7"
          transparent
          opacity={0.28}
          roughness={0.08}
          metalness={0.2}
        />
      </mesh>
    </group>
  );
}

export function IndoorPlant({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.22, 0.56, 12]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.68, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.45, 6]} />
        <meshStandardMaterial color="#78563c" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.02, 0]} castShadow>
        <dodecahedronGeometry args={[0.38, 1]} />
        <meshStandardMaterial color="#4f8f66" roughness={0.82} />
      </mesh>
      <mesh position={[0.16, 1.24, -0.08]} castShadow>
        <dodecahedronGeometry args={[0.24, 1]} />
        <meshStandardMaterial color="#67a87c" roughness={0.8} />
      </mesh>
    </group>
  );
}
