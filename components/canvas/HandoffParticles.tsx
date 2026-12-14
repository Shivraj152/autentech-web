'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollStore } from '@/lib/motion';

export default function HandoffParticles({ isLight = false }: { isLight?: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 500; // <= 600 budget (§2.1 item 4)

  const { positions, randomOffsets, speeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const offsets = new Float32Array(count * 3);
    const sp = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // Stream distributed along z: 0 to -240
      pos[i * 3] = (Math.random() - 0.5) * 3;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 3;
      pos[i * 3 + 2] = -Math.random() * 240;

      offsets[i * 3] = (Math.random() - 0.5) * 2;
      offsets[i * 3 + 1] = (Math.random() - 0.5) * 2;
      offsets[i * 3 + 2] = (Math.random() - 0.5) * 2;

      sp[i] = 0.5 + Math.random() * 1.5;
    }

    return { positions: pos, randomOffsets: offsets, speeds: sp };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uVelocity: { value: 0 },
      uBoost: { value: 1.4 },
      uColor: { value: new THREE.Color('#06B6D4') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (pointsRef.current) {
      const mat = pointsRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uTime.value += delta;
        mat.uniforms.uVelocity.value = scrollStore.smoothedVelocity;
        mat.uniforms.uColor.value.set(isLight ? '#1D4ED8' : '#06B6D4');
        mat.uniforms.uBoost.value = isLight ? 0.9 : 1.4;
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-aOffset"
          args={[randomOffsets, 3]}
        />
        <bufferAttribute
          attach="attributes-aSpeed"
          args={[speeds, 1]}
        />
      </bufferGeometry>
      <shaderMaterial
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          attribute vec3 aOffset;
          attribute float aSpeed;
          uniform float uTime;
          uniform float uVelocity;
          varying float vAlpha;

          void main() {
            vec3 pos = position;
            // Stream particles forward along z during scroll
            float flow = mod(uTime * 15.0 * aSpeed + uVelocity * 30.0, 240.0);
            pos.z = -flow;

            // Swirl around thread
            float angle = uTime * 2.0 * aSpeed + pos.z * 0.1;
            pos.x += sin(angle) * (0.8 + aOffset.x * 0.4);
            pos.y += cos(angle) * (0.8 + aOffset.y * 0.4);

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_PointSize = (18.0 / -mvPosition.z) * (1.0 + uVelocity * 1.5);
            gl_Position = projectionMatrix * mvPosition;

            // Fade in/out along depth
            vAlpha = smoothstep(0.0, -10.0, pos.z) * smoothstep(-240.0, -225.0, pos.z);
          }
        `}
        fragmentShader={/* glsl */ `
          uniform vec3 uColor;
          uniform float uBoost;
          varying float vAlpha;

          void main() {
            float dist = length(gl_PointCoord - vec2(0.5));
            if (dist > 0.5) discard;
            float soft = smoothstep(0.5, 0.0, dist);
            gl_FragColor = vec4(uColor * uBoost, soft * vAlpha * 0.85);
          }
        `}
      />
    </points>
  );
}
