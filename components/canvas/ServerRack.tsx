'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, scrollStore, damp, motionTelemetry } from '@/lib/motion';
import { DIR_SIGN } from '@/data/cameraPath';

export default function ServerRack({
  isVisible = true,
  isLight = false,
}: {
  isVisible?: boolean;
  isLight?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const orbitalRingRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const beamsRef = useRef<THREE.LineSegments>(null);

  const elapsedRef = useRef(0);
  const formedRef = useRef(false);
  const lastHudDraw = useRef(0);

  // Holographic Cloud & DevOps Telemetry HUD Texture
  const { canvas, ctx, texture } = useMemo(() => {
    if (typeof document === 'undefined') {
      return { canvas: null, ctx: null, texture: null };
    }
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 360;
    const context = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.minFilter = THREE.LinearFilter;
    return { canvas: c, ctx: context, texture: tex };
  }, []);

  // Pre-generate connection data beams between orbital pods and center
  const beamPositions = useMemo(() => {
    const verts: number[] = [];
    const podCount = 4;
    const radius = 2.4;

    for (let i = 0; i < podCount; i++) {
      const angle = (i / podCount) * Math.PI * 2;
      const px = Math.cos(angle) * radius;
      const py = Math.sin(angle) * radius * 0.5;
      const pz = Math.sin(angle) * 0.6;

      // Beam from pod to cloud core
      verts.push(px, py, pz, 0, 0, 0);
    }
    return new Float32Array(verts);
  }, []);

  function drawHudTexture(
    cCtx: CanvasRenderingContext2D,
    cCanvas: HTMLCanvasElement,
    time: number
  ) {
    // Transparent dark glass backing
    cCtx.clearRect(0, 0, cCanvas.width, cCanvas.height);
    cCtx.fillStyle = 'rgba(6, 10, 20, 0.85)';
    cCtx.beginPath();
    cCtx.roundRect(10, 10, cCanvas.width - 20, cCanvas.height - 20, 20);
    cCtx.fill();

    // Luminous Neon Border
    cCtx.strokeStyle = 'rgba(56, 225, 255, 0.4)';
    cCtx.lineWidth = 2;
    cCtx.stroke();

    // Top Header
    cCtx.font = 'bold 22px "Segoe UI", sans-serif';
    cCtx.fillStyle = '#38e1ff';
    cCtx.fillText('☁ CLOUD & DEVOPS INFRASTRUCTURE', 35, 52);

    // Status Chip
    cCtx.fillStyle = '#102a20';
    cCtx.beginPath();
    cCtx.roundRect(cCanvas.width - 180, 26, 140, 32, 16);
    cCtx.fill();
    cCtx.font = 'bold 14px monospace';
    cCtx.fillStyle = '#06B6D4';
    cCtx.fillText('● 99.99% UPTIME', cCanvas.width - 165, 47);

    // Metric Grid
    const metrics = [
      { label: 'ACTIVE NODES', val: '48 Edge Pods', col: '#3B82F6' },
      { label: 'ORCHESTRATION', val: 'Kubernetes · Docker', col: '#06B6D4' },
      { label: 'GLOBAL LATENCY', val: `${(11 + Math.sin(time * 3) * 2).toFixed(1)} ms`, col: '#fbbf24' },
      { label: 'TRAFFIC PROCESSED', val: '4.8 TB/s', col: '#c084fc' },
    ];

    metrics.forEach((m, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 35 + col * 280;
      const y = 110 + row * 105;

      cCtx.fillStyle = 'rgba(255,255,255,0.04)';
      cCtx.beginPath();
      cCtx.roundRect(x, y - 24, 250, 80, 12);
      cCtx.fill();
      cCtx.strokeStyle = 'rgba(255,255,255,0.08)';
      cCtx.lineWidth = 1;
      cCtx.stroke();

      cCtx.font = 'bold 13px monospace';
      cCtx.fillStyle = '#94a3b8';
      cCtx.fillText(m.label, x + 16, y);

      cCtx.font = 'bold 20px "Segoe UI", sans-serif';
      cCtx.fillStyle = m.col;
      cCtx.fillText(m.val, x + 16, y + 32);
    });

    // Wave Activity Line
    cCtx.strokeStyle = '#38e1ff';
    cCtx.lineWidth = 2;
    cCtx.beginPath();
    for (let x = 35; x < cCanvas.width - 35; x += 5) {
      const waveY = 320 + Math.sin(x * 0.05 + time * 6) * 12;
      if (x === 35) cCtx.moveTo(x, waveY);
      else cCtx.lineTo(x, waveY);
    }
    cCtx.stroke();
  }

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

    // 1. Rotate Cloud Orbital Cluster
    if (orbitalRingRef.current) {
      orbitalRingRef.current.rotation.y = elapsedRef.current * 0.45;
      orbitalRingRef.current.rotation.z = Math.sin(elapsedRef.current * 0.3) * 0.15;
    }

    // 2. Pulse Central Cloud Core
    if (coreMeshRef.current) {
      const scale = 1.0 + Math.sin(elapsedRef.current * 2.5) * 0.06;
      coreMeshRef.current.scale.set(scale, scale, scale);
    }

    // 3. Update HUD Texture - throttled to eliminate GPU bus bottlenecks
    if (ctx && canvas && texture) {
      lastHudDraw.current += dt;
      const distFromScene = Math.abs(scrollStore.progress - 0.42);
      const throttleInterval = distFromScene > 0.35 ? 0.35 : 0.055; // ~18fps near scene, ~3fps when far away
      if (lastHudDraw.current >= throttleInterval) {
        lastHudDraw.current = 0;
        drawHudTexture(ctx, canvas, elapsedRef.current);
        texture.needsUpdate = true;
      }
    }

    // 4. Mouse parallax
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? 0.3
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180)) + 0.3;

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotY, motionConfig.cursor.lambda, dt);
    }
  });

  return (
    <group ref={groupRef} position={[-6 * DIR_SIGN, 0, -90]} visible={isVisible}>
      {/* Central Holographic Cloud Core (Cluster of overlapping glowing spheres) */}
      <group position={[0, 0.4, 0]}>
        <mesh ref={coreMeshRef} position={[0, 0, 0]}>
          <sphereGeometry args={[0.9, 24, 24]} />
          <meshStandardMaterial
            color={isLight ? '#0284C7' : '#38e1ff'}
            emissive={isLight ? '#0284C7' : '#38e1ff'}
            emissiveIntensity={isLight ? 0.35 : 0.6}
            roughness={0.2}
            metalness={0.8}
            wireframe={true}
          />
        </mesh>
        <mesh position={[-0.55, -0.1, 0.1]}>
          <sphereGeometry args={[0.65, 20, 20]} />
          <meshStandardMaterial
            color={isLight ? '#1D4ED8' : '#3B82F6'}
            emissive={isLight ? '#1D4ED8' : '#3B82F6'}
            emissiveIntensity={isLight ? 0.35 : 0.5}
            wireframe={true}
          />
        </mesh>
        <mesh position={[0.55, -0.1, -0.1]}>
          <sphereGeometry args={[0.65, 20, 20]} />
          <meshStandardMaterial
            color={isLight ? '#4338CA' : '#c084fc'}
            emissive={isLight ? '#4338CA' : '#c084fc'}
            emissiveIntensity={isLight ? 0.35 : 0.5}
            wireframe={true}
          />
        </mesh>
      </group>

      {/* Orbiting Kubernetes/Docker Server Container Pods */}
      <group ref={orbitalRingRef} position={[0, 0.4, 0]}>
        {/* Orbital Track Ring */}
        <mesh rotation={[Math.PI / 2.2, 0, 0]}>
          <torusGeometry args={[2.4, 0.02, 16, 64]} />
          <meshBasicMaterial color={isLight ? '#1D4ED8' : '#38e1ff'} transparent opacity={isLight ? 0.65 : 0.4} />
        </mesh>

        {/* 4 Satellite Server Pods */}
        {[0, 1, 2, 3].map((idx) => {
          const angle = (idx / 4) * Math.PI * 2;
          const px = Math.cos(angle) * 2.4;
          const pz = Math.sin(angle) * 2.4;
          return (
            <group key={idx} position={[px, 0, pz]}>
              <mesh>
                <boxGeometry args={[0.65, 0.45, 0.65]} />
                <meshStandardMaterial
                  color={isLight ? '#1E293B' : '#0f172a'}
                  emissive={isLight ? '#1D4ED8' : '#38e1ff'}
                  emissiveIntensity={isLight ? 0.25 : 0.4}
                  roughness={0.3}
                  metalness={0.9}
                />
              </mesh>
              {/* LED status light on pod */}
              <mesh position={[0, 0.25, 0]}>
                <sphereGeometry args={[0.08, 8, 8]} />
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
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Pulsing Optical Data Transmission Beams */}
      <lineSegments ref={beamsRef} position={[0, 0.4, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[beamPositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color={isLight ? '#0284C7' : '#06B6D4'} transparent opacity={isLight ? 0.8 : 0.65} linewidth={2} />
      </lineSegments>

      {/* 3D Floating Live Telemetry HUD Panel */}
      <mesh position={[0, -1.8, 0.4]} rotation={[-0.15, 0, 0]}>
        <planeGeometry args={[4.4, 2.5]} />
        <meshBasicMaterial
          map={texture || undefined}
          transparent
          opacity={0.95}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}
