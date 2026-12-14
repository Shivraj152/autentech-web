'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { departmentList, departments } from '@/data/departments';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { DepartmentSlug } from '@/data/types';
import DeviceFrame from '../ui/DeviceFrame';
import { ArrowRight, Bot, Code2, Cloud, BarChart3, TrendingUp, Film, Play, MessageCircle, Mail } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  Cloud,
  BarChart3,
  TrendingUp,
  Film,
};

export default function DepartmentExplorer() {
  const [activeSlug, setActiveSlug] = useState<DepartmentSlug>('ai-automation');
  const activeDept = departments[activeSlug];

  return (
    <div className="w-full flex flex-col gap-8">
      {/* Tab bar for mobile / 2D navigation (§22.2) */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none"
        role="tablist"
        aria-label="Departments"
      >
        {departmentList.map((dept) => {
          const IconComponent = iconMap[dept.icon] || Code2;
          const isActive = activeSlug === dept.slug;

          return (
            <button
              key={dept.slug}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveSlug(dept.slug)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all min-h-[44px] focus-visible:outline-signal ${
                isActive
                  ? 'bg-signal text-bg shadow-[0_0_12px_rgba(198,255,61,0.3)]'
                  : 'bg-glass border border-hair text-ink-soft hover:text-ink'
              }`}
            >
              <IconComponent className="w-3.5 h-3.5" />
              <span>{dept.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Department Card & Concept Illustration */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Department Info Box (7 columns) */}
        <div className="lg:col-span-7 flex flex-col gap-6 p-6 sm:p-8 rounded-3xl glass-panel border-hair">
          <div>
            <div className="text-xs font-mono font-bold text-signal uppercase tracking-wider mb-2">
              Department Overview
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
              {activeDept.title}
            </h3>
            <p className="text-sm text-ink-soft leading-relaxed">
              {activeDept.headline}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {activeDept.services.map((s, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-bg-2 border border-hair/50 flex flex-col gap-1"
              >
                <span className="text-xs font-semibold text-ink">{s.name}</span>
                <span className="text-[11px] text-ink-soft leading-tight">{s.description}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-hair/50">
            <Link
              href={`/services/${activeDept.slug}`}
              className="text-xs font-semibold text-signal hover:underline inline-flex items-center gap-1"
            >
              Explore service details <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <div className="flex items-center gap-2.5">
              <a
                href={whatsappUrl(`Hi AutenTech, I'd like to discuss ${activeDept.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="primary"
                className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 min-h-[44px] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
                <span>WhatsApp</span>
              </a>
              <a
                href={gmailUrl(`Inquiry: ${activeDept.title}`, `Hi AutenTech,\n\nI'd like to discuss ${activeDept.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-cta-btn px-4 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5 min-h-[44px]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Gmail</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2D Line-art Illustration Frame (5 columns) */}
        <div className="lg:col-span-5 flex justify-center">
          <DeviceFrame device="phone">
            {activeSlug === 'creative-media' ? (
              <div className="w-full h-full p-4 flex flex-col justify-between bg-[#07090e] text-left relative overflow-hidden">
                {/* Simulated Reel Preview with Gradient and UI */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-[#0a0d18] to-signal/20 pointer-events-none" />
                <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-signal/90 border-b border-hair/40 pb-2">
                  <span className="flex items-center gap-1.5 font-bold">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                    4K PRORES · 60FPS
                  </span>
                  <span>00:15 / 00:60</span>
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-14 h-14 rounded-full bg-signal/20 border border-signal/40 flex items-center justify-center text-signal shadow-[0_0_20px_rgba(198,255,61,0.25)]">
                    <Play className="w-6 h-6 fill-signal ml-0.5" />
                  </div>
                  <span className="text-xs font-semibold text-ink">Viral Reel Engine</span>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 border border-hair text-[10px] text-ink-soft">
                    <Film className="w-3 h-3 text-signal" />
                    <span>9:16 Vertical Cut</span>
                  </div>
                </div>

                <div className="relative z-10 flex flex-col gap-1.5 pt-3 border-t border-hair/40">
                  <div className="flex items-center justify-between text-[11px] text-ink">
                    <span className="font-semibold text-signal">@autentech.media</span>
                    <span className="text-[10px] text-ink-faint">Concept Sample</span>
                  </div>
                  <p className="text-[10px] text-ink-soft line-clamp-2">
                    Transforming ideas into high-converting visual media across Instagram, YouTube & TikTok.
                  </p>
                </div>
              </div>
            ) : (
              <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center gap-4 bg-bg-2">
                <div className="p-4 rounded-2xl bg-signal/15 border border-signal/30 text-signal animate-pulse">
                  {activeSlug === 'ai-automation' && <Bot className="w-12 h-12" />}
                  {activeSlug === 'software-engineering' && <Code2 className="w-12 h-12" />}
                  {activeSlug === 'cloud-operations' && <Cloud className="w-12 h-12" />}
                  {activeSlug === 'data-analytics' && <BarChart3 className="w-12 h-12" />}
                  {activeSlug === 'strategy-growth' && <TrendingUp className="w-12 h-12" />}
                </div>
                <h4 className="font-display font-semibold text-base text-ink">{activeDept.title}</h4>
                <p className="text-xs text-ink-soft leading-relaxed max-w-[200px]">
                  {activeDept.tagline}
                </p>
              </div>
            )}
          </DeviceFrame>
        </div>
      </div>
    </div>
  );
}
