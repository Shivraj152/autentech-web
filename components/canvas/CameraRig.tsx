'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  DEFAULT_KEYFRAMES,
  progressAt,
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

// Precompute sorted camera keyframes once at module load (zero per-frame allocations)
const SORTED_KEYFRAMES = DEFAULT_KEYFRAMES.map((kf) => ({
  ...kf,
  globalProgress: progressAt(kf.scene, kf.at),
})).sort((a, b) => a.globalProgress - b.globalProgress);

// Reusable scratch vectors for per-frame path evaluation
const _outPos = new THREE.Vector3();
const _outLook = new THREE.Vector3();
const _posA = new THREE.Vector3();
const _posB = new THREE.Vector3();
const _lookA = new THREE.Vector3();
const _lookB = new THREE.Vector3();

function evaluateCameraPath(globalProgress: number): {
  pos: THREE.Vector3;
  lookAt: THREE.Vector3;
  fov: number;
} {
  const first = SORTED_KEYFRAMES[0];
  if (globalProgress <= first.globalProgress) {
    _outPos.set(first.position[0], first.position[1], first.position[2]);
    _outLook.set(first.lookAt[0], first.lookAt[1], first.lookAt[2]);
    return { pos: _outPos, lookAt: _outLook, fov: first.fov };
  }

  const last = SORTED_KEYFRAMES[SORTED_KEYFRAMES.length - 1];
  if (globalProgress >= last.globalProgress) {
    _outPos.set(last.position[0], last.position[1], last.position[2]);
    _outLook.set(last.lookAt[0], last.lookAt[1], last.lookAt[2]);
    return { pos: _outPos, lookAt: _outLook, fov: last.fov };
  }

  for (let i = 0; i < SORTED_KEYFRAMES.length - 1; i++) {
    const a = SORTED_KEYFRAMES[i];
    const b = SORTED_KEYFRAMES[i + 1];
    if (globalProgress >= a.globalProgress && globalProgress <= b.globalProgress) {
      const range = b.globalProgress - a.globalProgress;
      const localT = range > 0 ? (globalProgress - a.globalProgress) / range : 0;
      const smoothT = localT * localT * (3 - 2 * localT);

      _posA.set(a.position[0], a.position[1], a.position[2]);
      _posB.set(b.position[0], b.position[1], b.position[2]);
      _lookA.set(a.lookAt[0], a.lookAt[1], a.lookAt[2]);
      _lookB.set(b.lookAt[0], b.lookAt[1], b.lookAt[2]);

      _outPos.lerpVectors(_posA, _posB, smoothT);
      _outLook.lerpVectors(_lookA, _lookB, smoothT);
      const fov = THREE.MathUtils.lerp(a.fov, b.fov, smoothT);

      return { pos: _outPos, lookAt: _outLook, fov };
    }
  }

  _outPos.set(0, 0, 12);
  _outLook.set(0, 0, 0);
  return { pos: _outPos, lookAt: _outLook, fov: 50 };
}

export default function CameraRig() {
  const { camera } = useThree();

  const targetPos = useRef(new THREE.Vector3(0, 0, 12));
  const currentPos = useRef(new THREE.Vector3(0, 0, 12));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const targetFov = useRef(50);
  const smoothedProgress = useRef(0);

  const springX = useRef(createSpring(0));
  const springY = useRef(createSpring(0));
  const springZ = useRef(createSpring(12));

  const lastScrollTime = useRef(performance.now());
  const maxOvershoot = useRef(0);
  const isFirstFrame = useRef(true);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    updateScrollVelocity(dt);

    const isFreeze =
      typeof window !== 'undefined' &&
      window.location.search.includes('freeze=') &&
      process.env.NEXT_PUBLIC_E2E === '1';

    let progress = scrollStore.progress;
    if (typeof window !== 'undefined' && progress === 0 && window.scrollY > 0) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll > 0) {
        progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      }
    }

    if (isFreeze) {
      const match = window.location.search.match(/freeze=([\d.]+)/);
      if (match) progress = parseFloat(match[1]);
      smoothedProgress.current = progress;
    } else if (isFirstFrame.current) {
      smoothedProgress.current = progress;
    } else {
      smoothedProgress.current = damp(smoothedProgress.current, progress, 16, dt);
    }

    const { pos: rawPos, lookAt: rawLookAt, fov: rawFov } = evaluateCameraPath(
      smoothedProgress.current
    );

    const parallaxX = pointerStore.isTouch
      ? 0
      : pointerStore.normalizedX * motionConfig.cursor.maxCameraParallaxUnits;
    const parallaxY = pointerStore.isTouch
      ? 0
      : pointerStore.normalizedY * (motionConfig.cursor.maxCameraParallaxUnits * 0.6);

    targetPos.current.set(rawPos.x + parallaxX, rawPos.y + parallaxY, rawPos.z);
    targetLookAt.current.set(rawLookAt.x, rawLookAt.y, rawLookAt.z);
    targetFov.current = rawFov;

    if (isFirstFrame.current) {
      isFirstFrame.current = false;
      springX.current.current = targetPos.current.x;
      springY.current.current = targetPos.current.y;
      springZ.current.current = targetPos.current.z;
      currentLookAt.current.copy(targetLookAt.current);
      camera.position.copy(targetPos.current);
      camera.lookAt(targetLookAt.current);
      if ('fov' in camera) {
        const pCam = camera as THREE.PerspectiveCamera;
        pCam.fov = targetFov.current;
        pCam.updateProjectionMatrix();
      }
    }

    if (isFreeze) {
      camera.position.copy(targetPos.current);
      camera.lookAt(targetLookAt.current);
      if ('fov' in camera) {
        const pCam = camera as THREE.PerspectiveCamera;
        pCam.fov = targetFov.current;
        pCam.updateProjectionMatrix();
      }
      return;
    }

    // Sub-step spring integration (<= 1/120s per step) for silky stability
    springX.current.target = targetPos.current.x;
    springY.current.target = targetPos.current.y;
    springZ.current.target = targetPos.current.z;

    const subSteps = dt > 0.01 ? 2 : 1;
    const subDt = dt / subSteps;
    for (let s = 0; s < subSteps; s++) {
      updateSpring(springX.current, motionConfig.camera.stiffness, motionConfig.camera.damping, subDt);
      updateSpring(springY.current, motionConfig.camera.stiffness, motionConfig.camera.damping, subDt);
      updateSpring(springZ.current, motionConfig.camera.stiffness, motionConfig.camera.damping, subDt);
    }

    const devX = THREE.MathUtils.clamp(springX.current.current - targetPos.current.x, -1.2, 1.2);
    const devY = THREE.MathUtils.clamp(springY.current.current - targetPos.current.y, -1.2, 1.2);
    const devZ = THREE.MathUtils.clamp(springZ.current.current - targetPos.current.z, -1.2, 1.2);

    currentPos.current.set(
      targetPos.current.x + devX,
      targetPos.current.y + devY,
      targetPos.current.z + devZ
    );
    camera.position.copy(currentPos.current);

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

    if ('fov' in camera) {
      const pCam = camera as THREE.PerspectiveCamera;
      const nextFov = damp(pCam.fov, targetFov.current, motionConfig.camera.fovLambda, dt);
      if (Math.abs(nextFov - pCam.fov) > 0.002) {
        pCam.fov = nextFov;
        pCam.updateProjectionMatrix();
      }
    }

    const distanceToTarget = currentPos.current.distanceTo(targetPos.current);
    if (Math.abs(scrollStore.velocity) > 0.01) {
      lastScrollTime.current = performance.now();
    } else {
      motionTelemetry.cameraSettleTimeMs = performance.now() - lastScrollTime.current;
    }
    if (distanceToTarget > maxOvershoot.current) {
      maxOvershoot.current = distanceToTarget;
    }
    motionTelemetry.cameraMaxOvershoot = maxOvershoot.current;
  });

  return null;
}
