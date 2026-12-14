'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { copy } from '@/data/copy';
import { gmailUrl, whatsappUrl } from '@/data/site';
import {
  Search,
  Map,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  TrendingUp,
  CheckCircle2,
  MessageCircle,
  Mail,
} from 'lucide-react';

const stepIcons = [Search, Map, PenTool, Code2, ShieldCheck, Rocket, TrendingUp];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalDist = rect.height - windowHeight * 0.45;
      const scrolled = windowHeight * 0.75 - rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / Math.max(1, totalDist)));
      setScrollProgress(progress);

      const stepIndex = Math.min(
        copy.process.steps.length - 1,
        Math.floor(progress * copy.process.steps.length)
      );
      setActiveStep(stepIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative py-24 px-6 max-w-6xl mx-auto z-10 scroll-mt-20"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="text-xs font-mono font-semibold text-[#06B6D4] uppercase tracking-widest">
            7-Stage Execution Blueprint
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink">
            {copy.process.heading}
          </h2>
          <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
            {copy.process.sub}
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-bg-2 border border-hair text-xs font-mono text-ink-soft shrink-0 shadow-1">
          <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
          <span>Active Stage: {copy.process.steps[activeStep]?.title}</span>
        </div>
      </div>

      {/* Horizontal Stepper Overview Bar (Desktop) */}
      <div className="hidden lg:grid grid-cols-7 gap-2 mb-10">
        {copy.process.steps.map((step, idx) => {
          const Icon = stepIcons[idx] || CheckCircle2;
          const isReached = idx <= activeStep;

          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`p-3 rounded-2xl border text-left transition-all duration-300 flex flex-col gap-2 ${
                idx === activeStep
                  ? 'border-signal bg-signal/15 shadow-[0_0_24px_rgba(59,130,246,0.2)]'
                  : isReached
                  ? 'border-cyan/40 bg-bg-2/85'
                  : 'border-hair bg-bg-2/50 hover:border-signal/35'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold text-cyan">
                  {step.number}
                </span>
                <Icon
                  className={`w-4 h-4 ${
                    idx === activeStep ? 'text-signal' : isReached ? 'text-cyan' : 'text-ink-faint'
                  }`}
                />
              </div>
              <span className="font-display font-semibold text-xs text-ink">
                {step.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Animated Vertical Timeline */}
      <div className="relative pl-8 md:pl-14 flex flex-col gap-5">
        {/* Continuous Background Track */}
        <div
          className="absolute left-3.5 md:left-6 top-4 bottom-6 w-[2px] bg-hair rounded-full"
          aria-hidden="true"
        >
          <div
            className="w-full bg-gradient-to-b from-[#3B82F6] to-[#06B6D4] rounded-full shadow-[0_0_12px_rgba(59,130,246,0.7)] transition-all duration-200 ease-out"
            style={{ height: `${Math.min(100, Math.max(8, scrollProgress * 100))}%` }}
          />
        </div>

        {copy.process.steps.map((step, idx) => {
          const Icon = stepIcons[idx] || CheckCircle2;
          const isPassed = scrollProgress >= (idx / copy.process.steps.length) * 0.85 || idx === activeStep;

          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onClick={() => setActiveStep(idx)}
              className="relative flex items-start gap-4 group cursor-pointer"
            >
              {/* Node Indicator */}
              <div
                className={`absolute -left-8 md:-left-14 w-7 h-7 rounded-full border-2 flex items-center justify-center font-mono text-[11px] font-bold transition-all duration-300 z-10 ${
                  isPassed
                    ? 'border-cyan bg-signal text-white shadow-[0_0_16px_rgba(59,130,246,0.6)] scale-110'
                    : 'border-hair bg-bg-2 text-ink-faint'
                }`}
              >
                {step.number}
              </div>

              {/* Card */}
              <div
                className={`flex-1 p-5 sm:p-6 rounded-2xl glass-panel border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  idx === activeStep
                    ? 'border-signal/60 bg-bg-2/95 shadow-[0_12px_36px_-10px_rgba(59,130,246,0.2)]'
                    : isPassed
                    ? 'border-hair bg-bg-2/80'
                    : 'border-hair bg-bg-2/55 hover:border-signal/35'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-bg border border-hair text-cyan shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display font-bold text-base sm:text-lg text-ink">
                        {step.number}. {step.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm text-ink-soft leading-relaxed mt-1 max-w-2xl">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <CheckCircle2
                  className={`w-5 h-5 shrink-0 hidden sm:block transition-colors ${
                    isPassed ? 'text-cyan' : 'text-ink-faint/25'
                  }`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 pt-8 border-t border-hair flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs sm:text-sm text-ink-soft text-center sm:text-left">
          Ready to launch Phase 01 (Discovery) with our senior team?
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={whatsappUrl("Hi AutenTech, I'd like to start Phase 01 (Discovery).")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="primary"
            className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs md:text-sm font-bold inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 fill-slate-950" />
            <span>WhatsApp Us</span>
          </a>
          <a
            href={gmailUrl('Phase 01 Discovery Inquiry - AutenTech')}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-cta-btn px-5 py-3 text-xs md:text-sm font-semibold inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            <span>Email via Gmail</span>
          </a>
        </div>
      </div>
    </section>
  );
}
