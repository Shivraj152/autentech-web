'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  DEFAULT_KEYFRAMES,
  progressAt,
  SceneKeyframe,
} from '@/data/cameraPath';
import { motionConfig } from '@/data/motionConfig';
import {
  scrollStore,
  pointerStore,
  damp,
  updateSpring,
  createSpring,
  motionTelemetry,
  updateScrollVelocity,
} from '@/lib/motion';

export default function CameraRig() {
  const { camera } = useThree();

  const targetPos = useRef(new THREE.Vector3(0, 0, 12));
  const currentPos = useRef(new THREE.Vector3(0, 0, 12));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetFov = useRef(50);

  const springX = useRef(createSpring(0));
  const springY = useRef(createSpring(0));
  const springZ = useRef(createSpring(12));

  const lastScrollTime = useRef(performance.now());
  const maxOvershoot = useRef(0);

  // Compute camera position and lookAt along spline keyframes
  function getCameraPathState(globalProgress: number): {
    pos: THREE.Vector3;
    lookAt: THREE.Vector3;
    fov: number;
  } {
    const sortedKeyframes = DEFAULT_KEYFRAMES.map((kf) => ({
      ...kf,
      globalProgress: progressAt(kf.scene, kf.at),
    })).sort((a, b) => a.globalProgress - b.globalProgress);

    if (globalProgress <= sortedKeyframes[0].globalProgress) {
      const kf = sortedKeyframes[0];
      return {
        pos: new THREE.Vector3(...kf.position),
        lookAt: new THREE.Vector3(...kf.lookAt),
        fov: kf.fov,
      };
    }

    const lastKf = sortedKeyframes[sortedKeyframes.length - 1];
    if (globalProgress >= lastKf.globalProgress) {
      return {
        pos: new THREE.Vector3(...lastKf.position),
        lookAt: new THREE.Vector3(...lastKf.lookAt),
        fov: lastKf.fov,
      };
    }

    // Find the two keyframes we are between
    for (let i = 0; i < sortedKeyframes.length - 1; i++) {
      const a = sortedKeyframes[i];
      const b = sortedKeyframes[i + 1];
      if (globalProgress >= a.globalProgress && globalProgress <= b.globalProgress) {
        const range = b.globalProgress - a.globalProgress;
        const localT = range > 0 ? (globalProgress - a.globalProgress) / range : 0;
        // Smoothstep interpolation (§12)
        const smoothT = localT * localT * (3 - 2 * localT);

        const posA = new THREE.Vector3(...a.position);
        const posB = new THREE.Vector3(...b.position);
        const lookA = new THREE.Vector3(...a.lookAt);
        const lookB = new THREE.Vector3(...b.lookAt);

        const pos = posA.lerp(posB, smoothT);
        const look = lookA.lerp(lookB, smoothT);
        const fov = THREE.MathUtils.lerp(a.fov, b.fov, smoothT);

        return { pos, lookAt: look, fov };
      }
    }

    return {
      pos: new THREE.Vector3(0, 0, 12),
      lookAt: new THREE.Vector3(0, 0, 0),
      fov: 50,
    };
  }

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    updateScrollVelocity(dt);

    const isFreeze =
      typeof window !== 'undefined' &&
      window.location.search.includes('freeze=') &&
      process.env.NEXT_PUBLIC_E2E === '1';

    let progress = scrollStore.progress;
    if (isFreeze) {
      const match = window.location.search.match(/freeze=([\d.]+)/);
      if (match) progress = parseFloat(match[1]);
    }

    const { pos: rawPos, lookAt: rawLookAt, fov: rawFov } = getCameraPathState(progress);

    // Apply cursor parallax shift (§2.1, max 0.4 units on desktop pointer)
    const parallaxX = pointerStore.isTouch ? 0 : pointerStore.normalizedX * motionConfig.cursor.maxCameraParallaxUnits;
    const parallaxY = pointerStore.isTouch ? 0 : pointerStore.normalizedY * (motionConfig.cursor.maxCameraParallaxUnits * 0.6);

    targetPos.current.set(rawPos.x + parallaxX, rawPos.y + parallaxY, rawPos.z);
    targetLookAt.current.set(rawLookAt.x, rawLookAt.y, rawLookAt.z);
    targetFov.current = rawFov;

    if (isFreeze) {
      // Deterministic snap for frozen baseline tests (§21.1)
      camera.position.copy(targetPos.current);
      camera.lookAt(targetLookAt.current);
      if ('fov' in camera) {
        (camera as THREE.PerspectiveCamera).fov = targetFov.current;
        (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
      }
      return;
    }

    // 1. Underdamped Spring on Camera Position (§2.1: stiffness 70, damping 12)
    springX.current.target = targetPos.current.x;
    springY.current.target = targetPos.current.y;
    springZ.current.target = targetPos.current.z;

    const resX = updateSpring(
      springX.current,
      motionConfig.camera.stiffness,
      motionConfig.camera.damping,
      dt
    );
    const resY = updateSpring(
      springY.current,
      motionConfig.camera.stiffness,
      motionConfig.camera.damping,
      dt
    );
    const resZ = updateSpring(
      springZ.current,
      motionConfig.camera.stiffness,
      motionConfig.camera.damping,
      dt
    );

    // Cap maximum deviation to 1.2 world units (§2.1)
    const devX = THREE.MathUtils.clamp(resX.current - targetPos.current.x, -1.2, 1.2);
    const devY = THREE.MathUtils.clamp(resY.current - targetPos.current.y, -1.2, 1.2);
    const devZ = THREE.MathUtils.clamp(resZ.current - targetPos.current.z, -1.2, 1.2);

    currentPos.current.set(
      targetPos.current.x + devX,
      targetPos.current.y + devY,
      targetPos.current.z + devZ
    );
    camera.position.copy(currentPos.current);

    // 2. Damped Follow on LookAt (lambda 6)
    currentLookAt.current.x = damp(
      currentLookAt.current.x,
      targetLookAt.current.x,
      motionConfig.camera.lookAtLambda,
      dt
    );
    currentLookAt.current.y = damp(
      currentLookAt.current.y,
      targetLookAt.current.y,
      motionConfig.camera.lookAtLambda,
      dt
    );
    currentLookAt.current.z = damp(
      currentLookAt.current.z,
      targetLookAt.current.z,
      motionConfig.camera.lookAtLambda,
      dt
    );
    camera.lookAt(currentLookAt.current);

    // 3. Damped Follow on FOV (lambda 5)
    if ('fov' in camera) {
      const pCam = camera as THREE.PerspectiveCamera;
      pCam.fov = damp(pCam.fov, targetFov.current, motionConfig.camera.fovLambda, dt);
      pCam.updateProjectionMatrix();
    }

    // Telemetry tracking for F17 / QA metrics
    const distanceToTarget = currentPos.current.distanceTo(targetPos.current);
    if (Math.abs(scrollStore.velocity) > 0.01) {
      lastScrollTime.current = performance.now();
    } else {
      const settleTime = performance.now() - lastScrollTime.current;
      motionTelemetry.cameraSettleTimeMs = settleTime;
    }
    if (distanceToTarget > maxOvershoot.current) {
      maxOvershoot.current = distanceToTarget;
    }
    motionTelemetry.cameraMaxOvershoot = maxOvershoot.current;
  });

  return null;
}
