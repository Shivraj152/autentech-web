'use client';

import React from 'react';
import Link from 'next/link';
import { primaryServicePillars } from '@/data/departments';
import { Bot, Code2, TrendingUp, Film, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  TrendingUp,
  Film,
};

export default function MegaMenu({ onClose }: { onClose?: () => void }) {
  return (
    <div className="w-[640px] max-w-[calc(100vw-2rem)] p-6 bg-bg-2/95 backdrop-blur-2xl border border-hair rounded-2xl shadow-3 animate-in fade-in zoom-in-95 duration-200">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-hair gap-4">
        <div>
          <h3 className="font-display font-semibold text-base sm:text-lg text-ink">
            Full-Service Capabilities
          </h3>
          <p className="text-xs text-ink-soft">
            Four specialized pillars powering technology, marketing &amp; creative media
          </p>
        </div>
        <Link
          href="/#services"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan hover:underline shrink-0"
        >
          View all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {primaryServicePillars.map((dept, idx) => {
          const IconComponent = iconMap[dept.icon] || Code2;

          return (
            <Link
              key={dept.slug}
              href={`/services/${dept.slug}`}
              onClick={onClose}
              className="group p-3.5 rounded-xl border border-hair bg-bg/60 hover:bg-bg hover:border-signal/50 transition-all duration-200"
            >
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-bg-2 border border-hair group-hover:border-signal/40 text-signal shrink-0 transition-colors">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-ink group-hover:text-cyan transition-colors truncate">
                      {dept.title}
                    </h4>
                    <span className="text-[10px] font-mono text-ink-faint">0{idx + 1}</span>
                  </div>
                  <p className="text-xs text-ink-soft line-clamp-2 mt-0.5 leading-relaxed">
                    {dept.tagline}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
