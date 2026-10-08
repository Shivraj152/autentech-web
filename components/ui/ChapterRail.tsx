'use client';

import React, { useState, useEffect } from 'react';
import { SCENE_WINDOWS } from '@/data/cameraPath';
import { scrollToScene } from '@/lib/scroll';
import { DEPARTMENT_LABELS } from '@/data/formOptions';

const sceneTitles: Record<string, string> = {
  hero: 'Start / Signal',
  picker: 'Quick Picker',
  'ai-automation': DEPARTMENT_LABELS['ai-automation'],
  'software-engineering': DEPARTMENT_LABELS['software-engineering'],
  'cloud-operations': DEPARTMENT_LABELS['cloud-operations'],
  'data-analytics': DEPARTMENT_LABELS['data-analytics'],
  'strategy-growth': DEPARTMENT_LABELS['strategy-growth'],
  process: 'How We Work',
  work: 'Concept Projects',
  testimonials: 'Proof & Metrics',
  faq: 'FAQ',
  cta: 'Book a Consultation',
};

export default function ChapterRail() {
  const [activeScene, setActiveScene] = useState<string>('hero');
  const [hoveredScene, setHoveredScene] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? scrollY / maxScroll : 0);

      // Find active scene by element position
      for (const scene of SCENE_WINDOWS) {
        const el = document.getElementById(scene.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY + 300 >= top && scrollY + 300 < top + height) {
            setActiveScene(scene.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Mobile Top Progress Bar (§22.2: below 768px, aria-hidden) */}
      <div
        className="md:hidden fixed top-0 left-0 right-0 h-[2px] bg-hair z-30 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-signal transition-all duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Desktop Right-side Chapter Rail (§2, §16.1, §22.2) */}
      <nav
        id="chapter-rail"
        className="hidden md:flex fixed right-4 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-1 py-3 px-1.5 rounded-full glass-panel border-hair/60"
        aria-label="Chapter Rail: Jump to section"
      >
        {SCENE_WINDOWS.map((scene, index) => {
          const isActive = activeScene === scene.id;
          const isHovered = hoveredScene === scene.id;
          const title = sceneTitles[scene.id] || scene.id;
          const accessibleName = `Chapter ${index + 1} of ${SCENE_WINDOWS.length}: ${title}`;

          return (
            <div
              key={scene.id}
              className="relative flex items-center justify-center group"
              onMouseEnter={() => setHoveredScene(scene.id)}
              onMouseLeave={() => setHoveredScene(null)}
            >
              {/* Tooltip Label */}
              {(isHovered || isActive) && (
                <div
                  className="absolute right-10 px-2.5 py-1 rounded-md bg-bg-2/95 border border-hair text-xs font-mono whitespace-nowrap text-ink shadow-2 pointer-events-none transition-opacity duration-150"
                  role="tooltip"
                >
                  <span className="text-signal mr-1.5 font-bold">0{index + 1}</span>
                  {title}
                </div>
              )}

              {/* Dot Button with >= 44x44px hit target (§22.2) */}
              <button
                onClick={() => scrollToScene(scene.id)}
                className="w-11 h-11 flex items-center justify-center rounded-full focus-visible:outline-signal"
                aria-label={accessibleName}
                aria-current={isActive ? 'step' : undefined}
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-3 h-3 bg-signal shadow-[0_0_10px_#c6ff3d]'
                      : 'w-2 h-2 bg-hair group-hover:bg-ink-soft group-hover:scale-125'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </nav>
    </>
  );
}
