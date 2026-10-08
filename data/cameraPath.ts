import { SceneKeyframe } from './types';

export type { SceneKeyframe };

export const DIR_SIGN = 1;

export interface SceneWindow {
  id: string;
  vh: number;
}

export const SCENE_WINDOWS: SceneWindow[] = [
  { id: 'hero', vh: 100 },
  { id: 'picker', vh: 60 },
  { id: 'ai-automation', vh: 150 },
  { id: 'software-engineering', vh: 150 },
  { id: 'cloud-operations', vh: 150 },
  { id: 'data-analytics', vh: 150 },
  { id: 'strategy-growth', vh: 150 },
  { id: 'process', vh: 200 },
  { id: 'work', vh: 130 },
  { id: 'testimonials', vh: 100 },
  { id: 'faq', vh: 60 },
  { id: 'cta', vh: 70 },
];

export const TOTAL_VH = SCENE_WINDOWS.reduce((sum, item) => sum + item.vh, 0);

export const SCENE_MAP = {
  hero: 'sections/Hero',
  picker: 'sections/QuickPicker',
  'ai-automation': 'sections/Departments',
  'software-engineering': 'sections/Departments',
  'cloud-operations': 'sections/Departments',
  'data-analytics': 'sections/Departments',
  'strategy-growth': 'sections/Departments',
  process: 'sections/Process',
  work: 'sections/Work',
  testimonials: 'sections/ProofWall',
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
  'data-analytics': [6 * DIR_SIGN, 0, -120] as [number, number, number],
  'strategy-growth': [0, 0, -150] as [number, number, number],
  tunnelProcess: [0, 0, -170] as [number, number, number],
  cta: [0, 0, -210] as [number, number, number],
};

export const DEFAULT_KEYFRAMES: SceneKeyframe[] = [
  { scene: 'hero', at: 0, position: [0, 0, 12], lookAt: [0, 0, 0], fov: 50 },
  { scene: 'hero', at: 1, position: [0, 0.5, 9], lookAt: [0, 0, 0], fov: 50 },

  { scene: 'picker', at: 0, position: [0, 0.5, 9], lookAt: [0, 0, 0], fov: 50 },
  { scene: 'picker', at: 1, position: [0, 0, -12], lookAt: [0, 0, -30], fov: 55 },

  { scene: 'ai-automation', at: 0, position: [0, 0, -12], lookAt: [0, 0, -30], fov: 55 },
  { scene: 'ai-automation', at: 0.2, position: [-2 * DIR_SIGN, 1, -22], lookAt: [0, 0, -30], fov: 50 },
  { scene: 'ai-automation', at: 0.8, position: [-1 * DIR_SIGN, 1.2, -23], lookAt: [0, 0, -30], fov: 50 },
  { scene: 'ai-automation', at: 1, position: [0, 1, -40], lookAt: [6 * DIR_SIGN, 0, -60], fov: 50 },

  { scene: 'software-engineering', at: 0.2, position: [1 * DIR_SIGN, 1, -52], lookAt: [6 * DIR_SIGN, 0, -60], fov: 50 },
  { scene: 'software-engineering', at: 0.8, position: [2 * DIR_SIGN, 1.2, -53], lookAt: [6 * DIR_SIGN, 0, -60], fov: 50 },
  { scene: 'software-engineering', at: 1, position: [0, 1, -70], lookAt: [-6 * DIR_SIGN, 0, -90], fov: 50 },

  { scene: 'cloud-operations', at: 0.2, position: [-1 * DIR_SIGN, 1, -82], lookAt: [-6 * DIR_SIGN, 0, -90], fov: 50 },
  { scene: 'cloud-operations', at: 0.8, position: [-2 * DIR_SIGN, 1.2, -83], lookAt: [-6 * DIR_SIGN, 0, -90], fov: 50 },
  { scene: 'cloud-operations', at: 1, position: [0, 1, -100], lookAt: [6 * DIR_SIGN, 0, -120], fov: 50 },

  { scene: 'data-analytics', at: 0.2, position: [1 * DIR_SIGN, 2, -112], lookAt: [6 * DIR_SIGN, 0, -120], fov: 50 },
  { scene: 'data-analytics', at: 0.8, position: [2 * DIR_SIGN, 2.2, -113], lookAt: [6 * DIR_SIGN, 0, -120], fov: 50 },
  { scene: 'data-analytics', at: 1, position: [0, 1.8, -130], lookAt: [0, 0, -150], fov: 50 },

  { scene: 'strategy-growth', at: 0.2, position: [0, 1.5, -141], lookAt: [0, 0, -150], fov: 50 },
  { scene: 'strategy-growth', at: 0.8, position: [0, 1.8, -142], lookAt: [0, 0, -150], fov: 50 },
  { scene: 'strategy-growth', at: 1, position: [0, 0, -165], lookAt: [0, 0, -195], fov: 55 },

  { scene: 'process', at: 0, position: [0, 0, -165], lookAt: [0, 0, -195], fov: 55 },
  { scene: 'process', at: 1, position: [0, 0, -170], lookAt: [0, 0, -195], fov: 55 },

  { scene: 'work', at: 0, position: [0, 0, -170], lookAt: [0, 0, -200], fov: 55 },
  { scene: 'work', at: 1, position: [0, 0, -172], lookAt: [0, 0, -200], fov: 55 },

  { scene: 'testimonials', at: 0, position: [0, 0, -172], lookAt: [0, 0, -200], fov: 55 },
  { scene: 'testimonials', at: 1, position: [0, 0, -174], lookAt: [0, 0, -200], fov: 55 },

  { scene: 'faq', at: 0, position: [0, 0, -174], lookAt: [0, 0, -200], fov: 55 },
  { scene: 'faq', at: 1, position: [0, 0, -175], lookAt: [0, 0, -200], fov: 55 },

  { scene: 'cta', at: 0, position: [0, 0, -185], lookAt: [0, 0, -210], fov: 55 },
  { scene: 'cta', at: 1, position: [0, 0, -195], lookAt: [0, 0, -210], fov: 55 },
];
