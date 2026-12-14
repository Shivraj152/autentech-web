'use client';

import React from 'react';
import { copy } from '@/data/copy';
import { scrollToScene } from '@/lib/scroll';
import { track } from '@/lib/analytics';
import { ArrowRight } from 'lucide-react';

export default function QuickPicker() {
  const handleTileClick = (sceneId: string) => {
    track('picker_select', { scene: sceneId });
    scrollToScene(sceneId);
  };

  return (
    <section
      id="picker"
      className="scene-container relative py-20 px-6 max-w-6xl mx-auto z-10 flex flex-col justify-center min-h-[60vh] border-t border-hair"
    >
      <div className="text-center max-w-2xl mx-auto mb-10 flex flex-col gap-3">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          {copy.picker.heading}
        </h2>
        <p className="text-sm sm:text-base text-ink-soft">
          {copy.picker.sub}
        </p>
      </div>

      {/* 5 Plain-English Tiles (§5.2, §13, §22.2: full width on mobile, 2 col tablet, 5 across desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {copy.picker.tiles.map((tile, idx) => (
          <button
            key={idx}
            onClick={() => handleTileClick(tile.scene)}
            className="group text-left p-5 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between gap-6 min-h-[140px] focus-visible:outline-signal"
          >
            <span className="font-mono text-xs font-bold text-signal">0{idx + 1}</span>
            <div className="flex items-end justify-between gap-2">
              <span className="font-display font-semibold text-sm text-ink group-hover:text-signal transition-colors leading-snug">
                {tile.text}
              </span>
              <ArrowRight className="w-4 h-4 text-signal shrink-0 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
