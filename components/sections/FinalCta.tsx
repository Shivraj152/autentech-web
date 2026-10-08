'use client';

import React from 'react';
import Link from 'next/link';
import { copy } from '@/data/copy';
import { whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import { MessageSquare, ArrowRight, Sparkles } from 'lucide-react';

export default function FinalCta() {
  const handlePrimaryClick = () => {
    track('cta_click', { location: 'final-cta', label: copy.finalCta.primary });
  };

  const handleSecondaryClick = () => {
    track('whatsapp_click', { location: 'final-cta' });
  };

  return (
    <section
      id="cta"
      className="scene-container relative min-h-[70vh] py-24 px-6 max-w-5xl mx-auto z-10 flex flex-col items-center justify-center text-center"
    >
      <div className="w-full p-8 sm:p-14 rounded-3xl glass-panel border-signal/30 shadow-[0_0_48px_rgba(198,255,61,0.08)] flex flex-col items-center gap-6 relative overflow-hidden">
        {/* Decorative lime background glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-signal/10 rounded-full blur-3xl pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-signal/15 border border-signal/30 text-xs font-mono font-semibold text-signal uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Start Your Project</span>
        </div>

        <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ink max-w-2xl leading-[1.05]">
          {copy.finalCta.heading}
        </h2>

        <p className="text-sm sm:text-base md:text-lg text-ink-soft max-w-xl leading-relaxed">
          {copy.finalCta.sub}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 w-full sm:w-auto">
          <Link
            href="/book"
            onClick={handlePrimaryClick}
            data-cta="primary"
            className="primary-cta-btn w-full sm:w-auto px-8 py-4 text-sm md:text-base font-semibold inline-flex items-center justify-center gap-2 min-h-[44px]"
          >
            <span>{copy.finalCta.primary}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSecondaryClick}
            className="w-full sm:w-auto px-6 py-4 rounded-xl border border-hair hover:border-signal/50 bg-glass text-sm md:text-base font-semibold text-ink inline-flex items-center justify-center gap-2 transition-all min-h-[44px] focus-visible:outline-signal"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" />
            <span>{copy.finalCta.secondary}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
