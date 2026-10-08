'use client';

import React from 'react';
import Link from 'next/link';
import { copy } from '@/data/copy';
import { whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import { MessageSquare, ArrowDown, Sparkles } from 'lucide-react';
import { scrollToScene } from '@/lib/scroll';

export default function Hero() {
  const handlePrimaryClick = () => {
    track('cta_click', { location: 'hero', label: copy.hero.ctaPrimary });
  };

  const handleSecondaryClick = () => {
    track('whatsapp_click', { location: 'hero' });
  };

  return (
    <section
      id="hero"
      className="scene-container relative min-h-screen flex flex-col justify-between pt-32 pb-16 px-6 max-w-6xl mx-auto z-10"
    >
      <div className="flex flex-col items-start gap-6 max-w-3xl pt-8 md:pt-16">
        {/* Top Label Tag */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-glass border border-hair text-xs font-mono font-semibold uppercase tracking-widest text-signal shadow-1">
          <Sparkles className="w-3.5 h-3.5 text-signal" />
          <span>{copy.hero.label}</span>
        </div>

        {/* Display H1 */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-ink leading-[1.02]">
          We build software that <span className="text-gradient-signal">thinks, scales</span> and sells.
        </h1>

        {/* Plain-English Subtext */}
        <p className="text-base sm:text-lg md:text-xl text-ink-soft leading-relaxed max-w-2xl">
          {copy.hero.subtext}
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-2">
          <Link
            href="/book"
            onClick={handlePrimaryClick}
            data-cta="primary"
            className="primary-cta-btn px-6 py-3.5 text-sm md:text-base font-semibold inline-flex items-center justify-center min-h-[44px]"
          >
            {copy.hero.ctaPrimary}
          </Link>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleSecondaryClick}
            className="px-6 py-3.5 rounded-xl border border-hair hover:border-signal/50 bg-glass text-sm md:text-base font-semibold text-ink inline-flex items-center justify-center gap-2 transition-all min-h-[44px] focus-visible:outline-signal"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" />
            <span>{copy.hero.ctaSecondary}</span>
          </a>
        </div>
      </div>

      {/* Honest Stat Row & Scroll Cue */}
      <div className="pt-16 flex flex-col md:flex-row items-start md:items-end justify-between gap-8 border-t border-hair/50 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 w-full md:w-auto">
          {copy.hero.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col gap-1">
              <span className="font-display font-bold text-lg md:text-xl text-ink">
                {stat.value}
              </span>
              <span className="text-xs text-ink-soft">{stat.caption}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => scrollToScene('picker')}
          className="hidden md:inline-flex items-center gap-2 text-xs font-mono text-ink-soft hover:text-signal transition-colors focus-visible:outline-signal"
          aria-label="Scroll to exploration picker"
        >
          <span>{copy.hero.scrollCue}</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce text-signal" />
        </button>
      </div>
    </section>
  );
}
