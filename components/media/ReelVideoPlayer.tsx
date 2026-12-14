'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Film,
  Check,
} from 'lucide-react';

interface StoryScene {
  tag: string;
  captionTop: string;
  captionAccent: string;
  visualType: 'establishing' | 'colorgrade' | 'product' | 'conversion';
}

interface ReelStory {
  id: string;
  brand: string;
  handle: string;
  category: string;
  metricBadge: string;
  likes: number;
  comments: number;
  audio: string;
  accentPrimary: string;
  accentSecondary: string;
  bgBase: string;
  description: string;
  scenes: StoryScene[];
}

const REEL_STORIES: ReelStory[] = [
  {
    id: 'cafe-aroma',
    brand: 'Concept · Specialty Cafe',
    handle: '@autentech',
    category: 'Brand Story Concept',
    metricBadge: '9:16 Studio Cut',
    likes: 0,
    comments: 0,
    audio: 'AutenTech Studio • Beat Sync Track',
    accentPrimary: '#3B82F6',
    accentSecondary: '#06B6D4',
    bgBase: '#0B132B',
    description:
      'Sample 9:16 brand launch sequence demonstrating pacing, color grading, and captions.',
    scenes: [
      {
        tag: 'SCENE 01 · HOOK',
        captionTop: 'Opening three seconds crafted',
        captionAccent: 'around motion & clean lighting',
        visualType: 'establishing',
      },
      {
        tag: 'SCENE 02 · GRADE',
        captionTop: 'RAW LOG vs AutenTech',
        captionAccent: 'Rec.709 color grade pass',
        visualType: 'colorgrade',
      },
      {
        tag: 'SCENE 03 · CRAFT',
        captionTop: 'Beat-matched close-ups +',
        captionAccent: 'readable lower-third captions',
        visualType: 'product',
      },
      {
        tag: 'SCENE 04 · OUTRO',
        captionTop: 'Clear final prompt linking',
        captionAccent: 'viewers to booking or storefront',
        visualType: 'conversion',
      },
    ],
  },
  {
    id: 'finstack-founder',
    brand: 'Concept · B2B SaaS Cut',
    handle: '@autentech',
    category: 'Founder Walkthrough',
    metricBadge: '60FPS Screen Track',
    likes: 0,
    comments: 0,
    audio: 'Original Audio • Voiceover Cut',
    accentPrimary: '#06B6D4',
    accentSecondary: '#3B82F6',
    bgBase: '#091526',
    description:
      'Turning product demos into a concise 30-second founder walkthrough without fluff.',
    scenes: [
      {
        tag: 'SCENE 01 · CONTEXT',
        captionTop: 'State the workflow bottleneck',
        captionAccent: 'in plain everyday language',
        visualType: 'establishing',
      },
      {
        tag: 'SCENE 02 · UI ZOOM',
        captionTop: 'Tracked dashboard highlights',
        captionAccent: 'graded for mobile screens',
        visualType: 'colorgrade',
      },
      {
        tag: 'SCENE 03 · SYSTEM',
        captionTop: 'Clean animated callouts show',
        captionAccent: 'how the automation connects',
        visualType: 'product',
      },
      {
        tag: 'SCENE 04 · NEXT STEP',
        captionTop: 'Direct call-to-action card',
        captionAccent: 'for scheduling a live walkthrough',
        visualType: 'conversion',
      },
    ],
  },
  {
    id: 'aura-skincare',
    brand: 'Concept · Product Commercial',
    handle: '@autentech',
    category: 'Commercial Reel',
    metricBadge: '4K Macro & Grade',
    likes: 0,
    comments: 0,
    audio: 'Commercial Score • 118 BPM',
    accentPrimary: '#3B82F6',
    accentSecondary: '#60A5FA',
    bgBase: '#0D111D',
    description:
      'Sample product reel contrasting flat studio footage against graded motion cuts.',
    scenes: [
      {
        tag: 'SCENE 01 · OPENING',
        captionTop: 'Replace static product stills',
        captionAccent: 'with rhythmic camera movement',
        visualType: 'establishing',
      },
      {
        tag: 'SCENE 02 · STUDIO GRADE',
        captionTop: 'Balanced highlights and crisp',
        captionAccent: 'surface contrast on mobile',
        visualType: 'colorgrade',
      },
      {
        tag: 'SCENE 03 · DETAIL',
        captionTop: 'Synchronized audio peaks +',
        captionAccent: 'tight visual transitions',
        visualType: 'product',
      },
      {
        tag: 'SCENE 04 · DELIVERY',
        captionTop: 'Exported in 9:16, 4:5 & 16:9',
        captionAccent: 'ready for organic and paid feeds',
        visualType: 'conversion',
      },
    ],
  },
];

const SCENE_DURATION_MS = 3200;

interface ReelVideoPlayerProps {
  compact?: boolean;
  onShareClick?: () => void;
}

export default function ReelVideoPlayer({ compact = false, onShareClick }: ReelVideoPlayerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [storyIndex, setStoryIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const sceneProgressRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [likedStories, setLikedStories] = useState<Record<string, boolean>>({});
  const [savedStories, setSavedStories] = useState<Record<string, boolean>>({});
  const [copiedShare, setCopiedShare] = useState(false);

  const story = REEL_STORIES[storyIndex];
  const scene = story.scenes[sceneIndex];
  const isLiked = !!likedStories[story.id];
  const isSaved = !!savedStories[story.id];

  const handleNextStory = () => {
    setStoryIndex((prev) => (prev + 1) % REEL_STORIES.length);
    setSceneIndex(0);
    sceneProgressRef.current = 0;
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const handlePrevStory = () => {
    setStoryIndex((prev) => (prev - 1 + REEL_STORIES.length) % REEL_STORIES.length);
    setSceneIndex(0);
    sceneProgressRef.current = 0;
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const selectStory = (idx: number) => {
    setStoryIndex(idx);
    setSceneIndex(0);
    sceneProgressRef.current = 0;
    setSceneProgress(0);
    setIsPlaying(true);
  };

  const handleShare = () => {
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 1800);
    if (onShareClick) onShareClick();
  };

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let accumulatedMs = sceneProgressRef.current * SCENE_DURATION_MS;
    let localScene = sceneIndex;
    let localStory = storyIndex;

    const renderFrame = (now: number) => {
      const dt = Math.min(now - lastTime, 60);
      lastTime = now;

      if (isPlaying) {
        accumulatedMs += dt;
        if (accumulatedMs >= SCENE_DURATION_MS) {
          accumulatedMs = 0;
          if (localScene + 1 < REEL_STORIES[localStory].scenes.length) {
            localScene += 1;
            setSceneIndex(localScene);
          } else {
            localScene = 0;
            localStory = (localStory + 1) % REEL_STORIES.length;
            setStoryIndex(localStory);
            setSceneIndex(0);
          }
        }
        const frac = accumulatedMs / SCENE_DURATION_MS;
        sceneProgressRef.current = frac;
        setSceneProgress(frac);
      }

      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          const activeStory = REEL_STORIES[localStory];
          const activeScene = activeStory.scenes[localScene];
          const t = now * 0.001;
          const p = accumulatedMs / SCENE_DURATION_MS;

          // Rich dark studio backdrop with subtle Ken Burns camera drift
          const camX = Math.sin(t * 0.7) * 14;
          const camY = Math.cos(t * 0.5) * 10;

          const bgGrad = ctx.createLinearGradient(0, 0, w, h);
          bgGrad.addColorStop(0, '#070B14');
          bgGrad.addColorStop(0.5, activeStory.bgBase);
          bgGrad.addColorStop(1, '#050811');
          ctx.fillStyle = bgGrad;
          ctx.fillRect(0, 0, w, h);

          // Atmospheric studio rim lights
          const glow1 = ctx.createRadialGradient(
            w * 0.25 + camX,
            h * 0.3 + camY,
            10,
            w * 0.25 + camX,
            h * 0.3 + camY,
            w * 0.8
          );
          glow1.addColorStop(0, 'rgba(59, 130, 246, 0.32)');
          glow1.addColorStop(1, 'rgba(59, 130, 246, 0)');
          ctx.fillStyle = glow1;
          ctx.fillRect(0, 0, w, h);

          const glow2 = ctx.createRadialGradient(
            w * 0.8 - camX,
            h * 0.65 - camY,
            8,
            w * 0.8 - camX,
            h * 0.65 - camY,
            w * 0.75
          );
          glow2.addColorStop(0, 'rgba(6, 182, 212, 0.28)');
          glow2.addColorStop(1, 'rgba(6, 182, 212, 0)');
          ctx.fillStyle = glow2;
          ctx.fillRect(0, 0, w, h);

          // Perspective grid lines in studio floor
          ctx.strokeStyle = 'rgba(59, 130, 246, 0.12)';
          ctx.lineWidth = 1;
          for (let i = -3; i <= 6; i++) {
            const x = i * (w / 5) + ((t * 18) % (w / 5));
            ctx.beginPath();
            ctx.moveTo(x, h * 0.55);
            ctx.lineTo(w * 0.5 + (x - w * 0.5) * 2.2, h);
            ctx.stroke();
          }

          // Scene-specific real-life visual composition
          const cx = w * 0.5 + camX * 0.4;
          const cy = h * 0.43 + camY * 0.4;

          if (activeScene.visualType === 'establishing') {
            // Cinematic studio lens & moving city/office bokeh silhouette
            for (let b = 0; b < 14; b++) {
              const bx = ((b * 73 + t * (16 + (b % 4) * 5)) % (w + 60)) - 30;
              const by = h * 0.22 + ((b * 47) % (h * 0.42));
              const br = 8 + (b % 5) * 6;
              ctx.beginPath();
              ctx.arc(bx, by, br, 0, Math.PI * 2);
              ctx.fillStyle =
                b % 2 === 0 ? 'rgba(59, 130, 246, 0.16)' : 'rgba(6, 182, 212, 0.14)';
              ctx.fill();
            }

            // Story Subject Card in center
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(1 + p * 0.05, 1 + p * 0.05);
            ctx.fillStyle = 'rgba(17, 24, 39, 0.78)';
            ctx.strokeStyle = 'rgba(59, 130, 246, 0.55)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(-105, -72, 210, 144, 18);
            ctx.fill();
            ctx.stroke();

            // Animated coffee/product/SaaS focal emblem inside frame
            ctx.beginPath();
            ctx.arc(0, -10, 34, 0, Math.PI * 2);
            ctx.strokeStyle = '#06B6D4';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(0, -10, 24, t, t + Math.PI * 1.4);
            ctx.strokeStyle = '#3B82F6';
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '700 13px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(activeStory.brand.toUpperCase(), 0, 44);
            ctx.fillStyle = '#67E8F9';
            ctx.font = '600 10px monospace';
            ctx.fillText(activeStory.category.toUpperCase(), 0, 60);
            ctx.restore();
          } else if (activeScene.visualType === 'colorgrade') {
            // Split-screen RAW vs Graded wipe comparison
            const wipeX = w * (0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.1)));

            // Left: Flat/Desaturated RAW footage card
            ctx.save();
            ctx.beginPath();
            ctx.rect(0, 0, wipeX, h);
            ctx.clip();
            ctx.fillStyle = '#1E2430';
            ctx.beginPath();
            ctx.roundRect(cx - 110, cy - 80, 220, 160, 16);
            ctx.fill();
            ctx.strokeStyle = '#64748B';
            ctx.lineWidth = 1.5;
            ctx.stroke();
            ctx.fillStyle = '#94A3B8';
            ctx.font = '700 11px monospace';
            ctx.textAlign = 'left';
            ctx.fillText('RAW LOG PROFILE', cx - 94, cy - 54);
            // Monochrome bars
            for (let k = 0; k < 5; k++) {
              ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
              ctx.fillRect(cx - 90 + k * 36, cy + 30 - (k + 1) * 10, 22, (k + 1) * 10);
            }
            ctx.restore();

            // Right: Graded High-Contrast Studio Output
            ctx.save();
            ctx.beginPath();
            ctx.rect(wipeX, 0, w - wipeX, h);
            ctx.clip();
            const gradCard = ctx.createLinearGradient(cx - 110, cy - 80, cx + 110, cy + 80);
            gradCard.addColorStop(0, '#0F2547');
            gradCard.addColorStop(1, '#082F49');
            ctx.fillStyle = gradCard;
            ctx.beginPath();
            ctx.roundRect(cx - 110, cy - 80, 220, 160, 16);
            ctx.fill();
            ctx.strokeStyle = '#06B6D4';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.fillStyle = '#22D3EE';
            ctx.font = '700 11px monospace';
            ctx.textAlign = 'right';
            ctx.fillText('AUTENTECH GRADE LUT', cx + 94, cy - 54);
            for (let k = 0; k < 5; k++) {
              ctx.fillStyle = k % 2 === 0 ? '#3B82F6' : '#06B6D4';
              ctx.fillRect(cx - 90 + k * 36, cy + 30 - (k + 1) * 12, 22, (k + 1) * 12);
            }
            ctx.restore();

            // Active vertical wipe line
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(wipeX, cy - 92);
            ctx.lineTo(wipeX, cy + 92);
            ctx.stroke();

            ctx.fillStyle = '#3B82F6';
            ctx.beginPath();
            ctx.arc(wipeX, cy, 11, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#FFFFFF';
            ctx.stroke();
          } else if (activeScene.visualType === 'product') {
            // Kinetic motion graphics & audio waveform timeline
            ctx.save();
            ctx.translate(cx, cy);
            ctx.fillStyle = 'rgba(10, 15, 28, 0.88)';
            ctx.strokeStyle = 'rgba(6, 182, 212, 0.55)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.roundRect(-115, -78, 230, 156, 16);
            ctx.fill();
            ctx.stroke();

            // Motion track header
            ctx.fillStyle = '#60A5FA';
            ctx.font = '700 10px monospace';
            ctx.textAlign = 'left';
            ctx.fillText('60FPS MOTION TIMELINE', -98, -52);

            // Live oscillating equalizer bars
            for (let b = 0; b < 18; b++) {
              const barH = 14 + Math.abs(Math.sin(t * 6 + b * 0.65)) * 48;
              ctx.fillStyle = b % 3 === 0 ? '#06B6D4' : '#3B82F6';
              ctx.beginPath();
              ctx.roundRect(-94 + b * 10.5, 24 - barH, 6, barH, 3);
              ctx.fill();
            }

            // Moving playhead scrubber
            const headX = -94 + ((p * 188) % 188);
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(headX, -36);
            ctx.lineTo(headX, 34);
            ctx.stroke();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '600 11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Beat-Synced Cut + Captioning', 0, 56);
            ctx.restore();
          } else {
            // Conversion & Growth Metric Celebration Frame
            ctx.save();
            ctx.translate(cx, cy);
            ctx.fillStyle = 'rgba(11, 20, 38, 0.9)';
            ctx.strokeStyle = '#3B82F6';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(-112, -74, 224, 148, 18);
            ctx.fill();
            ctx.stroke();

            // Upward growth curve
            ctx.beginPath();
            ctx.moveTo(-88, 28);
            ctx.quadraticCurveTo(-20, 20, 86, -42);
            ctx.strokeStyle = '#06B6D4';
            ctx.lineWidth = 3.5;
            ctx.stroke();

            // Glowing tip
            ctx.beginPath();
            ctx.arc(86, -42, 6 + Math.sin(t * 6) * 2, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '800 18px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(activeStory.metricBadge, 0, -4);

            ctx.fillStyle = '#38BDF8';
            ctx.font = '600 10px monospace';
            ctx.fillText('CONCEPT PRODUCTION FORMAT', 0, 48);
            ctx.restore();
          }

          // Viewfinder corner brackets
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = 1.5;
          const m = 16;
          const len = 14;
          // Top-left
          ctx.beginPath();
          ctx.moveTo(m, m + len);
          ctx.lineTo(m, m);
          ctx.lineTo(m + len, m);
          ctx.stroke();
          // Top-right
          ctx.beginPath();
          ctx.moveTo(w - m - len, m);
          ctx.lineTo(w - m, m);
          ctx.lineTo(w - m, m + len);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, sceneIndex, storyIndex]);

  const formatLikes = (base: number, liked: boolean) => {
    const total = liked ? base + 1 : base;
    return String(total);
  };

  return (
    <div
      data-testid="reel-video-player"
      className="relative w-full h-full bg-[#070B14] overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Live 60fps HTML5 Video Canvas */}
      <canvas
        ref={canvasRef}
        width={340}
        height={600}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Subtle top & bottom readability vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/90" />

      {/* Top Overlay: Segmented Story Progress Bars + Header + Story Pills */}
      <div className="relative z-10 px-3 pt-2.5 space-y-2">
        {/* Story Progress Segments */}
        <div className="grid grid-cols-4 gap-1" aria-label="Story progress">
          {story.scenes.map((sc, idx) => {
            const widthPct =
              idx < sceneIndex ? 100 : idx === sceneIndex ? Math.round(sceneProgress * 100) : 0;
            return (
              <button
                key={sc.tag}
                type="button"
                aria-label={`Jump to ${sc.tag}`}
                onClick={() => {
                  setSceneIndex(idx);
                  sceneProgressRef.current = 0;
                  setSceneProgress(0);
                }}
                className="py-2 -my-2 cursor-pointer flex items-center"
              >
                <div className="w-full h-1 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] transition-all duration-75"
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Status Bar + Play Controls */}
        <div className="flex items-center justify-between gap-2 bg-black/55 backdrop-blur-md border border-white/10 rounded-full px-3 py-1.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
            <span className="font-mono text-[10px] font-semibold text-white truncate">
              {story.brand}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handlePrevStory}
              aria-label="Previous story"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause reel video' : 'Play reel video'}
              className="w-8 h-8 rounded-full bg-[#3B82F6] hover:bg-[#06B6D4] text-white flex items-center justify-center transition-colors"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={handleNextStory}
              aria-label="Next story"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Selectable Real-Life Story Pills */}
        {!compact && (
          <div className="flex flex-wrap items-center gap-1 pb-0.5">
            {REEL_STORIES.map((item, idx) => {
              const active = idx === storyIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectStory(idx)}
                  className={`px-2 py-1 rounded-full text-[9px] font-semibold whitespace-nowrap transition-all border ${
                    active
                      ? 'bg-[#3B82F6]/30 border-[#06B6D4] text-white'
                      : 'bg-black/45 border-white/10 text-gray-300 hover:text-white'
                  }`}
                >
                  {idx + 1}. {item.category}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Interactive Overlay: Kinetic Captions + Engagement Sidebar + Caption */}
      <div className="relative z-10 px-3 pb-4 space-y-2.5">
        {/* Synced Kinetic Caption Pill */}
        <div className="pr-11">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#3B82F6]/25 border border-[#3B82F6]/40 text-[9px] font-mono text-[#67E8F9] mb-1.5">
            <Film className="w-2.5 h-2.5" />
            {scene.tag} · {story.metricBadge}
          </div>
          <div className="rounded-xl bg-black/75 backdrop-blur-md border border-white/15 px-3 py-2 shadow-lg">
            <p className="text-[12px] font-semibold text-white leading-snug">
              {scene.captionTop}
            </p>
            <p className="text-[12px] font-extrabold bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] bg-clip-text text-transparent leading-snug">
              {scene.captionAccent}
            </p>
          </div>
        </div>

        {/* Footer Author + Story Description + Right Vertical Engagement Rail */}
        <div className="flex items-end justify-between gap-2">
          <div className="space-y-1 pr-2 min-w-0">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                AT
              </div>
              <span className="text-xs font-bold text-white">{story.handle}</span>
              <span className="px-1.5 py-0.5 rounded bg-white/15 text-[9px] text-cyan-300 font-medium">
                {story.brand}
              </span>
            </div>
            <p className="text-[11px] text-gray-200 leading-snug line-clamp-2">
              {story.description}
            </p>
            <div className="flex items-center gap-1.5 text-[10px] text-[#06B6D4] font-medium">
              <Volume2 className="w-3 h-3 shrink-0" />
              <span className="truncate">{story.audio}</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2.5 shrink-0">
            <button
              type="button"
              aria-label="Like reel"
              onClick={() =>
                setLikedStories((prev) => ({ ...prev, [story.id]: !prev[story.id] }))
              }
              className="flex flex-col items-center gap-0.5"
            >
              <span
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                  isLiked
                    ? 'bg-red-500/20 border-red-400 text-red-400 scale-105'
                    : 'bg-black/60 border-white/15 text-white hover:border-white/40'
                }`}
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-400' : ''}`} />
              </span>
              <span className="text-[9px] font-semibold text-white">
                {formatLikes(story.likes, isLiked)}
              </span>
            </button>

            <button
              type="button"
              aria-label="Reel comments"
              onClick={handleNextStory}
              className="flex flex-col items-center gap-0.5"
            >
              <span className="w-8 h-8 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:border-[#06B6D4]/50">
                <MessageCircle className="w-4 h-4" />
              </span>
              <span className="text-[9px] font-semibold text-white">{story.comments}</span>
            </button>

            <button
              type="button"
              aria-label="Save reel"
              onClick={() =>
                setSavedStories((prev) => ({ ...prev, [story.id]: !prev[story.id] }))
              }
              className="flex flex-col items-center gap-0.5"
            >
              <span
                className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                  isSaved
                    ? 'bg-[#3B82F6]/30 border-[#06B6D4] text-[#06B6D4]'
                    : 'bg-black/60 border-white/15 text-white hover:border-white/40'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#06B6D4]' : ''}`} />
              </span>
            </button>

            <button
              type="button"
              aria-label="Share reel"
              onClick={handleShare}
              className="flex flex-col items-center gap-0.5"
            >
              <span className="w-8 h-8 rounded-full bg-black/60 border border-white/15 text-white flex items-center justify-center hover:border-[#3B82F6]">
                {copiedShare ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
