import { SOCIAL_SHOPS, type BuildingConfig } from '../../data/buildings';
import { ArchitecturalSign } from './ArchitecturalSign';
import { Storefront } from './Storefront';

interface SubBuildingProps {
  config: BuildingConfig;
  isHighlighted: boolean;
}

/**
 * Commercial street row featuring five stylized mini-storefronts:
 * GitHub, LinkedIn, LeetCode, CONTACT, and RESUME.
 */
export function SocialPlaza({ config, isHighlighted }: SubBuildingProps) {
  return (
    <group>
      {/* Continuous pedestrian street curb & stone arcade */}
      <mesh position={[0, 0.14, 0.2]} castShadow receiveShadow>
        <boxGeometry args={[15.2, 0.28, 6.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.82} />
      </mesh>

      {/* Five distinct boutique storefronts arranged in a street row */}
      {SOCIAL_SHOPS.map((shop, idx) => {
        const x = (idx - 2) * 2.95;
        return (
          <Storefront
            key={shop.label}
            label={shop.label}
            accentColor={shop.accent}
            awningColor={shop.awning}
            position={[x, 0.28, -0.3]}
            isHighlighted={isHighlighted}
          />
        );
      })}

      {/* Overhead street district header sign */}
      <ArchitecturalSign
        text={config.signText}
        subtitle="CONNECT & LINKS STREET"
        width={5.2}
        height={1.0}
        bgColor="#0f172a"
        accentColor="#38bdf8"
        position={[0, 5.15, 1.9]}
        emissiveIntensity={isHighlighted ? 0.65 : 0.32}
      />
    </group>
  );
}
