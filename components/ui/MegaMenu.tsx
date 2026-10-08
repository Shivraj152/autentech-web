'use client';

import React from 'react';
import Link from 'next/link';
import { departmentList } from '@/data/departments';
import { Bot, Code2, Cloud, BarChart3, TrendingUp, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bot,
  Code2,
  Cloud,
  BarChart3,
  TrendingUp,
};

export default function MegaMenu({ onClose }: { onClose?: () => void }) {
  return (
    <div className="w-full max-w-4xl p-6 bg-bg-2/95 backdrop-blur-2xl border border-hair rounded-2xl shadow-3 animate-in fade-in zoom-in-95 duration-200">
      <div className="flex items-center justify-between pb-4 mb-4 border-b border-hair">
        <div>
          <h3 className="font-display font-semibold text-lg text-ink">Our Services</h3>
          <p className="text-xs text-ink-soft">Five dedicated departments built for scalable growth</p>
        </div>
        <Link
          href="/services/ai-automation"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-signal hover:underline"
        >
          View all departments <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {departmentList.map((dept) => {
          const IconComponent = iconMap[dept.icon] || Code2;
          return (
            <Link
              key={dept.slug}
              href={`/services/${dept.slug}`}
              onClick={onClose}
              className="group p-3.5 rounded-xl border border-hair/50 bg-glass/40 hover:bg-glass hover:border-signal/40 transition-all duration-200"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-bg border border-hair group-hover:border-signal/40 group-hover:text-signal transition-colors">
                  <IconComponent className="w-5 h-5 text-ink-soft group-hover:text-signal" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-ink group-hover:text-signal transition-colors">
                    {dept.title}
                  </h4>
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
