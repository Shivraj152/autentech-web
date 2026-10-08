'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { departmentList, departments } from '@/data/departments';
import { DepartmentSlug } from '@/data/types';
import DeviceFrame from '../ui/DeviceFrame';
import { ArrowRight, Bot, Code2, Cloud, BarChart3, TrendingUp } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  Cloud,
  BarChart3,
  TrendingUp,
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

            <Link
              href={`/book?department=${activeDept.slug}`}
              data-cta="primary"
              className="primary-cta-btn px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5 min-h-[44px]"
            >
              <span>Talk about this</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* 2D Line-art Illustration Frame (5 columns) */}
        <div className="lg:col-span-5 flex justify-center">
          <DeviceFrame device="phone">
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
          </DeviceFrame>
        </div>
      </div>
    </div>
  );
}
