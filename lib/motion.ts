import { motionConfig } from '@/data/motionConfig';

/**
 * Spring state and dynamics calculation per §2.1
 */
export interface SpringState {
  current: number;
  velocity: number;
  target: number;
}

export function createSpring(initial: number = 0): SpringState {
  return { current: initial, velocity: 0, target: initial };
}

export function updateSpring(
  spring: SpringState,
  stiffness: number,
  damping: number,
  dt: number
): { current: number; velocity: number } {
  const clampedDt = Math.min(dt, 0.1);
  const force = -stiffness * (spring.current - spring.target) - damping * spring.velocity;
  spring.velocity += force * clampedDt;
  spring.current += spring.velocity * clampedDt;
  return { current: spring.current, velocity: spring.velocity };
}

/**
 * Damped follow helper (exponential decay)
 */
export function damp(current: number, target: number, lambda: number, dt: number): number {
  const clampedDt = Math.min(dt, 0.1);
  return current + (target - current) * (1 - Math.exp(-lambda * clampedDt));
}

/**
 * Smoothstep interpolation
 */
export function smoothstep(min: number, max: number, value: number): number {
  const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
  return x * x * (3 - 2 * x);
}

/**
 * Global shared pointer store
 */
export const pointerStore = {
  x: 0,
  y: 0,
  normalizedX: 0, // -1 to 1
  normalizedY: 0, // -1 to 1
  isTouch: false,
};

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointerStore.isTouch = e.pointerType === 'touch';
      pointerStore.x = e.clientX;
      pointerStore.y = e.clientY;
      pointerStore.normalizedX = (e.clientX / window.innerWidth) * 2 - 1;
      pointerStore.normalizedY = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    { passive: true }
  );

  window.addEventListener(
    'touchstart',
    () => {
      pointerStore.isTouch = true;
    },
    { passive: true }
  );
}

/**
 * Global scroll progress and smoothed velocity store
 */
export const scrollStore = {
  progress: 0, // 0 to 1
  velocity: 0, // raw
  smoothedVelocity: 0, // normalized 0 to 1 with lambda 10
  lastTime: typeof performance !== 'undefined' ? performance.now() : 0,
  lastProgress: 0,
};

if (typeof window !== 'undefined') {
  const syncNativeScroll = () => {
    // Let Lenis drive sub-pixel scrollStore.progress when active to prevent quantized jumps
    if ((window as unknown as { __autentechLenisActive?: boolean }).__autentechLenisActive) {
      return;
    }
    const docEl = document.documentElement;
    const max = docEl.scrollHeight - window.innerHeight;
    if (max > 0) {
      scrollStore.progress = Math.min(1, Math.max(0, window.scrollY / max));
    }
  };

  window.addEventListener('scroll', syncNativeScroll, { passive: true });
  // Initial sync on load
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    syncNativeScroll();
  } else {
    window.addEventListener('DOMContentLoaded', syncNativeScroll, { once: true });
  }
}

export function updateScrollVelocity(dt: number) {
  scrollStore.smoothedVelocity = damp(
    scrollStore.smoothedVelocity,
    Math.min(1, Math.abs(scrollStore.velocity)),
    motionConfig.velocity.lambda,
    dt
  );
}

/**
 * Motion telemetry debug hook for F17 & E2E tests
 */
export interface MotionTelemetry {
  cameraSettleTimeMs: number;
  cameraMaxOvershoot: number;
  maxTiltDegrees: number;
  scenePowerOnElapsed: Record<string, number>;
  sceneFormedState: Record<string, boolean>;
}

export const motionTelemetry: MotionTelemetry = {
  cameraSettleTimeMs: 0,
  cameraMaxOvershoot: 0,
  maxTiltDegrees: 0,
  scenePowerOnElapsed: {},
  sceneFormedState: {},
};

if (typeof window !== 'undefined') {
  (window as unknown as { __motion: MotionTelemetry }).__motion = motionTelemetry;
}
