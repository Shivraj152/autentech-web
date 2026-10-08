'use client';

import React, { useState } from 'react';
import { getVisibleProjects } from '@/data/projects';
import { copy } from '@/data/copy';
import ScopeCheck from './ScopeCheck';
import DeviceFrame from '../ui/DeviceFrame';
import DemoScreen from '../ui/DemoScreen';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Work() {
  const projects = getVisibleProjects();
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => {
    setActiveIndex((current) => (current === 0 ? projects.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex((current) => (current === projects.length - 1 ? 0 : current + 1));
  };

  const currentProject = projects[activeIndex];

  return (
    <section
      id="work"
      className="scene-container relative min-h-[130vh] py-20 px-6 max-w-6xl mx-auto z-10 flex flex-col justify-center"
    >
      {/* 1. Quick Scope Check widget (§12.1) */}
      <ScopeCheck />

      {/* 2. Concept Projects Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 border-b border-hair/50 pb-6">
        <div className="max-w-xl flex flex-col gap-2">
          <span className="text-xs font-mono font-bold text-signal uppercase tracking-widest">
            Concept Showcase
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
            {copy.work.heading}
          </h2>
          <p className="text-sm text-ink-soft">
            {copy.work.sub}
          </p>
        </div>

        {/* Carousel controls with accessible keyboard & ARIA (§16.2) */}
        <div className="flex items-center gap-2" aria-label="Carousel navigation">
          <button
            onClick={prev}
            className="p-3 rounded-full border border-hair bg-glass hover:border-signal/50 text-ink-soft hover:text-signal transition-colors focus-visible:outline-signal min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Previous concept project"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-mono text-ink-faint px-2">
            0{activeIndex + 1} / 0{projects.length}
          </span>
          <button
            onClick={next}
            className="p-3 rounded-full border border-hair bg-glass hover:border-signal/50 text-ink-soft hover:text-signal transition-colors focus-visible:outline-signal min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Next concept project"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Interactive Concept Project Carousel Card (§5.6) */}
      {currentProject && (
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 rounded-3xl glass-panel border-hair shadow-3 animate-in fade-in zoom-in-95 duration-300"
          role="region"
          aria-roledescription="carousel"
          aria-label={`Project ${activeIndex + 1} of ${projects.length}: ${currentProject.title}`}
        >
          {/* Left Description Column (5 columns) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/15 border border-signal/30 text-[11px] font-mono font-medium text-signal w-fit">
              {copy.work.badge}
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {currentProject.title}
            </h3>

            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              {currentProject.summary}
            </p>

            {currentProject.sampleMetrics && (
              <div className="flex flex-col gap-1 p-3.5 rounded-2xl bg-bg-2 border border-hair/60">
                <span className="text-xs font-semibold text-signal">
                  {currentProject.sampleMetrics[0].label}:
                </span>
                <span className="text-sm font-display font-bold text-ink">
                  {currentProject.sampleMetrics[0].value}
                </span>
              </div>
            )}

            <div className="flex flex-wrap gap-1.5 pt-2">
              {currentProject.stack.map((tech, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-lg bg-glass border border-hair text-[11px] font-mono text-ink-soft"
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-[11px] text-ink-faint italic border-t border-hair/40 pt-3">
              {copy.work.footnote}
            </p>
          </div>

          {/* Right Interactive Device Demo (7 columns) */}
          <div className="lg:col-span-7 flex justify-center">
            {currentProject.demo && (
              <DeviceFrame device={currentProject.demo.device}>
                <DemoScreen
                  demo={currentProject.demo}
                  projectId={currentProject.id}
                />
              </DeviceFrame>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
