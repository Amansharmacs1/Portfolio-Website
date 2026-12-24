import { useEffect, useRef, useState } from 'react';
import { Minimize2, Map as MapIcon } from 'lucide-react';
import { BUILDINGS, WORLD_BOUNDS, type BuildingId } from '../../data/buildings';
import type { PlayerRuntimeState } from '../../types/district';

interface MiniMapProps {
  playerStateRef: React.MutableRefObject<PlayerRuntimeState>;
  selectedBuildingId: BuildingId | null;
  isMobile: boolean;
  onSelectBuilding: (id: BuildingId) => void;
}

const MAP_WIDTH = 192;
const MAP_HEIGHT = 184;

function worldToMap(x: number, z: number): { mx: number; my: number } {
  const nx = (x - WORLD_BOUNDS.minX) / (WORLD_BOUNDS.maxX - WORLD_BOUNDS.minX);
  const nz = (z - WORLD_BOUNDS.minZ) / (WORLD_BOUNDS.maxZ - WORLD_BOUNDS.minZ);
  return {
    mx: 14 + nx * (MAP_WIDTH - 28),
    my: 14 + nz * (MAP_HEIGHT - 28),
  };
}

export function MiniMap({
  playerStateRef,
  selectedBuildingId,
  isMobile,
  onSelectBuilding,
}: MiniMapProps) {
  const [collapsed, setCollapsed] = useState(isMobile);
  const playerMarkerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (collapsed) return;
    let rafId = 0;

    const updateMarker = () => {
      const p = playerStateRef.current;
      if (playerMarkerRef.current) {
        const { mx, my } = worldToMap(p.x, p.z);
        // Convert Three.js yaw (0 = +Z down, PI = -Z up, +PI/2 = +X right) to SVG degrees (0 = up)
        const deg = 180 - (p.rotationY * 180) / Math.PI;
        playerMarkerRef.current.setAttribute(
          'transform',
          `translate(${mx.toFixed(1)}, ${my.toFixed(1)}) rotate(${deg.toFixed(1)})`
        );
      }
      rafId = requestAnimationFrame(updateMarker);
    };

    rafId = requestAnimationFrame(updateMarker);
    return () => cancelAnimationFrame(rafId);
  }, [collapsed, playerStateRef]);

  const plazaCenter = worldToMap(0, 0);

  return (
    <div className="fixed bottom-4 right-4 z-20">
      {collapsed ? (
        <button
          type="button"
          onClick={() => setCollapsed(false)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f8fafc]/90 hover:bg-white backdrop-blur-md border border-white/80 shadow-md text-xs font-semibold text-[#172030] cursor-pointer"
        >
          <MapIcon className="w-3.5 h-3.5 text-[#0d9488]" />
          <span>Map</span>
        </button>
      ) : (
        <div className="rounded-2xl bg-[#f8fafc]/92 backdrop-blur-xl border border-white/85 shadow-xl p-2.5 w-[176px] sm:w-[216px]">
          <div className="flex items-center justify-between px-1 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0d9488]" />
              <span className="font-mono-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#334155]">
                District Map
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              className="p-1 rounded-lg hover:bg-slate-200/70 text-[#64748b] transition cursor-pointer"
              aria-label="Collapse minimap"
            >
              <Minimize2 className="w-3 h-3" />
            </button>
          </div>

          <svg
            viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
            className="w-full h-auto rounded-xl bg-[#d9e5d6] border border-slate-300/70 shadow-inner"
          >
            {/* District boundaries */}
            <rect
              x="10"
              y="10"
              width={MAP_WIDTH - 20}
              height={MAP_HEIGHT - 20}
              rx="8"
              fill="#cfe0cb"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />

            {/* North Compass Indicator */}
            <text x={MAP_WIDTH - 21} y="23" textAnchor="middle" fontSize="8" fontWeight="800" fill="#475569">
              N
            </text>

            {/* Primary roads */}
            <g stroke="#e6ebf2" strokeWidth="6" strokeLinecap="round">
              <line x1={plazaCenter.mx} y1="34" x2={plazaCenter.mx} y2="165" />
              <line x1={plazaCenter.mx} y1={plazaCenter.my} x2="46" y2="62" />
              <line x1={plazaCenter.mx} y1={plazaCenter.my} x2="146" y2="62" />
              <line x1={plazaCenter.mx} y1={plazaCenter.my} x2="42" y2="108" />
              <line x1={plazaCenter.mx} y1={plazaCenter.my} x2="150" y2="108" />
              <line x1={plazaCenter.mx} y1="138" x2="62" y2="148" />
              <line x1={plazaCenter.mx} y1="138" x2="130" y2="148" />
              <line x1={plazaCenter.mx} y1="54" x2="65" y2="43" strokeWidth="4" />
            </g>

            {/* Central plaza & fountain */}
            <circle
              cx={plazaCenter.mx}
              cy={plazaCenter.my}
              r="22"
              fill="#ede9e1"
              stroke="#64748b"
              strokeWidth="1"
            />
            <circle
              cx={plazaCenter.mx}
              cy={plazaCenter.my}
              r="14"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="0.7"
            />
            <circle cx={plazaCenter.mx} cy={plazaCenter.my} r="5.5" fill="#38bdf8" stroke="#0284c7" strokeWidth="0.8" />

            {/* Buildings */}
            {BUILDINGS.map((b) => {
              const { mx, my } = worldToMap(b.position[0], b.position[2]);
              const isSelected = selectedBuildingId === b.id;
              const w = Math.max(19, b.colliderHalfExtents[0] * 2.8);
              const h = Math.max(13, b.colliderHalfExtents[1] * 2.6);
              const rotDeg = (-b.rotationY * 180) / Math.PI;

              return (
                <g
                  key={b.id}
                  transform={`translate(${mx}, ${my})`}
                  onClick={() => onSelectBuilding(b.id)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <rect
                      x={-w / 2 - 3}
                      y={-h / 2 - 3}
                      width={w + 6}
                      height={h + 6}
                      rx="5"
                      transform={`rotate(${rotDeg})`}
                      fill="none"
                      stroke={b.accentColor}
                      strokeWidth="1.4"
                      opacity="0.65"
                    />
                  )}
                  <rect
                    x={-w / 2}
                    y={-h / 2}
                    width={w}
                    height={h}
                    rx="3"
                    transform={`rotate(${rotDeg})`}
                    fill={isSelected ? b.accentColor : b.isUnderConstruction ? '#fefce8' : '#f8fafc'}
                    stroke={b.accentColor}
                    strokeWidth={isSelected ? 2 : 1.5}
                    strokeDasharray={b.isUnderConstruction && !isSelected ? '3 2' : undefined}
                  />
                  <text
                    x="0"
                    y="2.8"
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="800"
                    fill={isSelected ? '#ffffff' : '#172030'}
                  >
                    {b.mapLabel}
                  </text>
                </g>
              );
            })}

            {/* Live Player Location + Facing Direction */}
            <g ref={playerMarkerRef} transform={`translate(${plazaCenter.mx}, ${plazaCenter.my})`}>
              <polygon points="0,-7.5 4.8,4.5 0,2 -4.8,4.5" fill="#0f172a" />
              <circle cx="0" cy="0" r="2.6" fill="#14b8a6" stroke="#ffffff" strokeWidth="1" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
