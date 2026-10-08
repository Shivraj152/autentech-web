'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, scrollStore, damp, motionTelemetry } from '@/lib/motion';

export default function LatticeGrid({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  // Single wireframe icosahedron geometry (detail 2 <= cap per §8.2)
  const geometry = useMemo(() => {
    return new THREE.IcosahedronGeometry(2.4, 2);
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uScrollAssemble: { value: 0 },
      uColorSignal: { value: new THREE.Color('#c6ff3d') },
      uColorViolet: { value: new THREE.Color('#7b5cff') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!isVisible) return;
    const dt = Math.min(delta, 0.1);
    elapsedRef.current += dt;

    const powerOnDuration = motionConfig.powerOnDurations.lattice;
    const progress = Math.min(1, elapsedRef.current / powerOnDuration);

    if (progress >= 1.0 && !formedRef.current) {
      formedRef.current = true;
      motionTelemetry.sceneFormedState['strategy-growth'] = true;
    }
    motionTelemetry.scenePowerOnElapsed['strategy-growth'] = elapsedRef.current;

    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uTime.value = elapsedRef.current;
        mat.uniforms.uProgress.value = progress;
        // Scroll drives structural expansion / assembly (§2.1 item 2)
        mat.uniforms.uScrollAssemble.value = damp(
          mat.uniforms.uScrollAssemble.value,
          scrollStore.progress,
          motionConfig.springs.heavy.stiffness / 10,
          dt
        );
      }
    }

    // Cursor tilt and slow rotation (max 4 deg per §2.1 item 5)
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(
        groupRef.current.rotation.y,
        targetRotY + elapsedRef.current * 0.12,
        motionConfig.cursor.lambda,
        dt
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -150]} visible={isVisible}>
      <mesh ref={meshRef} geometry={geometry}>
        <shaderMaterial
          transparent
          wireframe
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            uniform float uTime;
            uniform float uProgress;
            uniform float uScrollAssemble;
            varying vec3 vPosition;
            varying float vGlow;

            void main() {
              vPosition = position;
              // Condense vertices from scattered noise points into wireframe (§2.1 item 2)
              vec3 noisePos = position * (1.0 + (1.0 - uProgress) * 2.5);
              vec3 currentPos = mix(noisePos, position, smoothstep(0.0, 1.0, uProgress));

              // Morph and breathe with scroll assembly
              float morph = sin(position.x * 2.0 + uTime * 2.0) * 0.08 * uProgress;
              currentPos += normal * morph;

              vGlow = sin(position.y * 3.0 + uTime * 3.0) * 0.5 + 0.5;

              vec4 mvPosition = modelViewMatrix * vec4(currentPos, 1.0);
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={/* glsl */ `
            uniform float uProgress;
            uniform vec3 uColorSignal;
            uniform vec3 uColorViolet;
            varying vec3 vPosition;
            varying float vGlow;

            void main() {
              if (uProgress < 0.05) discard;
              vec3 col = mix(uColorViolet, uColorSignal, vGlow);
              gl_FragColor = vec4(col * 1.6, uProgress * 0.85);
            }
          `}
        />
      </mesh>
    </group>
  );
}
