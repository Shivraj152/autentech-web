'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, damp, motionTelemetry } from '@/lib/motion';

import { OBJECT_POSITIONS } from '@/data/cameraPath';
const GLOBAL_HUBS = [
  { name: 'Tirupati (HQ)', lat: 13.6288, lon: 79.4192, isHq: true },
  { name: 'San Francisco', lat: 37.7749, lon: -122.4194, isHq: false },
  { name: 'London', lat: 51.5074, lon: -0.1278, isHq: false },
  { name: 'Singapore', lat: 1.3521, lon: 103.8198, isHq: false },
  { name: 'Tokyo', lat: 35.6762, lon: 139.6503, isHq: false },
  { name: 'Sydney', lat: -33.8688, lon: 151.2093, isHq: false },
  { name: 'Dubai', lat: 25.2048, lon: 55.2708, isHq: false },
];

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export default function LatticeGrid({
  isVisible = true,
  isLight = false,
}: {
  isVisible?: boolean;
  isLight?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const globeSpinGroupRef = useRef<THREE.Group>(null);
  const atmosphereRef = useRef<THREE.Mesh>(null);
  const arcsRef = useRef<THREE.LineSegments>(null);
  const pulsesRef = useRef<THREE.InstancedMesh>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  const globeRadius = 2.4;

  const dummy = useMemo(() => new THREE.Object3D(), []);

  // 1. Generate procedural landmass dot matrix on sphere (~750 points)
  const { dotPositions, hubPositions, arcLinePositions } = useMemo(() => {
    const dots: number[] = [];
    const count = 750;

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;

      // Filter to mimic continental clusters
      const lat = 90 - (phi * 180) / Math.PI;
      const lon = ((theta * 180) / Math.PI) % 360 - 180;

      // Approximate continental density mask
      const isLand =
        (lat > -40 && lat < 70 && lon > -160 && lon < -30) || // Americas
        (lat > -35 && lat < 70 && lon > -15 && lon < 55) ||   // Europe / Africa
        (lat > 0 && lat < 75 && lon > 55 && lon < 145) ||    // Asia / India
        (lat > -45 && lat < -10 && lon > 110 && lon < 155);  // Australia

      if (isLand || i % 6 === 0) {
        const p = latLonToVector3(lat, lon, globeRadius);
        dots.push(p.x, p.y, p.z);
      }
    }

    // 2. Compute 3D positions for global tech hubs
    const hPositions = GLOBAL_HUBS.map((h) => ({
      ...h,
      pos: latLonToVector3(h.lat, h.lon, globeRadius * 1.02),
    }));

    // 3. Generate curved global connection arcs from Tirupati (HQ) to worldwide hubs
    const arcVerts: number[] = [];
    const hqPos = hPositions[0].pos;

    for (let i = 1; i < hPositions.length; i++) {
      const targetPos = hPositions[i].pos;
      const mid = new THREE.Vector3().addVectors(hqPos, targetPos).multiplyScalar(0.5);
      const dist = hqPos.distanceTo(targetPos);
      mid.normalize().multiplyScalar(globeRadius + dist * 0.35); // Arc height above globe

      const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, targetPos);
      const points = curve.getPoints(24);

      for (let p = 0; p < points.length - 1; p++) {
        arcVerts.push(
          points[p].x, points[p].y, points[p].z,
          points[p + 1].x, points[p + 1].y, points[p + 1].z
        );
      }
    }

    return {
      dotPositions: new Float32Array(dots),
      hubPositions: hPositions,
      arcLinePositions: new Float32Array(arcVerts),
    };
  }, [globeRadius]);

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

    // 1. Slow continuous rotation of the Digital Earth
    if (globeSpinGroupRef.current) {
      globeSpinGroupRef.current.rotation.y = elapsedRef.current * 0.18;
    }

    // 2. Pulsing Beacon Hotspots at World Hubs
    if (pulsesRef.current) {
      hubPositions.forEach((hub, idx) => {
        const pulseTime = elapsedRef.current * 3.5 + idx * 0.8;
        const scale = hub.isHq
          ? 0.12 + Math.sin(pulseTime) * 0.05
          : 0.07 + Math.sin(pulseTime) * 0.03;

        dummy.position.copy(hub.pos);
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        pulsesRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      pulsesRef.current.instanceMatrix.needsUpdate = true;
    }

    // 3. Smooth mouse parallax
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.z = damp(groupRef.current.rotation.z, targetRotY * 0.5, motionConfig.cursor.lambda, dt);
    }
  });

  return (
    <group ref={groupRef} position={OBJECT_POSITIONS['why-autentech']} visible={isVisible}>
      {/* Outer Atmospheric Glow Sphere */}
      <mesh ref={atmosphereRef}>
        <sphereGeometry args={[globeRadius * 1.15, 32, 32]} />
        <meshBasicMaterial
          color={isLight ? '#1D4ED8' : '#38e1ff'}
          transparent
          opacity={isLight ? 0.14 : 0.06}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Rotating Digital Globe Group */}
      <group ref={globeSpinGroupRef}>
        {/* Dark Ocean Sphere Core */}
        <mesh>
          <sphereGeometry args={[globeRadius * 0.98, 36, 36]} />
          <meshStandardMaterial
            color={isLight ? '#1E293B' : '#040711'}
            roughness={0.4}
            metalness={isLight ? 0.45 : 0.9}
          />
        </mesh>

        {/* Latitude & Longitude Cyber Wireframe Rings */}
        <mesh>
          <sphereGeometry args={[globeRadius, 24, 18]} />
          <meshBasicMaterial
            color={isLight ? '#2563EB' : '#1e293b'}
            wireframe
            transparent
            opacity={isLight ? 0.55 : 0.45}
          />
        </mesh>

        {/* Continental Matrix Dots (Glowing Landmasses) */}
        <points>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[dotPositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={isLight ? 0.08 : 0.07}
            color={isLight ? '#0284C7' : '#38e1ff'}
            transparent
            opacity={0.9}
          />
        </points>

        {/* Global Connection Data Arcs (Tirupati HQ -> Worldwide) */}
        <lineSegments ref={arcsRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[arcLinePositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color={isLight ? '#1D4ED8' : '#3B82F6'}
            transparent
            opacity={isLight ? 0.9 : 0.75}
            linewidth={2}
          />
        </lineSegments>

        {/* Instanced Pulsing City Node Hotspots */}
        <instancedMesh
          ref={pulsesRef}
          args={[undefined, undefined, hubPositions.length]}
        >
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color={isLight ? '#0284C7' : '#06B6D4'} />
        </instancedMesh>

        {/* Equatorial Orbital Telemetry Ring */}
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[globeRadius * 1.35, 0.015, 16, 64]} />
          <meshBasicMaterial color={isLight ? '#1D4ED8' : '#38e1ff'} transparent opacity={isLight ? 0.65 : 0.35} />
        </mesh>
      </group>
    </group>
  );
}
