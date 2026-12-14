import { SceneKeyframe } from './types';

export type { SceneKeyframe };

export const DIR_SIGN = 1;

export interface SceneWindow {
  id: string;
  vh: number;
}

export const SCENE_WINDOWS: SceneWindow[] = [
  { id: 'hero', vh: 100 },
  { id: 'ai-automation', vh: 110 },
  { id: 'software-engineering', vh: 110 },
  { id: 'strategy-growth', vh: 110 },
  { id: 'creative-media', vh: 110 },
  { id: 'why-autentech', vh: 110 },
  { id: 'process', vh: 160 },
  { id: 'work', vh: 130 },
  { id: 'social-showcase', vh: 100 },
  { id: 'tech-stack', vh: 70 },
  { id: 'faq', vh: 70 },
  { id: 'cta', vh: 80 },
];

export const TOTAL_VH = SCENE_WINDOWS.reduce((sum, item) => sum + item.vh, 0);

export const SCENE_MAP = {
  hero: 'sections/Hero',
  'ai-automation': 'sections/ServicesPillars',
  'software-engineering': 'sections/ServicesPillars',
  'strategy-growth': 'sections/ServicesPillars',
  'creative-media': 'sections/ServicesPillars',
  'why-autentech': 'sections/WhyLumavane',
  process: 'sections/Process',
  work: 'sections/Work',
  'social-showcase': 'sections/SocialShowcase',
  'tech-stack': 'sections/TechStackRow',
  faq: 'sections/Faq',
  cta: 'sections/FinalCta',
} as const;

// Build-time sanity assertion
SCENE_WINDOWS.forEach((w) => {
  if (!(w.id in SCENE_MAP)) {
    throw new Error(`Scene window id ${w.id} is missing in SCENE_MAP`);
  }
});

// Scene cumulative boundaries [startProgress, endProgress]
export const SCENE_PROGRESS_RANGES: Record<string, { start: number; end: number; vh: number }> = {};
let accumulatedVh = 0;
SCENE_WINDOWS.forEach((item) => {
  const start = accumulatedVh / TOTAL_VH;
  accumulatedVh += item.vh;
  const end = accumulatedVh / TOTAL_VH;
  SCENE_PROGRESS_RANGES[item.id] = { start, end, vh: item.vh };
});

export function progressAt(sceneId: string, localProgress: number): number {
  const range = SCENE_PROGRESS_RANGES[sceneId];
  if (!range) return 0;
  return range.start + (range.end - range.start) * Math.max(0, Math.min(1, localProgress));
}

export function getSceneLocalProgress(sceneId: string, globalProgress: number): number {
  const range = SCENE_PROGRESS_RANGES[sceneId];
  if (!range) return 0;
  if (globalProgress <= range.start) return 0;
  if (globalProgress >= range.end) return 1;
  return (globalProgress - range.start) / (range.end - range.start);
}

export const OBJECT_POSITIONS = {
  hero: [0, 0, 0] as [number, number, number],
  'ai-automation': [0, 0, -30] as [number, number, number],
  'software-engineering': [6 * DIR_SIGN, 0, -60] as [number, number, number],
  'cloud-operations': [-6 * DIR_SIGN, 0, -90] as [number, number, number],
  'strategy-growth': [6 * DIR_SIGN, 0, -120] as [number, number, number],
  'creative-media': [0, 0, -150] as [number, number, number],
  'why-autentech': [-6 * DIR_SIGN, 0, -180] as [number, number, number],
  tunnelProcess: [0, 0, -205] as [number, number, number],
  cta: [0, 0, -240] as [number, number, number],
};

export const DEFAULT_KEYFRAMES: SceneKeyframe[] = [
  { scene: 'hero', at: 0, position: [0, 0, 12], lookAt: [0, 0, 0], fov: 50 },
  { scene: 'hero', at: 1, position: [0, 0.5, 8], lookAt: [0, 0, -10], fov: 52 },

  { scene: 'ai-automation', at: 0, position: [0, 0, -12], lookAt: [0, 0, -30], fov: 54 },
  { scene: 'ai-automation', at: 0.3, position: [-2.2 * DIR_SIGN, 1, -21], lookAt: [0, 0, -30], fov: 50 },
  { scene: 'ai-automation', at: 0.8, position: [-1.4 * DIR_SIGN, 1.2, -23], lookAt: [0, 0, -30], fov: 50 },
  { scene: 'ai-automation', at: 1, position: [0, 1, -40], lookAt: [6 * DIR_SIGN, 0, -60], fov: 50 },

  { scene: 'software-engineering', at: 0.2, position: [1 * DIR_SIGN, 1, -51], lookAt: [6 * DIR_SIGN, 0, -60], fov: 50 },
  { scene: 'software-engineering', at: 0.8, position: [2 * DIR_SIGN, 1.2, -53], lookAt: [6 * DIR_SIGN, 0, -60], fov: 50 },
  { scene: 'software-engineering', at: 1, position: [0, 1, -72], lookAt: [-6 * DIR_SIGN, 0, -90], fov: 50 },

  { scene: 'strategy-growth', at: 0.2, position: [-1.5 * DIR_SIGN, 1.2, -82], lookAt: [-6 * DIR_SIGN, 0, -90], fov: 50 },
  { scene: 'strategy-growth', at: 0.6, position: [1.5 * DIR_SIGN, 2, -111], lookAt: [6 * DIR_SIGN, 0, -120], fov: 50 },
  { scene: 'strategy-growth', at: 1, position: [0, 1.5, -130], lookAt: [0, 0, -150], fov: 50 },

  { scene: 'creative-media', at: 0.25, position: [-2 * DIR_SIGN, 0.8, -141], lookAt: [0, 0, -150], fov: 50 },
  { scene: 'creative-media', at: 0.8, position: [-1 * DIR_SIGN, 1.0, -142], lookAt: [0, 0, -150], fov: 50 },
  { scene: 'creative-media', at: 1, position: [0, 1.0, -162], lookAt: [-6 * DIR_SIGN, 0, -180], fov: 50 },

  { scene: 'why-autentech', at: 0.2, position: [-1 * DIR_SIGN, 1.5, -170], lookAt: [-6 * DIR_SIGN, 0, -180], fov: 50 },
  { scene: 'why-autentech', at: 0.8, position: [-2 * DIR_SIGN, 1.6, -172], lookAt: [-6 * DIR_SIGN, 0, -180], fov: 50 },
  { scene: 'why-autentech', at: 1, position: [0, 0, -195], lookAt: [0, 0, -225], fov: 55 },

  { scene: 'process', at: 0, position: [0, 0, -195], lookAt: [0, 0, -225], fov: 55 },
  { scene: 'process', at: 1, position: [0, 0, -206], lookAt: [0, 0, -230], fov: 55 },

  { scene: 'work', at: 0, position: [0, 0, -206], lookAt: [0, 0, -230], fov: 55 },
  { scene: 'work', at: 1, position: [0, 0, -212], lookAt: [0, 0, -235], fov: 55 },

  { scene: 'social-showcase', at: 0, position: [0, 0, -212], lookAt: [0, 0, -235], fov: 55 },
  { scene: 'social-showcase', at: 1, position: [0, 0, -217], lookAt: [0, 0, -235], fov: 55 },

  { scene: 'tech-stack', at: 0, position: [0, 0, -217], lookAt: [0, 0, -238], fov: 55 },
  { scene: 'tech-stack', at: 1, position: [0, 0, -220], lookAt: [0, 0, -238], fov: 55 },

  { scene: 'faq', at: 0, position: [0, 0, -220], lookAt: [0, 0, -240], fov: 55 },
  { scene: 'faq', at: 1, position: [0, 0, -223], lookAt: [0, 0, -240], fov: 55 },

  { scene: 'cta', at: 0, position: [0, 0, -225], lookAt: [0, 0, -240], fov: 55 },
  { scene: 'cta', at: 1, position: [0, 0, -232], lookAt: [0, 0, -240], fov: 55 },
];
