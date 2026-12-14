'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { pointerStore, damp } from '@/lib/motion';
import { OBJECT_POSITIONS } from '@/data/cameraPath';

export default function MediaViewport3D({
  isVisible = true,
  isLight = false,
}: {
  isVisible?: boolean;
  isLight?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const waveGroupRef = useRef<THREE.Group>(null);
  const recLedRef = useRef<THREE.Mesh>(null);

  const pos = OBJECT_POSITIONS['creative-media'];

  // Soundwave bars data (16 procedural audio bars)
  const waveBars = useMemo(() => {
    return Array.from({ length: 16 }, (_, i) => ({
      x: (i - 7.5) * 0.18,
      baseH: 0.2 + Math.sin(i * 0.6) * 0.15,
      speed: 2.5 + (i % 5) * 0.8,
    }));
  }, []);

  useFrame((state, delta) => {
    if (!isVisible || !groupRef.current) return;
    const dt = Math.min(delta, 0.1);
    const time = state.clock.getElapsedTime();

    // Subtle pointer parallax tilt
    const targetRotX = pointerStore.y * 0.15;
    const targetRotY = pointerStore.x * 0.2;
    groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, 4, dt);
    groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotY, 4, dt);

    // Rotate concentric lens aperture rings
    if (ringOuterRef.current) {
      ringOuterRef.current.rotation.z += dt * 0.4;
    }
    if (ringInnerRef.current) {
      ringInnerRef.current.rotation.z -= dt * 0.6;
    }

    // Animate REC light blink
    if (recLedRef.current) {
      const blink = Math.sin(time * 4) > 0 ? 1 : 0.2;
      (recLedRef.current.material as THREE.MeshBasicMaterial).opacity = blink;
    }

    // Animate soundwave bars height
    if (waveGroupRef.current) {
      waveGroupRef.current.children.forEach((child, i) => {
        const bar = waveBars[i];
        if (bar) {
          const dynamicScale = Math.max(0.2, Math.sin(time * bar.speed + i) * 0.8 + 1.0);
          child.scale.y = dynamicScale;
        }
      });
    }
  });

  return (
    <group ref={groupRef} position={pos}>
      {/* 1. Outer Titanium Cinema Aperture Ring */}
      <mesh ref={ringOuterRef}>
        <ringGeometry args={[2.2, 2.35, 32]} />
        <meshBasicMaterial
          color="#3B82F6"
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 2. Inner Concentric Lens Guide Ring */}
      <mesh ref={ringInnerRef}>
        <ringGeometry args={[1.6, 1.72, 24]} />
        <meshBasicMaterial
          color={isLight ? '#0284C7' : '#06B6D4'}
          transparent
          opacity={isLight ? 0.72 : 0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 3. Central Lens Core (Glass disc) */}
      <mesh position={[0, 0, -0.05]}>
        <circleGeometry args={[1.4, 32]} />
        <meshBasicMaterial
          color={isLight ? '#0F172A' : '#070914'}
          transparent
          opacity={isLight ? 0.75 : 0.8}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 4. Film Frame Aspect Ratio Crosshairs (9:16 and 16:9 guides) */}
      <lineSegments>
        <edgesGeometry
          args={[new THREE.BoxGeometry(3.6, 2.02, 0.05)]} // 16:9 Frame
        />
        <lineBasicMaterial color={isLight ? '#1D4ED8' : '#ffffff'} transparent opacity={isLight ? 0.5 : 0.2} />
      </lineSegments>

      <lineSegments>
        <edgesGeometry
          args={[new THREE.BoxGeometry(1.6, 2.84, 0.05)]} // 9:16 Vertical Reel Frame
        />
        <lineBasicMaterial color={isLight ? '#0284C7' : '#06B6D4'} transparent opacity={isLight ? 0.75 : 0.4} />
      </lineSegments>

      {/* 5. Glowing REC Indicator LED */}
      <mesh ref={recLedRef} position={[-1.6, 1.3, 0.1]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial color="#ef4444" transparent opacity={1} />
      </mesh>

      {/* 6. Sound Waveform Bars Below Lens */}
      <group ref={waveGroupRef} position={[0, -1.8, 0]}>
        {waveBars.map((bar, idx) => (
          <mesh key={idx} position={[bar.x, 0, 0]}>
            <boxGeometry args={[0.08, 0.6, 0.02]} />
            <meshBasicMaterial
              color={
                isLight
                  ? idx % 2 === 0
                    ? '#1D4ED8'
                    : '#0284C7'
                  : idx % 2 === 0
                  ? '#3B82F6'
                  : '#06B6D4'
              }
              transparent
              opacity={isLight ? 0.85 : 0.6}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
