export const motionConfig = {
  camera: {
    stiffness: 105,
    damping: 16,
    maxDeviation: 1.2,
    lookAtLambda: 8,
    fovLambda: 7,
    settleTimeLimitMs: 600,
    maxOvershootFraction: 0.03,
  },
  cursor: {
    lambda: 6,
    maxTiltHeroDeg: 6,
    maxTiltOtherDeg: 4,
    maxShiftUnits: 0.3,
    maxCameraParallaxUnits: 0.4,
  },
  velocity: {
    lambda: 10,
    maxSquashStretch: 0.06,
    maxDisplacementMultiplier: 2.0,
  },
  displacement: {
    solidMax: 0.04,
    pointsMax: 0.08,
  },
  springs: {
    light: { stiffness: 160, damping: 16 },
    medium: { stiffness: 120, damping: 15 },
    heavy: { stiffness: 80, damping: 13 },
  },
  breathing: {
    periodSec: 7.5,
    maxScaleDelta: 0.015,
  },
  powerOnDurations: {
    hero: 1.2,
    neuralNet: 1.1,
    terminalPanel: 0.9,
    serverRack: 1.0,
    dataBars: 1.0,
    lattice: 1.2,
    ctaRing: 1.0,
  },
  ui: {
    spring: { stiffness: 260, damping: 28 },
    durations: {
      dur1: 0.12,
      dur2: 0.2,
      dur3: 0.32,
      dur4: 0.6,
      dur5: 1.0,
    },
    easeOut: [0.22, 1, 0.36, 1],
    easeInOut: [0.65, 0, 0.35, 1],
    easeSnap: [0.34, 1.56, 0.64, 1],
  },
};
