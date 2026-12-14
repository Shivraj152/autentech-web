'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DIR_SIGN } from '@/data/cameraPath';
import { scrollStore, damp } from '@/lib/motion';

export default function SignalThread({ isLight = false }: { isLight?: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  // Build the continuous organic Catmull-Rom spline through all scene objects
  const { geometry } = useMemo(() => {
    const controlPoints = [
      new THREE.Vector3(0, 0, 0), // hero ring
      new THREE.Vector3(1.8 * DIR_SIGN, 0.8, -15),
      new THREE.Vector3(0, 0, -30), // neural net
      new THREE.Vector3(3 * DIR_SIGN, 1.2, -45),
      new THREE.Vector3(6 * DIR_SIGN, 0, -60), // terminal panel
      new THREE.Vector3(0, -1.2, -75),
      new THREE.Vector3(-6 * DIR_SIGN, 0, -90), // server rack
      new THREE.Vector3(0, 1.5, -105),
      new THREE.Vector3(6 * DIR_SIGN, 0, -120), // data bars
      new THREE.Vector3(3 * DIR_SIGN, -1.0, -135),
      new THREE.Vector3(0, 0, -150), // creative media viewport
      new THREE.Vector3(-3 * DIR_SIGN, 1.0, -165),
      new THREE.Vector3(-6 * DIR_SIGN, 0, -180), // lattice globe
      new THREE.Vector3(1.2 * DIR_SIGN, 0.5, -205), // process tunnel
      new THREE.Vector3(-1.0 * DIR_SIGN, -0.4, -220), // work / social showcase
      new THREE.Vector3(0, 0, -240), // cta ring
    ];

    const catmullRom = new THREE.CatmullRomCurve3(controlPoints, false, 'centripetal', 0.5);

    // 500 tubular segments x 6 radial segments = 6,000 triangles max (strict budget §2.1 & §8.2)
    const tubularSegments = 500;
    const radialSegments = 6;
    const radius = 0.045;

    const tubeGeo = new THREE.TubeGeometry(catmullRom, tubularSegments, radius, radialSegments, false);

    // Generate along-curve parameter attribute (u: 0 to 1)
    const count = tubeGeo.attributes.position.count;
    const uCoords = new Float32Array(count);
    const pos = tubeGeo.attributes.position;

    for (let i = 0; i < count; i++) {
      // Approximate curve progress by z-position along bounding box
      const z = pos.getZ(i);
      const u = THREE.MathUtils.clamp((0 - z) / 240, 0, 1);
      uCoords[i] = u;
    }

    tubeGeo.setAttribute('curveU', new THREE.BufferAttribute(uCoords, 1));
    return { geometry: tubeGeo, curve: catmullRom };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uGain: { value: 1.2 },
      uMinAlpha: { value: 0.15 },
      uColorSignal: { value: new THREE.Color('#3B82F6') },
      uColorDim: { value: new THREE.Color('#06B6D4') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value += delta;
      // Head leads camera slightly (progress + 0.03) per §2.1 item 3
      const targetProgress = Math.min(1, scrollStore.progress + 0.03);
      materialRef.current.uniforms.uProgress.value = damp(
        materialRef.current.uniforms.uProgress.value,
        targetProgress,
        8,
        delta
      );
      materialRef.current.uniforms.uColorSignal.value.set(isLight ? '#1D4ED8' : '#3B82F6');
      materialRef.current.uniforms.uColorDim.value.set(isLight ? '#0284C7' : '#06B6D4');
      materialRef.current.uniforms.uGain.value = isLight ? 0.92 : 1.2;
      materialRef.current.uniforms.uMinAlpha.value = isLight ? 0.55 : 0.15;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={/* glsl */ `
          attribute float curveU;
          varying float vU;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          uniform float uTime;

          void main() {
            vU = curveU;
            vNormal = normalize(normalMatrix * normal);

            // Radius modulation along length (+-35%) per §2.1 item 3
            float radiusMod = 1.0 + 0.35 * sin(curveU * 30.0 + uTime * 2.0);
            vec3 transformed = position + normal * (radiusMod - 1.0) * 0.015;

            vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
            vViewPos = -mvPosition.xyz;
            gl_Position = projectionMatrix * mvPosition;
          }
        `}
        fragmentShader={/* glsl */ `
          varying float vU;
          varying vec3 vNormal;
          varying vec3 vViewPos;
          uniform float uTime;
          uniform float uProgress;
          uniform float uGain;
          uniform float uMinAlpha;
          uniform vec3 uColorSignal;
          uniform vec3 uColorDim;

          void main() {
            // Unlit/emissive glow with travelling pulse offsets
            float headDist = uProgress - vU;

            // Behind head: illuminated trail
            float trail = smoothstep(0.4, 0.0, headDist) * step(0.0, headDist);
            
            // Bright travelling pulses along thread
            float pulse = pow(sin(vU * 40.0 - uTime * 6.0) * 0.5 + 0.5, 8.0) * 0.8;
            
            // Edge fresnel glow for physical tube look
            vec3 N = normalize(vNormal);
            vec3 V = normalize(vViewPos);
            float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.0);

            vec3 baseColor = mix(uColorDim, uColorSignal, trail + pulse);
            float alpha = clamp(trail * 0.9 + pulse * 0.6 + fresnel * 0.4 + uMinAlpha, 0.0, 1.0);

            gl_FragColor = vec4(baseColor * (uGain + pulse * uGain), alpha);
          }
        `}
      />
    </mesh>
  );
}
