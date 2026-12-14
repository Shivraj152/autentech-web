'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getVisibleTestimonials } from '@/data/testimonials';
import Avatar from '@/components/ui/Avatar';
import { ChevronLeft, ChevronRight, Star, Quote, Sparkles } from 'lucide-react';

export default function ProofWall() {
  const testimonials = getVisibleTestimonials();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, testimonials.length]);

  const prev = () => {
    setActiveIndex((current) => (current === 0 ? testimonials.length - 1 : current - 1));
  };

  const next = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  const current = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="relative py-24 px-6 max-w-6xl mx-auto z-10 scroll-mt-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="max-w-2xl flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-xs font-mono font-semibold text-[#06B6D4] uppercase tracking-wider w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Testimonials</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            Trusted by Growth-Focused Teams
          </h2>
          <p className="text-sm sm:text-base text-ink-soft">
            How founders and marketing leaders partner with Lumavane across software, AI, and creative media.
          </p>
        </div>

        {/* Slider Navigation */}
        {testimonials.length > 1 && (
          <div className="flex items-center gap-2.5">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-white/10 bg-[#111827] hover:border-[#3B82F6] text-ink-soft hover:text-ink transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-mono text-ink-faint px-2">
              0{activeIndex + 1} / 0{testimonials.length}
            </span>
            <button
              onClick={next}
              className="p-3 rounded-full border border-white/10 bg-[#111827] hover:border-[#3B82F6] text-ink-soft hover:text-ink transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Modern Slider Card */}
      {current && (
        <div className="relative p-7 sm:p-12 rounded-3xl glass-panel border border-white/12 bg-[#111827]/80 shadow-3 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#3B82F6]/10 blur-3xl pointer-events-none" />
          <Quote className="w-10 h-10 text-[#3B82F6]/30 mb-6" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-8"
            >
              {/* Star Rating */}
              <div className="flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center gap-1" aria-label={`${current.rating || 5} out of 5 stars`}>
                  {Array.from({ length: current.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                {current.metric && (
                  <span className="px-3 py-1 rounded-full bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-xs font-mono font-semibold text-[#06B6D4]">
                    {current.metric.label}: {current.metric.value}
                  </span>
                )}
              </div>

              {/* Feedback Quote */}
              <blockquote className="font-display text-lg sm:text-2xl font-medium text-ink leading-relaxed">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Client Profile Row */}
              <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <Avatar name={current.name} photo={current.avatar} size={52} />
                  <div>
                    <div className="font-display font-bold text-base text-ink">
                      {current.name}
                    </div>
                    <div className="text-xs sm:text-sm text-ink-soft">
                      {current.role} · <span className="text-[#06B6D4] font-medium">{current.company}</span>
                    </div>
                  </div>
                </div>

                {/* Pagination Dots */}
                <div className="flex items-center gap-2">
                  {testimonials.map((t, idx) => (
                    <button
                      key={t.id}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View testimonial from ${t.name}`}
                      className={`h-2 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-7 bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]'
                          : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}
