'use client';

import React from 'react';
import Link from 'next/link';
import { departmentList } from '@/data/departments';
import { ArrowRight, Bot, Code2, Cloud, BarChart3, TrendingUp } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  Cloud,
  BarChart3,
  TrendingUp,
};

export default function Departments() {
  return (
    <div id="services" className="w-full">
      {departmentList.map((dept, idx) => {
        const IconComponent = iconMap[dept.icon] || Code2;
        // Alternating overlay layout (left vs right per §12 & §22.1)
        const isRight = idx % 2 === 1;

        return (
          <section
            key={dept.slug}
            id={dept.slug}
            className="scene-container relative min-h-[150vh] flex flex-col justify-center px-6 max-w-6xl mx-auto z-10 py-20"
          >
            <div
              className={`w-full max-w-xl p-6 sm:p-8 rounded-3xl glass-panel border-hair shadow-2 flex flex-col gap-6 ${
                isRight ? 'ml-auto' : 'mr-auto'
              }`}
            >
              {/* Header with Department Icon */}
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-bg border border-hair text-signal shrink-0 shadow-1">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-signal uppercase tracking-wider">
                    Department 0{idx + 1}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink leading-tight mt-0.5">
                    {dept.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-soft mt-1 leading-relaxed">
                    {dept.headline}
                  </p>
                </div>
              </div>

              {/* Service List (Plain language, one line each §5.3) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {dept.services.map((s, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3 rounded-xl bg-bg-2/80 border border-hair/50 flex flex-col gap-0.5"
                  >
                    <span className="text-xs font-semibold text-ink">{s.name}</span>
                    <span className="text-[11px] text-ink-soft line-clamp-2 leading-relaxed">
                      {s.description}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-hair/50">
                <Link
                  href={`/services/${dept.slug}`}
                  className="text-xs font-semibold text-ink-soft hover:text-signal transition-colors inline-flex items-center gap-1.5 py-2"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href={`/book?department=${dept.slug}`}
                  data-cta="primary"
                  className="primary-cta-btn px-5 py-2.5 text-xs font-semibold inline-flex items-center justify-center gap-1.5 min-h-[44px]"
                >
                  <span>Talk about this</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
