'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, scrollStore, damp, motionTelemetry } from '@/lib/motion';
import { noiseGLSL } from './shaders/noise';

export default function Hero3D({ isLight = false }: { isLight?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const groupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  const count = 3500; // <= 4,000 budget (§8.2)

  const { targetPositions, initialPositions, delays, sizes } = useMemo(() => {
    const targets = new Float32Array(count * 3);
    const inits = new Float32Array(count * 3);
    const d = new Float32Array(count);
    const s = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Torus-knot parameters (p=2, q=3)
      const u = (i / count) * Math.PI * 2 * 3;
      const r = 2.2 + 0.6 * Math.cos(3 * u);
      const x = r * Math.cos(2 * u);
      const y = r * Math.sin(2 * u);
      const z = 0.8 * Math.sin(3 * u);

      // Add slight volume thickness
      const spread = (Math.random() - 0.5) * 0.25;
      targets[i * 3] = x + spread;
      targets[i * 3 + 1] = y + spread;
      targets[i * 3 + 2] = z + spread;

      // Start as noisy scattered cloud (§2.1 item 2)
      inits[i * 3] = (Math.random() - 0.5) * 12;
      inits[i * 3 + 1] = (Math.random() - 0.5) * 12;
      inits[i * 3 + 2] = (Math.random() - 0.5) * 8;

      d[i] = Math.random() * 0.4; // random stagger
      s[i] = 0.8 + Math.random() * 1.2;
    }

    return { targetPositions: targets, initialPositions: inits, delays: d, sizes: s };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uVelocity: { value: 0 },
      uBoost: { value: 1.5 },
      uColorSignal: { value: new THREE.Color('#3B82F6') },
      uColorViolet: { value: new THREE.Color('#06B6D4') },
    }),
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    elapsedRef.current += dt;

    // Power-on progression (1.2s duration per §2.1 item 2)
    const powerOnDuration = motionConfig.powerOnDurations.hero;
    const progress = Math.min(1, elapsedRef.current / powerOnDuration);

    if (progress >= 1.0 && !formedRef.current) {
      formedRef.current = true;
      motionTelemetry.sceneFormedState['hero'] = true;
    }
    motionTelemetry.scenePowerOnElapsed['hero'] = elapsedRef.current;

    if (pointsRef.current) {
      const mat = pointsRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uTime.value = elapsedRef.current;
        mat.uniforms.uProgress.value = progress;
        mat.uniforms.uVelocity.value = scrollStore.smoothedVelocity;
        mat.uniforms.uColorSignal.value.set(isLight ? '#1D4ED8' : '#3B82F6');
        mat.uniforms.uColorViolet.value.set(isLight ? '#0284C7' : '#06B6D4');
        mat.uniforms.uBoost.value = isLight ? 0.88 : 1.5;
      }
    }

    // Cursor tilt and rotation (max 6 deg on hero per §2.1 item 5)
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltHeroDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltHeroDeg * (Math.PI / 180));

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(
        groupRef.current.rotation.y,
        targetRotY + elapsedRef.current * 0.15, // continuous slow rotation
        motionConfig.cursor.lambda,
        dt
      );

      // Idle breathing (§2.1: sine 7.5s, <= 1.5% scale delta)
      const breath = 1.0 + Math.sin((elapsedRef.current * Math.PI * 2) / motionConfig.breathing.periodSec) * motionConfig.breathing.maxScaleDelta;
      groupRef.current.scale.set(breath, breath, breath);

      // Track max tilt in telemetry
      const currentTiltDeg = Math.abs(groupRef.current.rotation.x) * (180 / Math.PI);
      if (currentTiltDeg > motionTelemetry.maxTiltDegrees) {
        motionTelemetry.maxTiltDegrees = currentTiltDeg;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[targetPositions, 3]} />
          <bufferAttribute attach="attributes-aInitPos" args={[initialPositions, 3]} />
          <bufferAttribute attach="attributes-aDelay" args={[delays, 1]} />
          <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
        </bufferGeometry>
        <shaderMaterial
          transparent
          depthWrite={false}
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            ${noiseGLSL}

            attribute vec3 aInitPos;
            attribute float aDelay;
            attribute float aSize;
            uniform float uTime;
            uniform float uProgress;
            uniform float uVelocity;
            varying vec3 vPos;
            varying float vColorMix;

            void main() {
              // Staggered power-on spring into shape (§2.1 item 2)
              float localP = clamp((uProgress - aDelay) / (1.0 - aDelay), 0.0, 1.0);
              // Soft spring overshoot curve
              float springP = sin(localP * 3.14159265 * 0.5) * (1.0 + (1.0 - localP) * 0.1);
              springP = clamp(springP, 0.0, 1.0);

              vec3 currentPos = mix(aInitPos, position, springP);

              // GPU vertex simplex noise deformation (§2.1 item 1)
              float noiseVal = snoise(currentPos * 0.8 + vec3(uTime * 0.5));
              float dispAmp = 0.04 * (1.0 + uVelocity * 1.5);
              currentPos += normal * noiseVal * dispAmp;

              // Velocity squash & stretch
              currentPos.z *= (1.0 + uVelocity * 0.06);

              vPos = currentPos;
              vColorMix = sin(currentPos.x * 0.5 + currentPos.y * 0.5 + uTime) * 0.5 + 0.5;

              vec4 mvPosition = modelViewMatrix * vec4(currentPos, 1.0);
              gl_PointSize = (26.0 / -mvPosition.z) * aSize * springP;
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={/* glsl */ `
            uniform vec3 uColorSignal;
            uniform vec3 uColorViolet;
            uniform float uBoost;
            varying vec3 vPos;
            varying float vColorMix;

            void main() {
              float dist = length(gl_PointCoord - vec2(0.5));
              if (dist > 0.5) discard;

              float soft = smoothstep(0.5, 0.0, dist);
              vec3 col = mix(uColorSignal, uColorViolet, vColorMix);

              gl_FragColor = vec4(col * uBoost, soft * 0.9);
            }
          `}
        />
      </points>
    </group>
  );
}
