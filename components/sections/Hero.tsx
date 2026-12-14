'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { copy } from '@/data/copy';
import { gmailUrl, TAGLINE, whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import { scrollToScene } from '@/lib/scroll';
import { WhatsAppBrandIcon, GmailBrandIcon } from '@/components/ui/SocialIcons';
import {
  ArrowRight,
  Bot,
  Code2,
  Film,
  TrendingUp,
  Share2,
  Palette,
  Play,
  Terminal,
  Activity,
} from 'lucide-react';

const heroModules = [
  {
    id: 'ai',
    title: 'AI Systems',
    badge: 'Workflow & Agents',
    metric: 'Custom AI',
    icon: Bot,
    accent: 'from-[#3B82F6]/20 to-[#06B6D4]/10',
    border: 'hover:border-[#3B82F6]/50',
    detail: 'LLM workflows, RAG pipelines & WhatsApp bots',
    href: '/services/ai-automation',
  },
  {
    id: 'software',
    title: 'Software Development',
    badge: 'Next.js · SaaS',
    metric: 'Full-Stack',
    icon: Code2,
    accent: 'from-[#06B6D4]/20 to-[#3B82F6]/10',
    border: 'hover:border-[#06B6D4]/50',
    detail: 'Web apps, mobile apps & scalable cloud systems',
    href: '/services/software-engineering',
  },
  {
    id: 'video',
    title: 'Video Production',
    badge: '4K Cinema · Reels',
    metric: '4K / 9:16',
    icon: Film,
    accent: 'from-indigo-500/20 to-[#3B82F6]/10',
    border: 'hover:border-indigo-400/50',
    detail: 'Brand films, product edits & short-form cuts',
    href: '/services/creative-media',
  },
  {
    id: 'marketing',
    title: 'Digital Marketing Analytics',
    badge: 'SEO · Meta & Google',
    metric: 'Attribution',
    icon: TrendingUp,
    accent: 'from-emerald-500/15 to-[#06B6D4]/10',
    border: 'hover:border-emerald-400/50',
    detail: 'Search architecture, paid acquisition & tracking',
    href: '/services/strategy-growth',
  },
  {
    id: 'social',
    title: 'Social Media Content Creation',
    badge: 'Reels · Carousels',
    metric: 'Format Native',
    icon: Share2,
    accent: 'from-[#3B82F6]/20 to-purple-500/10',
    border: 'hover:border-[#3B82F6]/50',
    detail: 'Instagram posts, carousels, stories & short edits',
    href: '/#social-showcase',
  },
  {
    id: 'design',
    title: 'Creative Design',
    badge: 'Brand & Thumbnails',
    metric: 'Visual Systems',
    icon: Palette,
    accent: 'from-[#06B6D4]/20 to-sky-500/10',
    border: 'hover:border-[#06B6D4]/50',
    detail: 'Thumbnails, campaign graphics & brand identity',
    href: '/services/creative-media',
  },
];

export default function Hero() {
  const [activeMod, setActiveMod] = useState<string>('ai');

  const handlePrimaryClick = () => {
    track('cta_click', { location: 'hero', label: copy.hero.ctaPrimary });
  };

  const handlePortfolioClick = () => {
    track('cta_click', { location: 'hero-portfolio', label: copy.hero.ctaSecondary });
    scrollToScene('work');
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 w-full max-w-7xl mx-auto z-10 overflow-hidden"
    >
      {/* Subtle Ambient Blue & Cyan Radial Orbs clipped strictly inside section */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="hidden md:block absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#3B82F6]/15 blur-[120px]" />
        <div className="hidden md:block absolute top-1/3 -right-24 w-[420px] h-[420px] rounded-full bg-[#06B6D4]/12 blur-[120px]" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center relative z-10">
        {/* Left Copy Column (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-2/85 border border-hair text-[11px] font-mono font-semibold uppercase tracking-widest text-cyan shadow-1">
            <span className="w-1.5 h-1.5 rounded-full bg-signal" />
            <span>{copy.hero.label}</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-bold tracking-tight text-ink leading-[1.06]">
            Practical Software,{' '}
            <span className="text-gradient-signal">AI Systems &amp; Creative Media</span>
          </h1>

          <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-2xl">
            {copy.hero.subtext}
          </p>

          <p className="text-xs sm:text-sm font-mono text-cyan border-l-2 border-signal pl-3.5 py-0.5">
            &ldquo;{TAGLINE}&rdquo;
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto pt-2">
            <a
              href={whatsappUrl("Hi AutenTech, I'd like to discuss starting a project.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handlePrimaryClick}
              data-cta="primary"
              className="primary-cta-btn pl-4 pr-6 py-3 text-sm md:text-base font-semibold inline-flex items-center justify-center gap-2.5 min-h-[50px]"
            >
              <span className="w-7 h-7 rounded-lg bg-white/95 flex items-center justify-center shrink-0 shadow-sm">
                <WhatsAppBrandIcon className="w-6 h-6" />
              </span>
              <span>{copy.hero.ctaPrimary}</span>
            </a>

            <a
              href={gmailUrl('Project Inquiry for AutenTech')}
              target="_blank"
              rel="noopener noreferrer"
              className="pl-4 pr-6 py-3 rounded-xl border border-hair hover:border-cyan/60 bg-bg-2/80 hover:bg-bg-2 text-sm md:text-base font-semibold text-ink inline-flex items-center justify-center gap-2.5 transition-all min-h-[50px] focus-visible:outline-signal shadow-1"
            >
              <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-sm border border-hair/40">
                <GmailBrandIcon className="w-5 h-5" />
              </span>
              <span>Gmail Us</span>
            </a>

            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                handlePortfolioClick();
              }}
              className="px-6 py-3.5 rounded-xl border border-hair hover:border-signal/60 bg-bg-2/80 hover:bg-bg-2 text-sm md:text-base font-semibold text-ink inline-flex items-center justify-center gap-2 transition-all min-h-[48px] focus-visible:outline-signal shadow-1"
            >
              <Play className="w-4 h-4 text-cyan fill-cyan/20" />
              <span>{copy.hero.ctaSecondary}</span>
            </a>
          </div>

          {/* Interactive Service Pillar Quick Links */}
          <div className="flex flex-wrap items-center gap-2 pt-3 text-xs text-ink-soft">
            <Link
              href="/services/ai-automation"
              className="px-3 py-1.5 rounded-lg bg-glass border border-hair hover:border-signal/50 hover:text-ink transition-colors inline-flex items-center gap-1.5"
            >
              <Bot className="w-3.5 h-3.5 text-signal" />
              <span>AI Solutions</span>
            </Link>
            <Link
              href="/services/software-engineering"
              className="px-3 py-1.5 rounded-lg bg-glass border border-hair hover:border-signal/50 hover:text-ink transition-colors inline-flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5 text-cyan" />
              <span>Software Development</span>
            </Link>
            <Link
              href="/services/strategy-growth"
              className="px-3 py-1.5 rounded-lg bg-glass border border-hair hover:border-signal/50 hover:text-ink transition-colors inline-flex items-center gap-1.5"
            >
              <TrendingUp className="w-3.5 h-3.5 text-signal" />
              <span>Digital Marketing</span>
            </Link>
            <Link
              href="/services/creative-media"
              className="px-3 py-1.5 rounded-lg bg-glass border border-hair hover:border-cyan/50 hover:text-ink transition-colors inline-flex items-center gap-1.5"
            >
              <Film className="w-3.5 h-3.5 text-cyan" />
              <span>Creative Media &amp; Video</span>
            </Link>
          </div>
        </div>

        {/* Right Interactive Hero Illustration Bento (5 cols) */}
        <motion.div
          initial={{ opacity: 0.85, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="p-4 sm:p-5 rounded-3xl glass-panel border border-hair bg-bg-2/80 shadow-3 relative overflow-hidden">
            {/* Subtle top hairline shimmer */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent" />

            {/* Studio Control Bar */}
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-hair">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 text-[11px] font-mono text-ink-faint">
                  autentech-os · full-stack-agency
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-cyan bg-cyan/10 border border-cyan/25 px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
                LIVE SYSTEM
              </span>
            </div>

            {/* 6 Interactive Agency Capability Tiles */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {heroModules.map((mod) => {
                const Icon = mod.icon;
                const isSelected = activeMod === mod.id;

                return (
                  <button
                    key={mod.id}
                    type="button"
                    onMouseEnter={() => setActiveMod(mod.id)}
                    onClick={() => setActiveMod(mod.id)}
                    className={`text-left p-3.5 rounded-2xl border transition-all duration-200 relative overflow-hidden bg-gradient-to-br ${mod.accent} ${
                      isSelected
                        ? 'border-signal/70 shadow-[0_0_24px_rgba(59,130,246,0.2)] scale-[1.01]'
                        : `border-hair ${mod.border} opacity-95 hover:opacity-100`
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="p-2 rounded-xl bg-bg/85 border border-hair text-signal">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-mono font-semibold text-cyan bg-bg/80 px-2 py-0.5 rounded-full border border-hair">
                        {mod.metric}
                      </span>
                    </div>

                    <div className="font-display font-semibold text-xs sm:text-sm text-ink leading-tight">
                      {mod.title}
                    </div>
                    <div className="text-[11px] text-ink-soft mt-1 leading-snug line-clamp-2">
                      {mod.detail}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Status Console Bar inside Illustration */}
            <div className="mt-4 p-3 rounded-2xl bg-bg/85 border border-hair flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                {activeMod === 'ai' || activeMod === 'software' ? (
                  <Terminal className="w-4 h-4 text-signal shrink-0" />
                ) : (
                  <Activity className="w-4 h-4 text-cyan shrink-0" />
                )}
                <span className="text-[11px] font-mono text-ink-soft truncate">
                  {heroModules.find((m) => m.id === activeMod)?.badge} · Ready to deploy
                </span>
              </div>
              <Link
                href={heroModules.find((m) => m.id === activeMod)?.href || '/#services'}
                className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-cyan hover:text-signal transition-colors shrink-0"
              >
                <span>Open</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
