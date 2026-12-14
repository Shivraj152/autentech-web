'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { primaryServicePillars } from '@/data/departments';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { ArrowRight, Bot, Code2, TrendingUp, Film, CheckCircle2 } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  TrendingUp,
  Film,
};

const gradientMap: Record<string, string> = {
  'ai-automation': 'from-[#3B82F6]/15 via-transparent to-transparent',
  'software-engineering': 'from-[#06B6D4]/15 via-transparent to-transparent',
  'strategy-growth': 'from-indigo-500/15 via-transparent to-transparent',
  'creative-media': 'from-[#3B82F6]/15 via-[#06B6D4]/10 to-transparent',
};

export default function ServicesPillars({ is3D = false }: { is3D?: boolean }) {
  return (
    <section
      id="services"
      className="relative py-20 px-6 max-w-7xl mx-auto z-10 scroll-mt-20"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs font-mono font-semibold text-[#3B82F6] uppercase tracking-wider w-fit">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            Four Pillars. One Agency.
          </h2>
          <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
            Everything your team needs to automate repetitive workflows, ship reliable software, run targeted campaigns, and produce crisp brand media.
          </p>
        </div>

        <Link
          href="/#cta"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#06B6D4] hover:text-[#3B82F6] transition-colors shrink-0"
        >
          <span>Not sure which pillar fits? Contact us</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      {/* 3D Scroll Rooms (Alternating Left/Right opposite the 3D WebGL objects) OR 2x2 Grid in 2D/Mobile */}
      <div
        className={
          is3D
            ? 'flex flex-col gap-12'
            : 'grid grid-cols-1 md:grid-cols-2 gap-6'
        }
      >
        {primaryServicePillars.map((pillar, idx) => {
          const IconComponent = iconMap[pillar.icon] || Code2;
          const grad = gradientMap[pillar.slug] || '';
          const alignRight = is3D && idx % 2 === 0; // Opposite 3D NeuralNet/DataBars/MediaViewport

          return (
            <div
              key={pillar.slug}
              id={pillar.slug}
              className={
                is3D
                  ? 'min-h-[82vh] flex flex-col justify-center scroll-mt-24'
                  : 'scroll-mt-24'
              }
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: is3D ? 0 : idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                className={
                  is3D
                    ? `w-full max-w-xl ${alignRight ? 'lg:ml-auto' : 'lg:mr-auto'}`
                    : 'h-full'
                }
              >
                <SpotlightCard
                  spotlightColor={idx % 2 === 0 ? 'rgba(59, 130, 246, 0.16)' : 'rgba(6, 182, 212, 0.16)'}
                  className={`group h-full p-5 sm:p-8 rounded-3xl glass-panel border border-hair hover:border-signal/50 bg-gradient-to-br ${grad} bg-bg-2/85 backdrop-blur-2xl flex flex-col justify-between gap-5 sm:gap-6 transition-shadow duration-300 hover:shadow-[0_24px_60px_-15px_rgba(59,130,246,0.22)]`}
                >
                  {/* Subtle animated glow line at top */}
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-hair group-hover:via-signal/70 to-transparent transition-all duration-300" />

                  <div className="flex flex-col gap-5 relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="p-3.5 rounded-2xl bg-bg border border-hair group-hover:border-signal/50 text-signal shadow-1 transition-colors">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[11px] font-mono font-semibold text-cyan uppercase tracking-wider">
                            0{idx + 1} · Service Pillar
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-ink mt-0.5">
                            {pillar.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-ink-soft leading-relaxed">
                      {pillar.headline} {pillar.tagline}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {pillar.services.map((srv, sIdx) => (
                        <Link
                          key={sIdx}
                          href={`/services/${pillar.slug}?focus=${encodeURIComponent(srv.name)}#what-we-help`}
                          className="p-3 rounded-xl bg-bg/75 border border-hair hover:border-cyan/50 hover:bg-bg flex items-start gap-2.5 transition-all group/item"
                        >
                          <CheckCircle2 className="w-4 h-4 text-cyan shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform" />
                          <div>
                            <div className="text-xs font-semibold text-ink group-hover/item:text-cyan transition-colors">
                              {srv.name}
                            </div>
                            <div className="text-[11px] text-ink-faint leading-snug mt-0.5 line-clamp-2">
                              {srv.description}
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-hair flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
                    <Link
                      href={`/services/${pillar.slug}`}
                      className="text-xs font-semibold text-ink-soft hover:text-cyan inline-flex items-center gap-1.5 transition-colors min-h-[38px] sm:min-h-0"
                    >
                      <span>View {pillar.title} Details</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>

                    <Link
                      href={`/services/${pillar.slug}`}
                      className="px-4 py-2.5 rounded-xl bg-signal/15 hover:bg-signal border border-signal/40 text-xs font-semibold text-ink hover:text-white inline-flex items-center justify-center gap-1.5 transition-all min-h-[42px]"
                    >
                      <span>Explore {pillar.title.split(' ')[0]} Solutions</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </SpotlightCard>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
