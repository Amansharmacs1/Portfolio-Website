interface LightingProps {
  shadowMapSize?: number;
}

export function Lighting({ shadowMapSize = 2048 }: LightingProps) {
  const shadowSize = shadowMapSize;

  return (
    <>
      {/* Soft afternoon sky and atmospheric depth */}
      <color attach="background" args={['#dce8f5']} />
      <fog attach="fog" args={['#dce8f5', 70, 145]} />

      {/* Warm afternoon sky-to-stone bounce */}
      <hemisphereLight args={['#f3f8ff', '#e4d5c3', 1.0]} />

      {/* Soft ambient fill so architectural recesses never turn muddy */}
      <ambientLight intensity={0.34} color="#fff7ed" />

      {/* Main sunny afternoon directional light with refined shadow normalBias */}
      <directionalLight
        position={[32, 46, 28]}
        intensity={1.82}
        color="#fff3dc"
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

      {/* Cool sky rim fill from opposite angle for clean silhouette separation */}
      <directionalLight position={[-28, 22, -24]} intensity={0.46} color="#bfdbfe" />
    </>
  );
}
