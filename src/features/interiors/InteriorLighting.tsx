interface InteriorLightingProps {
  accentColor: string;
  isMobile: boolean;
}

export function InteriorLighting({ accentColor, isMobile }: InteriorLightingProps) {
  return (
    <>
      <color attach="background" args={['#e2e8f0']} />

      {/* Warm bright museum/gallery bounce lighting */}
      <hemisphereLight args={['#ffffff', '#e6dfd3', 1.25]} />
      <ambientLight intensity={0.55} color="#fffaf2" />

      {/* Soft overhead gallery key light */}
      <directionalLight
        position={[6, 5.4, 6]}
        intensity={0.95}
        color="#fff8eb"
        castShadow={!isMobile}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0005}
      />

      {!isMobile && (
        <>
          <pointLight position={[0, 5.2, -3]} intensity={1.4} distance={18} color="#fff7ed" />
          <pointLight position={[0, 4.8, 3.5]} intensity={0.9} distance={16} color={accentColor} />
        </>
      )}
    </>
  );
}
