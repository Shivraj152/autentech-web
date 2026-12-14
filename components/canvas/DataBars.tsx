'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, scrollStore, damp, motionTelemetry } from '@/lib/motion';
import { DIR_SIGN } from '@/data/cameraPath';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export default function DataBars({
  isVisible = true,
  isLight = false,
}: {
  isVisible?: boolean;
  isLight?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const instancedBarsRef = useRef<THREE.InstancedMesh>(null);
  const instancedCapsRef = useRef<THREE.InstancedMesh>(null);
  const gridFloorRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  const gridSize = 12; // 12x12 = 144 bars (budget ≤ 225 cap)
  const totalBars = gridSize * gridSize;

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Compute bar grid positions and distances from center for radial wave
  const barData = useMemo(() => {
    const data: { x: number; z: number; dist: number; baseHeight: number }[] = [];
    const spacing = 0.38;
    const half = (gridSize * spacing) / 2;

    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const x = c * spacing - half;
        const z = r * spacing - half;
        const dist = Math.sqrt(x * x + z * z);
        const baseHeight = 0.5 + Math.sin(r * 0.8) * 0.6 + Math.cos(c * 0.8) * 0.7 + 0.9;
        data.push({ x, z, dist, baseHeight });
      }
    }
    return data;
  }, []);

  useFrame((state, delta) => {
    if (!isVisible) return;
    const dt = Math.min(delta, 0.1);
    elapsedRef.current += dt;

    const powerOnDuration = motionConfig.powerOnDurations.dataBars;
    const progress = Math.min(1, elapsedRef.current / powerOnDuration);

    if (progress >= 1.0 && !formedRef.current) {
      formedRef.current = true;
      motionTelemetry.sceneFormedState['data-analytics'] = true;
    }
    motionTelemetry.scenePowerOnElapsed['data-analytics'] = elapsedRef.current;

    // 1. Volumetric bars and glowing caps rise with ripple wave
    const isNearScene = Math.abs(scrollStore.progress - 0.58) < 0.35;
    if (instancedBarsRef.current && instancedCapsRef.current && (isNearScene || !formedRef.current)) {
      barData.forEach((bar, idx) => {
        const waveDelay = bar.dist * 0.18;
        const localP = Math.min(1, Math.max(0, (elapsedRef.current - waveDelay) / 0.6));

        const overshootFactor = Math.sin(localP * Math.PI * 0.5) * (1.0 + (1.0 - localP) * 0.08);
        const springP = clamp01(overshootFactor);

        // Fluid organic height wave animation
        const liveWave = Math.sin(elapsedRef.current * 2.8 + bar.dist * 2.5) * 0.35;
        const targetHeight = (bar.baseHeight + liveWave) * springP;
        const height = Math.max(0.04, targetHeight);

        // Main Bar Body
        dummy.position.set(bar.x, height / 2 - 1.2, bar.z);
        dummy.scale.set(0.26, height, 0.26);
        dummy.updateMatrix();
        instancedBarsRef.current!.setMatrixAt(idx, dummy.matrix);

        // Glowing Neon Top Cap
        dummy.position.set(bar.x, height - 1.2 + 0.015, bar.z);
        dummy.scale.set(0.28, 0.03, 0.28);
        dummy.updateMatrix();
        instancedCapsRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      instancedBarsRef.current.instanceMatrix.needsUpdate = true;
      instancedCapsRef.current.instanceMatrix.needsUpdate = true;
    }

    // 2. Luminous floor radial wipe
    if (gridFloorRef.current) {
      const mat = gridFloorRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uProgress.value = progress;
        mat.uniforms.uTime.value = elapsedRef.current;
        mat.uniforms.uColorSignal.value.set(isLight ? '#1D4ED8' : '#3B82F6');
        mat.uniforms.uColorCyan.value.set(isLight ? '#0284C7' : '#06B6D4');
      }
    }

    // 3. Smooth mouse parallax tilt
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0.4
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180)) + 0.4;
      const targetRotY = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180)) + 0.4;

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotY, motionConfig.cursor.lambda, dt);
    }
  });

  return (
    <group ref={groupRef} position={[6 * DIR_SIGN, 0, -120]} visible={isVisible}>
      {/* Holographic Cyber Grid Floor */}
      <mesh ref={gridFloorRef} position={[0, -1.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[7.0, 7.0]} />
        <shaderMaterial
          transparent
          uniforms={{
            uProgress: { value: 0 },
            uTime: { value: 0 },
            uColorSignal: { value: new THREE.Color(isLight ? '#1D4ED8' : '#3B82F6') },
            uColorCyan: { value: new THREE.Color(isLight ? '#0284C7' : '#06B6D4') },
          }}
          vertexShader={/* glsl */ `
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={/* glsl */ `
            uniform float uProgress;
            uniform float uTime;
            uniform vec3 uColorSignal;
            uniform vec3 uColorCyan;
            varying vec2 vUv;

            void main() {
              float dist = distance(vUv, vec2(0.5)) * 2.0;
              float wipe = smoothstep(dist, dist - 0.1, uProgress);

              // Sub-divided glowing laser grid lines
              vec2 grid = abs(fract(vUv * 16.0 - 0.5) - 0.5) / fwidth(vUv * 16.0);
              float line = 1.0 - min(min(grid.x, grid.y), 1.0);

              // Circular radar wave pulses
              float pulse = sin(dist * 20.0 - uTime * 4.0) * 0.5 + 0.5;
              vec3 col = mix(uColorCyan, uColorSignal, pulse);

              gl_FragColor = vec4(col, line * wipe * 0.45);
            }
          `}
        />
      </mesh>

      {/* Instanced Translucent Smoked Glass Data Bars */}
      <instancedMesh
        ref={instancedBarsRef}
        args={[undefined, undefined, totalBars]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={isLight ? '#1E293B' : '#0e1726'}
          roughness={isLight ? 0.25 : 0.15}
          metalness={isLight ? 0.55 : 0.8}
          transparent
          opacity={isLight ? 0.92 : 0.88}
        />
      </instancedMesh>

      {/* Instanced High-Luminance Neon Caps */}
      <instancedMesh
        ref={instancedCapsRef}
        args={[undefined, undefined, totalBars]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={isLight ? '#1D4ED8' : '#06B6D4'} />
      </instancedMesh>
    </group>
  );
}
