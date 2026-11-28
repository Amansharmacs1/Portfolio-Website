import { useCallback, useEffect, useRef } from 'react';
import { BUILDINGS, PLAYER_SPAWN, type BuildingId } from '../data/buildings';
import { resolveInteriorCollisions } from '../features/interiors/interiorLayouts';
import type { PlayerRuntimeState } from '../types/district';
import { resolveWorldCollisions } from '../utils/collision';
import { computeNavigationPath } from '../utils/navigation';

const WALK_SPEED = 8.4;
const INTERIOR_WALK_SPEED = 6.8;
const TURN_SPEED = 11.0;

export function createInitialPlayerState(): PlayerRuntimeState {
  return {
    x: PLAYER_SPAWN.position[0],
    z: PLAYER_SPAWN.position[2],
    rotationY: PLAYER_SPAWN.rotationY,
    isMoving: false,
    speed: 0,
    actionState: 'idle',
    actionUntil: 0,
    waypoints: [],
    targetMarker: null,
    joystickX: 0,
    joystickY: 0,
  };
}

export function usePlayerMovement(
  playerRef: React.MutableRefObject<PlayerRuntimeState>,
  cameraYawRef: React.MutableRefObject<{ yaw: number }>,
  enabled: boolean,
  activeInteriorId: BuildingId | null,
  onManualMove?: () => void
) {
  const keysRef = useRef<Record<string, boolean>>({});
  const onManualMoveRef = useRef(onManualMove);
  onManualMoveRef.current = onManualMove;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        keysRef.current[key] = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      keysRef.current[key] = false;
    };

    const handleBlur = () => {
      keysRef.current = {};
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

  const teleportPlayer = useCallback(
    (x: number, z: number, rotationY: number) => {
      const p = playerRef.current;
      p.x = x;
      p.z = z;
      p.rotationY = rotationY;
      p.isMoving = false;
      p.speed = 0;
      p.waypoints = [];
      p.targetMarker = null;
    },
    [playerRef]
  );

  const triggerCharacterAction = useCallback(
    (action: 'interacting' | 'entering', durationMs = 550) => {
      const p = playerRef.current;
      p.actionState = action;
      p.actionUntil = performance.now() + durationMs;
    },
    [playerRef]
  );

  const moveToPoint = useCallback(
    (goalX: number, goalZ: number) => {
      if (!enabled) return;
      const p = playerRef.current;
      if (activeInteriorId) {
        const [safeX, safeZ] = resolveInteriorCollisions(goalX, goalZ, activeInteriorId, 0.65);
        p.waypoints = [{ x: safeX, z: safeZ }];
        p.targetMarker = { x: safeX, z: safeZ, createdAt: performance.now() };
        return;
      }
      const path = computeNavigationPath(p.x, p.z, goalX, goalZ);
      p.waypoints = path;
      const finalWp = path[path.length - 1];
      if (finalWp) {
        p.targetMarker = {
          x: finalWp.x,
          z: finalWp.z,
          createdAt: performance.now(),
        };
      }
    },
    [activeInteriorId, enabled, playerRef]
  );

  const navigateToBuilding = useCallback(
    (buildingId: BuildingId) => {
      const b = BUILDINGS.find((item) => item.id === buildingId);
      if (!b) return;
      const p = playerRef.current;
      const path = computeNavigationPath(p.x, p.z, b.entryPoint[0], b.entryPoint[1]);
      p.waypoints = path;
      p.targetMarker = {
        x: b.entryPoint[0],
        z: b.entryPoint[1],
        createdAt: performance.now(),
      };
    },
    [playerRef]
  );

  const stepMovement = useCallback(
    (delta: number) => {
      const dt = Math.min(delta, 0.05);
      const p = playerRef.current;

      if (!enabled) {
        p.isMoving = false;
        p.speed = 0;
        if (performance.now() >= p.actionUntil) {
          p.actionState = 'idle';
        }
        return;
      }

      const keys = keysRef.current;
      let rawX = p.joystickX;
      let rawZ = p.joystickY;

      if (keys['w'] || keys['arrowup']) rawZ -= 1;
      if (keys['s'] || keys['arrowdown']) rawZ += 1;
      if (keys['a'] || keys['arrowleft']) rawX -= 1;
      if (keys['d'] || keys['arrowright']) rawX += 1;

      const hasManualInput = Math.abs(rawX) > 0.05 || Math.abs(rawZ) > 0.05;

      let moveX = 0;
      let moveZ = 0;

      if (hasManualInput) {
        if (p.waypoints.length > 0) {
          p.waypoints = [];
          p.targetMarker = null;
        }
        onManualMoveRef.current?.();

        const len = Math.hypot(rawX, rawZ);
        const nx = rawX / Math.max(1, len);
        const nz = rawZ / Math.max(1, len);

        const yaw = cameraYawRef.current.yaw;
        const cos = Math.cos(yaw);
        const sin = Math.sin(yaw);
        moveX = nx * cos + nz * sin;
        moveZ = -nx * sin + nz * cos;
      } else if (p.waypoints.length > 0) {
        const nextWp = p.waypoints[0];
        const dx = nextWp.x - p.x;
        const dz = nextWp.z - p.z;
        const dist = Math.hypot(dx, dz);

        if (dist < 0.32) {
          p.waypoints.shift();
          if (p.waypoints.length === 0) {
            p.targetMarker = null;
          }
        } else {
          moveX = dx / dist;
          moveZ = dz / dist;
        }
      }

      const moveMag = Math.hypot(moveX, moveZ);
      const currentSpeed = activeInteriorId ? INTERIOR_WALK_SPEED : WALK_SPEED;

      if (moveMag > 0.01) {
        const stepDist = currentSpeed * Math.min(1, moveMag) * dt;
        const nextX = p.x + (moveX / moveMag) * stepDist;
        const nextZ = p.z + (moveZ / moveMag) * stepDist;

        const [resolvedX, resolvedZ] = activeInteriorId
          ? resolveInteriorCollisions(nextX, nextZ, activeInteriorId)
          : resolveWorldCollisions(nextX, nextZ);

        const actualMove = Math.hypot(resolvedX - p.x, resolvedZ - p.z);
        p.x = resolvedX;
        p.z = resolvedZ;

        if (!hasManualInput && p.waypoints.length > 0 && actualMove < stepDist * 0.12) {
          p.waypoints = [];
          p.targetMarker = null;
        }

        const targetYaw = Math.atan2(moveX, moveZ);
        let diff = targetYaw - p.rotationY;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        p.rotationY += diff * Math.min(1, TURN_SPEED * dt);

        p.isMoving = actualMove > 0.002;
        p.speed = actualMove / Math.max(dt, 0.001);
        p.actionState = p.isMoving ? 'walking' : 'idle';
      } else {
        p.isMoving = false;
        p.speed = 0;
        p.actionState = performance.now() < p.actionUntil ? p.actionState : 'idle';
      }
    },
    [activeInteriorId, cameraYawRef, enabled, playerRef]
  );

  return {
    moveToPoint,
    navigateToBuilding,
    teleportPlayer,
    triggerCharacterAction,
    stepMovement,
  };
}
