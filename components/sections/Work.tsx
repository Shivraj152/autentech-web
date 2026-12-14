'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { getVisibleProjects } from '@/data/projects';
import { whatsappUrl } from '@/data/site';
import { PortfolioCategory } from '@/data/types';
import ScopeCheck from './ScopeCheck';
import DeviceFrame from '../ui/DeviceFrame';
import DemoScreen from '../ui/DemoScreen';
import { ArrowUpRight, Layers, Eye, Terminal } from 'lucide-react';

const FILTER_CATEGORIES: PortfolioCategory[] = [
  'All Projects',
  'AI Projects',
  'Software Development',
  'Digital Marketing',
  'Video Production',
  'Social Media Design',
];

export default function Work() {
  const allProjects = getVisibleProjects();
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All Projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string>(allProjects[0]?.id || '');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Projects') return allProjects;
    return allProjects.filter((p) => p.category === selectedCategory);
  }, [allProjects, selectedCategory]);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedProjectId) || filteredProjects[0] || allProjects[0];

  return (
    <section
      id="work"
      className="relative py-16 sm:py-24 px-4 sm:px-6 w-full max-w-7xl mx-auto z-10 flex flex-col gap-12 sm:gap-16 scroll-mt-20 min-w-0 overflow-x-clip"
    >
      {/* Header + Filter Bar */}
      <div className="flex flex-col gap-6 sm:gap-8 min-w-0 w-full">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 min-w-0">
          <div className="max-w-2xl flex flex-col gap-3 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs font-mono font-semibold text-[#3B82F6] uppercase tracking-wider w-fit">
              <Layers className="w-3.5 h-3.5" />
              <span>Selected Portfolio</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              Work Engineered to Perform
            </h2>
            <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
              Explore live interactive builds across AI automation, software platforms, performance marketing, and creative video production.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap lg:flex-nowrap items-center gap-2 pb-2 w-full max-w-full min-w-0"
          role="tablist"
          aria-label="Portfolio Categories"
        >
          {FILTER_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  const firstMatch =
                    category === 'All Projects'
                      ? allProjects[0]
                      : allProjects.find((p) => p.category === category);
                  if (firstMatch) setSelectedProjectId(firstMatch.id);
                }}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all min-h-[42px] ${
                  isActive
                    ? 'bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white shadow-[0_0_20px_rgba(59,130,246,0.35)]'
                    : 'bg-bg-2/80 border border-hair text-ink-soft hover:text-ink hover:border-signal/40'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filterable Portfolio Cards Grid with Premium Hover Effects */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => {
            const isSelected = activeProject?.id === project.id;

            return (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                onClick={() => {
                  setSelectedProjectId(project.id);
                  const previewEl = document.getElementById('live-demo-preview');
                  if (previewEl && window.innerWidth < 1024) {
                    previewEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                }}
                className={`group cursor-pointer p-6 rounded-3xl glass-panel border transition-all duration-300 flex flex-col justify-between gap-5 relative overflow-hidden ${
                  isSelected
                    ? 'border-signal bg-bg-2/95 shadow-[0_20px_50px_-15px_rgba(59,130,246,0.28)] -translate-y-1'
                    : 'border-hair bg-bg-2/70 hover:border-cyan/50 hover:-translate-y-1.5'
                }`}
              >
                {/* Hover ambient glow */}
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-signal/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="flex flex-col gap-3.5 relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[11px] font-mono font-semibold text-cyan bg-cyan/10 border border-cyan/25 px-2.5 py-0.5 rounded-full">
                        {project.category || project.department}
                      </span>
                      {project.kind === 'client' && (
                        <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/15 border border-emerald-500/35 px-2 py-0.5 rounded-full">
                          {project.badgeLabel || 'Client Work'}
                        </span>
                      )}
                    </div>
                    {project.sampleMetrics?.[0] && (
                      <span className="text-[11px] font-mono font-bold text-signal shrink-0">
                        {project.sampleMetrics[0].value}
                      </span>
                    )}
                  </div>

                  {project.logoSrc && (
                    <div className="w-fit px-3.5 py-2 rounded-xl bg-white border border-hair shadow-sm">
                      <Image
                        src={project.logoSrc}
                        alt={`${project.clientName || project.title} logo`}
                        width={160}
                        height={64}
                        className="h-10 w-auto object-contain"
                      />
                    </div>
                  )}

                  <h3 className="font-display font-bold text-lg sm:text-xl text-ink group-hover:text-signal transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-col gap-4 relative z-10">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-bg border border-hair text-[10px] font-mono text-ink-soft"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-hair flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-cyan">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{isSelected ? 'Previewing Live Below' : 'Click to Preview Demo'}</span>
                    </span>
                    <a
                      href={whatsappUrl(`Hi AutenTech, I'd like to build something similar to "${project.title}".`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-ink-soft hover:text-ink font-semibold"
                    >
                      <span>Build Similar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Active Project Live Interactive Device Preview */}
      {activeProject && activeProject.demo && (
        <div
          id="live-demo-preview"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-4 sm:p-8 lg:p-10 rounded-3xl glass-panel border border-hair bg-bg-2/85 shadow-3 min-w-0 w-full"
          role="region"
          aria-label={`Interactive Demo: ${activeProject.title}`}
        >
          <div className="lg:col-span-5 flex flex-col gap-4 min-w-0">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-signal/15 border border-signal/30 text-[11px] font-mono font-semibold text-signal w-fit">
              <Terminal className="w-3.5 h-3.5" />
              <span>
                {activeProject.kind === 'client' ? 'Active Client Showcase' : 'Interactive Simulation'} · {activeProject.category}
              </span>
            </div>

            {activeProject.logoSrc && (
              <div className="w-fit px-4 py-2.5 rounded-2xl bg-white border border-hair shadow-sm">
                <Image
                  src={activeProject.logoSrc}
                  alt={`${activeProject.clientName || activeProject.title} logo`}
                  width={180}
                  height={72}
                  className="h-11 w-auto object-contain"
                />
              </div>
            )}

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink">
              {activeProject.title}
            </h3>

            <p className="text-sm text-ink-soft leading-relaxed">
              {activeProject.summary}
            </p>

            {activeProject.sampleMetrics && (
              <div className="p-4 rounded-2xl bg-bg border border-hair flex items-center justify-between">
                <span className="text-xs font-mono text-ink-faint">
                  {activeProject.sampleMetrics[0].label}
                </span>
                <span className="font-display font-bold text-base text-cyan">
                  {activeProject.sampleMetrics[0].value}
                </span>
              </div>
            )}

            <a
              href={whatsappUrl(`Hi AutenTech, I'd like to launch a system like "${activeProject.title}".`)}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-cta-btn px-6 py-3 text-xs sm:text-sm font-semibold w-fit mt-2 inline-flex items-center gap-2"
            >
              <span>Launch on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 flex justify-center min-w-0 w-full">
            <DeviceFrame device={activeProject.demo.device}>
              <DemoScreen demo={activeProject.demo} projectId={activeProject.id} />
            </DeviceFrame>
          </div>
        </div>
      )}

      {/* Project Scope Estimator */}
      <ScopeCheck />
    </section>
  );
}
