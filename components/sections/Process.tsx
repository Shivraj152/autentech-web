'use client';

import React from 'react';
import { copy } from '@/data/copy';
import { CheckCircle2 } from 'lucide-react';

export default function Process() {
  return (
    <section
      id="process"
      className="scene-container relative min-h-[200vh] py-20 px-6 max-w-6xl mx-auto z-10 flex flex-col justify-center"
    >
      <div className="max-w-2xl mb-12 flex flex-col gap-2">
        <span className="text-xs font-mono font-bold text-signal uppercase tracking-widest">
          Process Strip
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          {copy.process.heading}
        </h2>
        <p className="text-sm sm:text-base text-ink-soft">
          {copy.process.sub}
        </p>
      </div>

      {/* 5 Process Cards (§5.4, §13, §22.2) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
        {copy.process.steps.map((step, idx) => (
          <div
            key={step.number}
            className="group p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between gap-6 relative overflow-hidden"
          >
            {/* Top Step Number & Indicator */}
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-signal">
                {step.number}
              </span>
              <CheckCircle2 className="w-5 h-5 text-signal/40 group-hover:text-signal transition-colors" />
            </div>

            {/* Step Body */}
            <div>
              <h3 className="font-display font-semibold text-base text-ink mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-ink-soft leading-relaxed">
                {step.desc}
              </p>
            </div>

            {/* Subtle bottom progress indicator */}
            <div className="w-full h-[2px] bg-hair rounded-full overflow-hidden">
              <div
                className="h-full bg-signal"
                style={{ width: `${((idx + 1) / 5) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
