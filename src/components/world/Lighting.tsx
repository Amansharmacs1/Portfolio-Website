interface LightingProps {
  isMobile: boolean;
}

export function Lighting({ isMobile }: LightingProps) {
  const shadowSize = isMobile ? 1024 : 2048;

  return (
    <>
      {/* Soft sky and atmospheric depth */}
      <color attach="background" args={['#dbe7f3']} />
      <fog attach="fog" args={['#dbe7f3', 68, 138]} />

      {/* Warm daytime sky-to-stone bounce */}
      <hemisphereLight args={['#f0f7ff', '#e4d8c8', 0.95]} />

      {/* Soft ambient fill so interiors and shadows never look pitch black */}
      <ambientLight intensity={0.35} color="#fff7ed" />

      {/* Main warm golden-daytime sunlight with crisp soft shadows */}
      <directionalLight
        position={[32, 46, 28]}
        intensity={1.75}
        color="#fff4e0"
        castShadow
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={5}
        shadow-camera-far={125}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={48}
        shadow-camera-bottom={-48}
        shadow-bias={-0.0005}
      />

      {/* Cool sky rim fill from opposite angle for architectural definition */}
      <directionalLight position={[-28, 22, -24]} intensity={0.42} color="#bfdbfe" />
    </>
  );
}
