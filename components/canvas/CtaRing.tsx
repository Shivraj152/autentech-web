'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, damp, motionTelemetry } from '@/lib/motion';

export default function CtaRing({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uColorSignal: { value: new THREE.Color('#c6ff3d') },
      uColorViolet: { value: new THREE.Color('#7b5cff') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!isVisible) return;
    const dt = Math.min(delta, 0.1);
    elapsedRef.current += dt;

    const powerOnDuration = motionConfig.powerOnDurations.ctaRing;
    const progress = Math.min(1, elapsedRef.current / powerOnDuration);

    if (progress >= 1.0 && !formedRef.current) {
      formedRef.current = true;
      motionTelemetry.sceneFormedState['cta'] = true;
    }
    motionTelemetry.scenePowerOnElapsed['cta'] = elapsedRef.current;

    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uTime.value = elapsedRef.current;
        mat.uniforms.uProgress.value = progress;
      }
    }

    // Idle breathing & tilt
    if (groupRef.current) {
      const breath =
        1.0 +
        Math.sin((elapsedRef.current * Math.PI * 2) / motionConfig.breathing.periodSec) *
          motionConfig.breathing.maxScaleDelta;
      groupRef.current.scale.set(breath, breath, breath);

      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(
        groupRef.current.rotation.y,
        targetRotY + elapsedRef.current * 0.2,
        motionConfig.cursor.lambda,
        dt
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -210]} visible={isVisible}>
      <mesh ref={meshRef}>
        <torusGeometry args={[2.5, 0.12, 16, 100]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            uniform float uTime;
            uniform float uProgress;
            varying vec2 vUv;
            varying vec3 vNormal;

            void main() {
              vUv = uv;
              vNormal = normalize(normalMatrix * normal);

              // Liquid thickness wobble
              float angle = uv.x * 6.2831853;
              float wobble = sin(angle * 4.0 + uTime * 3.0) * 0.03 * uProgress;
              vec3 transformed = position + normal * wobble;

              gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
            }
          `}
          fragmentShader={/* glsl */ `
            uniform float uTime;
            uniform float uProgress;
            uniform vec3 uColorSignal;
            uniform vec3 uColorViolet;
            varying vec2 vUv;
            varying vec3 vNormal;

            void main() {
              // Arc length drawn 0 to 1 like liquid (§2.1 item 2)
              if (vUv.x > uProgress) discard;

              float pulse = sin(vUv.x * 20.0 - uTime * 4.0) * 0.5 + 0.5;
              vec3 col = mix(uColorSignal, uColorViolet, pulse * 0.4);

              gl_FragColor = vec4(col * 1.8, 0.95);
            }
          `}
        />
      </mesh>
    </group>
  );
}
