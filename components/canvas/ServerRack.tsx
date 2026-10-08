'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, damp, motionTelemetry } from '@/lib/motion';
import { DIR_SIGN } from '@/data/cameraPath';

export default function ServerRack({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const unitsRef = useRef<THREE.InstancedMesh>(null);
  const ledsRef = useRef<THREE.InstancedMesh>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  const unitCount = 6; // <= 8 units (§8.2)
  const ledsPerUnit = 12;
  const totalLeds = unitCount * ledsPerUnit; // 72 <= 96 cap

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Compute unit positions and LED positions
  const { unitPositions, ledPositions } = useMemo(() => {
    const uPos: THREE.Vector3[] = [];
    const lPos: { pos: THREE.Vector3; unitIdx: number; ledIdx: number }[] = [];

    const startY = 1.8;
    const spacingY = 0.7;

    for (let u = 0; u < unitCount; u++) {
      const y = startY - u * spacingY;
      uPos.push(new THREE.Vector3(0, y, 0));

      for (let l = 0; l < ledsPerUnit; l++) {
        const lx = -1.4 + l * 0.25;
        const ly = y;
        const lz = 0.52; // slightly in front of unit face
        lPos.push({
          pos: new THREE.Vector3(lx, ly, lz),
          unitIdx: u,
          ledIdx: l,
        });
      }
    }

    return { unitPositions: uPos, ledPositions: lPos };
  }, []);

  useFrame((state, delta) => {
    if (!isVisible) return;
    const dt = Math.min(delta, 0.1);
    elapsedRef.current += dt;

    const powerOnDuration = motionConfig.powerOnDurations.serverRack;
    const progress = Math.min(1, elapsedRef.current / powerOnDuration);

    if (progress >= 1.0 && !formedRef.current) {
      formedRef.current = true;
      motionTelemetry.sceneFormedState['cloud-operations'] = true;
    }
    motionTelemetry.scenePowerOnElapsed['cloud-operations'] = elapsedRef.current;

    // 1. Units slide in from depth with staggered 40 ms springs (§2.1 item 2)
    if (unitsRef.current) {
      unitPositions.forEach((pos, idx) => {
        const delay = idx * 0.04;
        const uProg = Math.min(1, Math.max(0, (elapsedRef.current - delay) / 0.6));
        const smoothP = uProg * uProg * (3 - 2 * uProg);

        // Slide from z = -4 into z = 0
        const z = THREE.MathUtils.lerp(-4, 0, smoothP);
        dummy.position.set(pos.x, pos.y, z);
        dummy.scale.set(3.2, 0.55, 1.0);
        dummy.updateMatrix();
        unitsRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      unitsRef.current.instanceMatrix.needsUpdate = true;
    }

    // 2. LEDs ignite in ripple and blink (§2.1 item 2 & §5.3)
    if (ledsRef.current) {
      ledPositions.forEach((item, idx) => {
        const rippleDelay = item.unitIdx * 0.05 + item.ledIdx * 0.02;
        const ignited = elapsedRef.current > 0.4 + rippleDelay;

        // Random organic LED blinking after ignite
        const blink = ignited && Math.sin(elapsedRef.current * 8 + idx * 1.7) > -0.3;
        const scale = blink ? 0.04 : ignited ? 0.02 : 0;

        dummy.position.copy(item.pos);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        ledsRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      ledsRef.current.instanceMatrix.needsUpdate = true;
    }

    // 3. Cursor tilt and slow orbit (§2.1 item 5)
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? 0.3
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180)) + 0.35;

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotY, motionConfig.cursor.lambda, dt);
    }
  });

  return (
    <group ref={groupRef} position={[-6 * DIR_SIGN, 0, -90]} visible={isVisible}>
      {/* Outer rack frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.4, 4.4, 1.1]} />
        <meshStandardMaterial
          color="#07090f"
          roughness={0.4}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      {/* Instanced Server Rack Units (1 draw call) */}
      <instancedMesh
        ref={unitsRef}
        args={[undefined, undefined, unitCount]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#111420"
          roughness={0.3}
          metalness={0.7}
        />
      </instancedMesh>

      {/* Instanced Blinking Emissive LEDs (1 draw call) */}
      <instancedMesh
        ref={ledsRef}
        args={[undefined, undefined, totalLeds]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#c6ff3d" />
      </instancedMesh>
    </group>
  );
}
