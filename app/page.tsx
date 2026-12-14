'use client';

import React, { Component, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useCapability } from '@/lib/useCapability';
import { getLenis } from '@/lib/scroll';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Fallback2D from '@/components/fallback/Fallback2D';
import Loader from '@/components/ui/Loader';
import ChapterRail from '@/components/ui/ChapterRail';
import Hero from '@/components/sections/Hero';
import ServicesPillars from '@/components/sections/ServicesPillars';
import WhyLumavane from '@/components/sections/WhyLumavane';
import Process from '@/components/sections/Process';
import Work from '@/components/sections/Work';
import SocialShowcase from '@/components/sections/SocialShowcase';
import TechStackRow from '@/components/sections/TechStackRow';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';

type SceneComponentProps = { onFallback?: (reason: string) => void };

function SceneLoadFallback({ onFallback }: SceneComponentProps) {
  useEffect(() => {
    onFallback?.('chunk_load_error');
  }, [onFallback]);
  return null;
}

async function loadSceneWithRetry(retries = 2): Promise<{ default: React.ComponentType<SceneComponentProps> }> {
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await import('@/components/canvas/Scene');
    } catch (err) {
      if (attempt === retries) {
        console.warn('[Scene] Chunk load failed after retries, switching to 2D fallback:', err);
        return { default: SceneLoadFallback };
      }
      await new Promise((resolve) => setTimeout(resolve, 450 * (attempt + 1)));
    }
  }
  return { default: SceneLoadFallback };
}

const Scene = dynamic(() => loadSceneWithRetry(), {
  ssr: false,
});

class SceneErrorBoundary extends Component<
  { onFallback: (reason: string) => void; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onFallback('scene_error_boundary');
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export default function Home() {
  const { mode, forceFallback2D } = useCapability();
  const is3D = mode === '3d';

  useEffect(() => {
    const timer = setTimeout(() => {
      const lenis = getLenis();
      if (lenis) lenis.resize();
      if (typeof window !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [mode]);

  return (
    <div className="relative w-full overflow-x-clip">
      {/* 4D Scroll-Driven 3D Canvas OR 2D Mesh Fallback */}
      {is3D ? (
        <>
          <Loader onTimeout={() => forceFallback2D('load_timeout')} />
          <SceneErrorBoundary onFallback={forceFallback2D}>
            <Scene onFallback={forceFallback2D} />
          </SceneErrorBoundary>
        </>
      ) : (
        <Fallback2D />
      )}

      {/* Subtle Ambient Grid */}
      <div className="fixed inset-0 pointer-events-none z-[1] ambient-grid-bg opacity-55" aria-hidden="true" />

      {/* Right-Side 4D Chapter Rail */}
      <ChapterRail />

      {/* Main Content Overlays (Transparent bands in 3D mode so the WebGL canvas & SignalThread shine behind) */}
      <div className="relative z-10 w-full flex flex-col">
        {/* 1. Hero */}
        <Hero />

        {/* 2. 4 Major Service Pillars (Alternating 3D Stage Rooms in 3D mode, 2x2 Grid in 2D mode) */}
        <div className={`w-full border-y border-hair ${is3D ? 'bg-transparent' : 'bg-bg-2/45'}`}>
          <ServicesPillars is3D={is3D} />
        </div>

        {/* 3. Why Choose AutenTech + Animated Stats */}
        <WhyLumavane />

        {/* 4. Our Proven Process (7-Step Animated Timeline) */}
        <div className={`w-full border-y border-hair ${is3D ? 'bg-transparent' : 'bg-bg-2/45'}`}>
          <Process />
        </div>

        {/* 5. Filterable Portfolio + Live Interactive Previews */}
        <Work />

        {/* 6. Social Media Showcase (Content That Captures Attention + Real-Life Reel Stories) */}
        <div className={`w-full border-y border-hair ${is3D ? 'bg-transparent' : 'bg-bg-2/45'}`}>
          <SocialShowcase />
        </div>

        {/* 7. Tech Stack Section */}
        <TechStackRow />

        {/* 8. Frequently Asked Questions */}
        <div className={`w-full border-t border-hair ${is3D ? 'bg-transparent' : 'bg-bg-2/45'}`}>
          <Faq />
        </div>

        {/* 9. Final Call to Action */}
        <div className={`w-full border-t border-hair ${is3D ? 'bg-transparent' : 'bg-bg-2/45'}`}>
          <FinalCta />
        </div>
      </div>
    </div>
  );
}
