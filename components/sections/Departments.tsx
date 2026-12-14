'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { departmentList } from '@/data/departments';
import { copy } from '@/data/copy';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { ArrowRight, Bot, Code2, Cloud, BarChart3, TrendingUp, Film, ChevronDown, MessageCircle, Mail } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  Cloud,
  BarChart3,
  TrendingUp,
  Film,
};

export default function Departments() {
  const [expandedDept, setExpandedDept] = useState<string | null>(null);

  const toggleExpand = (slug: string) => {
    setExpandedDept((prev) => (prev === slug ? null : slug));
  };

  return (
    <div id="services" className="w-full">
      {departmentList.map((dept, idx) => {
        const IconComponent = iconMap[dept.icon] || Code2;
        const isRight = idx % 2 === 1;
        const isExpanded = expandedDept === dept.slug;

        return (
          <section
            key={dept.slug}
            id={dept.slug}
            className="scene-container relative min-h-[150vh] flex flex-col justify-center px-6 max-w-6xl mx-auto z-10 py-20 border-t border-hair"
          >
            <div
              className={`w-full max-w-xl p-6 sm:p-8 rounded-3xl glass-panel border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_20px_rgba(198,255,61,0.04)] flex flex-col gap-5 relative overflow-hidden transition-all duration-300 hover:scale-[1.01] bg-bg-2/85 ${
                isRight ? 'ml-auto' : 'mr-auto'
              }`}
            >
              {/* Specular Rim Highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/30 to-transparent pointer-events-none" />

              {/* Department Header: Icon + Title + One-line Summary (§5.3) */}
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-[#070910] border border-white/15 text-signal shrink-0 shadow-[0_0_15px_rgba(198,255,61,0.15)]">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <span className="text-xs font-mono font-bold text-signal uppercase tracking-wider">
                    Department 0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight mt-0.5">
                    {dept.title}
                  </h3>
                  {/* Punchy One-Line Summary */}
                  <p className="text-sm text-ink-soft mt-1.5 leading-relaxed font-sans">
                    {dept.headline}
                  </p>
                </div>
              </div>

              {/* "See details" Expand Toggle Button */}
              <div className="pt-1">
                <button
                  onClick={() => toggleExpand(dept.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-signal hover:underline transition-colors focus-visible:outline-signal"
                  aria-expanded={isExpanded}
                >
                  <span>{isExpanded ? 'Hide details' : 'See details'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {/* Expanded Detailed Content (Reveals services and full breakdown) */}
              {isExpanded && (
                <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200 border-t border-hair/50 pt-4">
                  <div className="text-xs font-mono text-ink-faint uppercase tracking-wider">
                    Core Capabilities
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {dept.services.map((s, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-2xl bg-[#090b14]/90 border border-white/8 hover:border-signal/40 flex flex-col gap-1 transition-colors duration-200"
                      >
                        <span className="text-xs font-semibold text-ink flex items-center justify-between">
                          {s.name}
                          <span className="w-1.5 h-1.5 rounded-full bg-signal/60" />
                        </span>
                        <span className="text-[11px] text-ink-soft leading-relaxed">
                          {s.description}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href={`/services/${dept.slug}`}
                    className="text-xs font-semibold text-ink-soft hover:text-signal transition-colors inline-flex items-center gap-1 pt-1"
                  >
                    <span>Full service architecture & specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}

              {/* Action Buttons: Unified Primary CTA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-hair/50">
                <Link
                  href={`/services/${dept.slug}`}
                  className="text-xs font-semibold text-ink-soft hover:text-ink transition-colors inline-flex items-center gap-1 py-1.5"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <div className="flex items-center gap-2">
                  <a
                    href={whatsappUrl(`Hi AutenTech, I'd like to discuss ${dept.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cta="primary"
                    className="px-4 py-2.5 rounded-xl bg-[#25D366] text-slate-950 text-xs font-bold inline-flex items-center justify-center gap-1.5 min-h-[48px]"
                  >
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                    <span>{copy.cta.primary}</span>
                  </a>
                  <a
                    href={gmailUrl(`${dept.title} Inquiry - AutenTech`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="primary-cta-btn px-4 py-2.5 text-xs font-bold inline-flex items-center justify-center gap-1.5 min-h-[48px]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Gmail</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
