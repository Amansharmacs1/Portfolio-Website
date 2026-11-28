import type { MutableRefObject } from 'react';
import type * as THREE from 'three';
import type { BuildingId } from '../data/buildings';
import type { Waypoint } from '../utils/navigation';

export type CharacterActionState = 'idle' | 'walking' | 'interacting' | 'entering';

export interface TargetMarker {
  x: number;
  z: number;
  createdAt: number;
}

export interface PlayerRuntimeState {
  x: number;
  z: number;
  rotationY: number;
  isMoving: boolean;
  speed: number;
  actionState: CharacterActionState;
  actionUntil: number;
  waypoints: Waypoint[];
  targetMarker: TargetMarker | null;
  joystickX: number;
  joystickY: number;
}

export interface CameraRuntimeState {
  yaw: number;
  pitch: number;
  distance: number;
  isDragging: boolean;
}

export interface DistrictRuntimeRefs {
  player: MutableRefObject<PlayerRuntimeState>;
  camera: MutableRefObject<CameraRuntimeState>;
  playerGroup: MutableRefObject<THREE.Group | null>;
}

export interface DistrictInteractionState {
  hoveredBuildingId: BuildingId | null;
  selectedBuildingId: BuildingId | null;
  hoveredScreenPos: { x: number; y: number } | null;
}
