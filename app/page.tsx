'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { useCapability } from '@/lib/useCapability';
import Fallback2D from '@/components/fallback/Fallback2D';
import Loader from '@/components/ui/Loader';
import ChapterRail from '@/components/ui/ChapterRail';
import Hero from '@/components/sections/Hero';
import QuickPicker from '@/components/sections/QuickPicker';
import Departments from '@/components/sections/Departments';
import DepartmentExplorer from '@/components/sections/DepartmentExplorer';
import Process from '@/components/sections/Process';
import Work from '@/components/sections/Work';
import ProofWall from '@/components/sections/ProofWall';
import Faq from '@/components/sections/Faq';
import FinalCta from '@/components/sections/FinalCta';

const Scene = dynamic(() => import('@/components/canvas/Scene'), {
  ssr: false,
});

export default function Home() {
  const { mode, forceFallback2D } = useCapability();

  return (
    <div className="relative w-full overflow-x-clip">
      {/* 3D Canvas or 2D Fallback based on capability hook (§8.1) */}
      {mode === '3d' ? (
        <>
          <Loader onTimeout={() => forceFallback2D('load_timeout')} />
          <Scene onFallback={forceFallback2D} />
        </>
      ) : (
        <Fallback2D />
      )}

      {/* Chapter Rail Navigation */}
      <ChapterRail />

      {/* Main HTML Overlays and Content Sections */}
      <div className="relative z-10 w-full flex flex-col">
        <Hero />
        <QuickPicker />

        {/* In 3D mode: 5 full scenes; in 2D mode: DepartmentExplorer */}
        {mode === '3d' ? (
          <Departments />
        ) : (
          <section id="services" className="scene-container py-20 px-6 max-w-6xl mx-auto z-10">
            <DepartmentExplorer />
          </section>
        )}

        <Process />
        <Work />
        <ProofWall />
        <Faq />
        <FinalCta />
      </div>
    </div>
  );
}
