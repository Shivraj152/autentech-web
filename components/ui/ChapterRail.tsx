'use client';

import React, { useState, useEffect, useRef } from 'react';
import { SCENE_WINDOWS } from '@/data/cameraPath';
import { scrollToScene } from '@/lib/scroll';

const sceneTitles: Record<string, string> = {
  hero: 'Start / Signal',
  'ai-automation': 'AI Solutions',
  'software-engineering': 'Software Development',
  'strategy-growth': 'Digital Marketing',
  'creative-media': 'Creative Media & Video',
  'why-autentech': 'Why AutenTech',
  process: 'Our Proven Process',
  work: 'Portfolio & Scope',
  'social-showcase': 'Social Showcase',
  'tech-stack': 'Tech Stack',
  faq: 'FAQ',
  cta: 'Contact (WhatsApp & Gmail)',
};

export default function ChapterRail() {
  const [activeScene, setActiveScene] = useState<string>('hero');
  const [hoveredScene, setHoveredScene] = useState<string | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveScene(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    for (const scene of SCENE_WINDOWS) {
      const el = document.getElementById(scene.id);
      if (el) observer.observe(el);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateProgress();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Mobile & Tablet Top Progress Bar */}
      <div
        className="xl:hidden fixed top-0 left-0 right-0 h-[2px] bg-hair z-30 pointer-events-none"
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Desktop Right-side Chapter Rail (xl+ so 768px-1024px tablets have clean margins) */}
      <nav
        id="chapter-rail"
        data-testid="chapter-rail"
        className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-0.5 py-2.5 px-1.5 rounded-full glass-panel border border-hair"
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
              {(isHovered || isActive) && (
                <div
                  className="absolute right-10 px-2.5 py-1 rounded-md bg-bg-2/95 backdrop-blur-md border border-hair text-xs font-mono whitespace-nowrap text-ink shadow-2 pointer-events-none transition-opacity duration-150"
                  role="tooltip"
                >
                  <span className="text-cyan mr-1.5 font-bold">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {title}
                </div>
              )}

              <button
                onClick={() => scrollToScene(scene.id)}
                className="w-9 h-9 flex items-center justify-center rounded-full focus-visible:outline-signal"
                aria-label={accessibleName}
                aria-current={isActive ? 'step' : undefined}
              >
                <span
                  className={`block rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-signal shadow-[0_0_12px_rgba(59,130,246,0.75)]'
                      : 'w-1.5 h-1.5 bg-ink-faint/45 group-hover:bg-cyan group-hover:scale-125'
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
