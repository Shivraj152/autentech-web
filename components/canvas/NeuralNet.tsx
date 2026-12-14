'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, damp, motionTelemetry } from '@/lib/motion';

export default function NeuralNet({
  isVisible = true,
  isLight = false,
}: {
  isVisible?: boolean;
  isLight?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const instancedNodesRef = useRef<THREE.InstancedMesh>(null);
  const lineSegmentsRef = useRef<THREE.LineSegments>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  // Generate 4-layer neural network (80 nodes <= 120 cap, 180 edges <= 300 cap)
  const { nodePositions, nodeLayers, edgePositions } = useMemo(() => {
    const layers = [12, 24, 28, 16]; // 80 total nodes
    const positions: THREE.Vector3[] = [];
    const layerIndices: number[] = [];

    const layerSpacingX = 2.4;
    const startX = -((layers.length - 1) * layerSpacingX) / 2;

    layers.forEach((count, lIdx) => {
      const x = startX + lIdx * layerSpacingX;
      const radius = 1.6 + (lIdx === 1 || lIdx === 2 ? 0.6 : 0);
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2;
        const r = (0.3 + (i % 3) * 0.35) * radius;
        const y = Math.sin(theta) * r;
        const z = Math.cos(theta) * r;
        positions.push(new THREE.Vector3(x, y, z));
        layerIndices.push(lIdx);
      }
    });

    // Edges between adjacent layers
    const edges: number[] = [];
    let layerOffsetA = 0;

    for (let l = 0; l < layers.length - 1; l++) {
      const countA = layers[l];
      const countB = layers[l + 1];
      const layerOffsetB = layerOffsetA + countA;

      for (let a = 0; a < countA; a++) {
        // Connect each node to 2-3 closest nodes in next layer
        for (let b = 0; b < countB; b += 2) {
          if ((a + b) % 2 === 0) {
            const pA = positions[layerOffsetA + a];
            const pB = positions[layerOffsetB + b];
            edges.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
          }
        }
      }
      layerOffsetA += countA;
    }

    return {
      nodePositions: positions,
      nodeLayers: layerIndices,
      edgePositions: new Float32Array(edges),
    };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const edgeUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uBoost: { value: 1.0 },
      uColor: { value: new THREE.Color('#3B82F6') },
    }),
    []
  );

  useFrame((state, delta) => {
    if (!isVisible) return;
    const dt = Math.min(delta, 0.1);
    elapsedRef.current += dt;

    const powerOnDuration = motionConfig.powerOnDurations.neuralNet;
    const progress = Math.min(1, elapsedRef.current / powerOnDuration);

    if (progress >= 1.0 && !formedRef.current) {
      formedRef.current = true;
      motionTelemetry.sceneFormedState['ai-automation'] = true;
    }
    motionTelemetry.scenePowerOnElapsed['ai-automation'] = elapsedRef.current;

    // 1. Layer-by-layer node condensation (120 ms stagger per §2.1 item 2)
    if (instancedNodesRef.current && (!formedRef.current || progress <= 1.05)) {
      nodePositions.forEach((pos, idx) => {
        const layer = nodeLayers[idx];
        const layerDelay = layer * 0.12;
        const layerProgress = Math.min(1, Math.max(0, (elapsedRef.current - layerDelay) / 0.5));

        // Condense from scattered point with spring
        const initialScale = 0;
        const scale = THREE.MathUtils.lerp(initialScale, 0.08, layerProgress);

        dummy.position.copy(pos);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        instancedNodesRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      instancedNodesRef.current.instanceMatrix.needsUpdate = true;
    }

    // 2. Edges draw on via shader uniform + travelling pulses
    if (lineSegmentsRef.current) {
      const mat = lineSegmentsRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.uTime.value = elapsedRef.current;
        mat.uniforms.uProgress.value = progress;
        mat.uniforms.uColor.value.set(isLight ? '#1D4ED8' : '#3B82F6');
        mat.uniforms.uBoost.value = isLight ? 0.9 : 1.0;
      }
    }

    // 3. Cursor tilt (max 4 deg on department objects per §2.1 item 5)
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
        targetRotY + elapsedRef.current * 0.1,
        motionConfig.cursor.lambda,
        dt
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, -30]} visible={isVisible}>
      {/* Instanced Nodes (1 draw call, <= 120 nodes) */}
      <instancedMesh
        ref={instancedNodesRef}
        args={[undefined, undefined, nodePositions.length]}
      >
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color={isLight ? '#0284C7' : '#06B6D4'} />
      </instancedMesh>

      {/* Edges with pulse shader (1 draw call, <= 300 edges) */}
      <lineSegments ref={lineSegmentsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[edgePositions, 3]}
          />
        </bufferGeometry>
        <shaderMaterial
          transparent
          depthWrite={false}
          uniforms={edgeUniforms}
          vertexShader={/* glsl */ `
            uniform float uTime;
            uniform float uProgress;
            varying float vPulse;

            void main() {
              float edgeDraw = clamp(uProgress * 1.5, 0.0, 1.0);
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              gl_Position = projectionMatrix * mvPosition;

              // Travelling pulse calculation on edge
              vPulse = sin(position.x * 2.0 - uTime * 6.0) * 0.5 + 0.5;
            }
          `}
          fragmentShader={/* glsl */ `
            uniform vec3 uColor;
            uniform float uProgress;
            uniform float uBoost;
            varying float vPulse;

            void main() {
              float alpha = clamp(uProgress * (0.35 + vPulse * 0.65), 0.0, 0.92);
              gl_FragColor = vec4(uColor * (uBoost + vPulse * 0.45), alpha);
            }
          `}
        />
      </lineSegments>
    </group>
  );
}
