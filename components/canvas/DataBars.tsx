'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, damp, motionTelemetry } from '@/lib/motion';
import { DIR_SIGN } from '@/data/cameraPath';

export default function DataBars({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const instancedBarsRef = useRef<THREE.InstancedMesh>(null);
  const gridFloorRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  const gridSize = 12; // 12x12 = 144 bars (<= 225 cap per §8.2)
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
        // Base deterministic height variation
        const baseHeight = 0.4 + Math.sin(r * 0.8) * 0.5 + Math.cos(c * 0.8) * 0.6 + 0.8;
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

    // 1. Bars grow from center outward in wave with ~6% overshoot (§2.1 item 2)
    if (instancedBarsRef.current) {
      barData.forEach((bar, idx) => {
        const waveDelay = bar.dist * 0.2;
        const localP = Math.min(1, Math.max(0, (elapsedRef.current - waveDelay) / 0.6));

        // Soft 6% overshoot spring
        const overshootFactor = Math.sin(localP * Math.PI * 0.5) * (1.0 + (1.0 - localP) * 0.06);
        const springP = clamp01(overshootFactor);

        // Live undulating heights after power-on
        const liveWave = Math.sin(elapsedRef.current * 2.5 + bar.dist * 3.0) * 0.3;
        const targetHeight = (bar.baseHeight + liveWave) * springP;
        const height = Math.max(0.02, targetHeight);

        dummy.position.set(bar.x, height / 2 - 1.2, bar.z);
        dummy.scale.set(0.24, height, 0.24);
        dummy.updateMatrix();
        instancedBarsRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      instancedBarsRef.current.instanceMatrix.needsUpdate = true;
    }

    // 2. Grid floor radial wipe (§2.1 item 2)
    if (gridFloorRef.current) {
      const mat = gridFloorRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uProgress.value = progress;
        mat.uniforms.uTime.value = elapsedRef.current;
      }
    }

    // 3. Cursor tilt (max 4 deg)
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
      {/* Grid Floor with radial wipe (1 draw call) */}
      <mesh ref={gridFloorRef} position={[0, -1.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[6.5, 6.5]} />
        <shaderMaterial
          transparent
          uniforms={{
            uProgress: { value: 0 },
            uTime: { value: 0 },
            uColorSignal: { value: new THREE.Color('#c6ff3d') },
            uColorCyan: { value: new THREE.Color('#38e1ff') },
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

              // Grid lines
              vec2 grid = abs(fract(vUv * 16.0 - 0.5) - 0.5) / fwidth(vUv * 16.0);
              float line = 1.0 - min(min(grid.x, grid.y), 1.0);

              vec3 col = mix(uColorCyan, uColorSignal, sin(uTime + dist * 5.0) * 0.5 + 0.5);
              gl_FragColor = vec4(col, line * wipe * 0.3);
            }
          `}
        />
      </mesh>

      {/* Instanced 3D Data Bars (1 draw call) */}
      <instancedMesh
        ref={instancedBarsRef}
        args={[undefined, undefined, totalBars]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#38e1ff"
          emissive="#c6ff3d"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
        />
      </instancedMesh>
    </group>
  );
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}
