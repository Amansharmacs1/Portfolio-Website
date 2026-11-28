interface InteriorLightingProps {
  accentColor: string;
  isMobile: boolean;
}

export function InteriorLighting({ accentColor, isMobile }: InteriorLightingProps) {
  return (
    <>
      <color attach="background" args={['#dfe7f0']} />
      <fog attach="fog" args={['#dfe7f0', 38, 82]} />

      <hemisphereLight args={['#ffffff', '#e6dfd3', 1.1]} />
      <ambientLight intensity={0.45} color="#fffaf0" />

      <directionalLight
        position={[14, 24, 16]}
        intensity={1.35}
        color="#fff7ea"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-bias={-0.0005}
      />

      {!isMobile && (
        <pointLight position={[0, 4.5, -2]} intensity={1.1} distance={18} color={accentColor} />
      )}
    </>
  );
}
