interface LightingProps {
  shadowMapSize?: number;
}

export function Lighting({ shadowMapSize = 2048 }: LightingProps) {
  const shadowSize = shadowMapSize;

  return (
    <>
      {/* Crisp winter daylight sky and atmospheric mist */}
      <color attach="background" args={['#dbe7f4']} />
      <fog attach="fog" args={['#dbe7f4', 65, 138]} />

      {/* Crisp winter sky-to-snow bounce */}
      <hemisphereLight args={['#f5f9ff', '#d8e3ee', 1.08]} />

      {/* Soft ambient fill so architectural recesses stay bright and crisp */}
      <ambientLight intensity={0.38} color="#f8fafc" />

      {/* Pale winter sun directional light with soft shadows */}
      <directionalLight
        position={[32, 46, 28]}
        intensity={1.74}
        color="#fff8ec"
        castShadow
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={5}
        shadow-camera-far={125}
        shadow-camera-left={-48}
        shadow-camera-right={48}
        shadow-camera-top={48}
        shadow-camera-bottom={-48}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
      />

      {/* Cool winter sky rim fill from opposite angle */}
      <directionalLight position={[-28, 22, -24]} intensity={0.52} color="#cfe4ff" />
    </>
  );
}
