'use client';

import React from 'react';
import { copy } from '@/data/copy';
import { track } from '@/lib/analytics';
import { ChevronDown, HelpCircle } from 'lucide-react';
import PageFeedback from '../ui/PageFeedback';

export default function Faq() {
  const handleToggle = (questionId: string, e: React.SyntheticEvent<HTMLDetailsElement>) => {
    if (e.currentTarget.open) {
      track('faq_open', { question_id: questionId });
    }
  };

  return (
    <section
      id="faq"
      className="scene-container relative min-h-[60vh] py-20 px-6 max-w-4xl mx-auto z-10 flex flex-col justify-center border-t border-hair"
    >
      <div className="text-center max-w-xl mx-auto mb-12 flex flex-col items-center gap-3">
        <div className="p-2.5 rounded-full bg-signal/15 text-signal">
          <HelpCircle className="w-6 h-6" />
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          {copy.faq.heading}
        </h2>
        <p className="text-sm text-ink-soft">
          Clear, straightforward answers about how we build and work with you.
        </p>
      </div>

      {/* 6 Accordion Questions (§5.8, §23.4 native details/summary) */}
      <div className="flex flex-col gap-3.5">
        {copy.faq.items.map((item, idx) => (
          <details
            key={idx}
            onToggle={(e) => handleToggle(`faq-${idx + 1}`, e)}
            className="group rounded-2xl glass-panel border-hair overflow-hidden transition-all duration-200 open:border-signal/40 open:bg-glass/80"
          >
            <summary className="p-5 font-display font-semibold text-sm sm:text-base text-ink flex items-center justify-between cursor-pointer select-none list-none focus-visible:outline-signal">
              <span>{item.question}</span>
              <ChevronDown className="w-4 h-4 text-signal shrink-0 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="px-5 pb-5 text-xs sm:text-sm text-ink-soft leading-relaxed border-t border-hair/40 pt-3">
              {item.answer}
            </div>
          </details>
        ))}
      </div>

      {/* Micro-survey at bottom (§26.2) */}
      <PageFeedback />
    </section>
  );
}
