'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  gmailUrl,
  PHONE_DISPLAY,
  PUBLIC_EMAIL,
  whatsappUrl,
} from '@/data/site';
import { track } from '@/lib/analytics';
import { AutenTechMark } from '@/components/ui/Logo';
import { WhatsAppBrandIcon, GmailBrandIcon } from '@/components/ui/SocialIcons';
import {
  Activity,
  ArrowRight,
  Bot,
  Code2,
  Film,
  Globe,
  Heart,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';

const serviceBadges = [
  {
    label: 'AI Solutions',
    href: '/services/ai-automation',
    icon: Bot,
    posClass: '-top-3 left-2 sm:-left-3',
    delay: 0,
  },
  {
    label: 'Software Development',
    href: '/services/software-engineering',
    icon: Code2,
    posClass: '-top-3 right-2 sm:-right-3',
    delay: 0.4,
  },
  {
    label: 'Digital Marketing',
    href: '/services/strategy-growth',
    icon: TrendingUp,
    posClass: 'bottom-10 left-2 sm:-left-4',
    delay: 0.8,
  },
  {
    label: 'Creative Media & Video Production',
    href: '/services/creative-media',
    icon: Film,
    posClass: 'bottom-10 right-2 sm:-right-4',
    delay: 1.2,
  },
];

const trustPillars = [
  {
    title: 'Fast Response',
    sub: 'Within Hours',
    icon: Zap,
    colorClass: 'text-[#3B82F6]',
    bgClass: 'bg-[#3B82F6]/15',
  },
  {
    title: 'Trusted Support',
    sub: 'Always by Your Side',
    icon: ShieldCheck,
    colorClass: 'text-[#10B981]',
    bgClass: 'bg-[#10B981]/15',
  },
  {
    title: 'Global Reach',
    sub: 'India & Worldwide',
    icon: Globe,
    colorClass: 'text-[#06B6D4]',
    bgClass: 'bg-[#06B6D4]/15',
  },
  {
    title: 'Friendly Assistance',
    sub: 'Your Success, Our Priority',
    icon: Heart,
    colorClass: 'text-[#3B82F6]',
    bgClass: 'bg-[#3B82F6]/15',
  },
];

export default function LetsConnectCard({ locationTag = 'lets-connect' }: { locationTag?: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 12).toFixed(2)),
      ry: Number((px * 14).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 1, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full min-w-0 rounded-[2rem] glass-panel border border-signal/35 bg-bg-2/95 shadow-[0_22px_80px_rgba(59,130,246,0.16)] p-4 sm:p-10 lg:p-12 relative overflow-hidden"
    >
      {/* Atmospheric Blue, Cyan & Emerald Glows (desktop only to keep mobile GPU fast & overflow-free) */}
      <div className="hidden md:block absolute inset-0 overflow-hidden rounded-[2rem] pointer-events-none" aria-hidden="true">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#3B82F6]/15 blur-[110px]" />
        <div className="absolute top-1/4 right-0 w-[440px] h-[440px] rounded-full bg-[#06B6D4]/18 blur-[120px]" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 rounded-full bg-[#10B981]/14 blur-[110px]" />
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
        {/* Left Column: Direct Contact Actions (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-5 text-left">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-bg border border-hair shadow-1 w-fit text-xs font-medium text-ink">
            <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" />
            <span>We&apos;re Here to Help</span>
            <Activity className="w-3.5 h-3.5 text-[#10B981]" />
          </div>

          {/* Headline */}
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-ink leading-[1.05]">
              Let&apos;s{' '}
              <span className="relative inline-block bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#10B981] bg-clip-text text-transparent">
                Connect
                <svg
                  viewBox="0 0 180 14"
                  className="w-full h-2.5 -mt-1 block"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10C48 2 132 2 177 8"
                    stroke="url(#connectUnderline)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="connectUnderline" x1="0" y1="0" x2="180" y2="0" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#2563EB" />
                      <stop offset="1" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h2>

            <p className="font-display text-lg sm:text-2xl font-bold text-ink">
              Build Something Great Together!
            </p>

            <p className="text-sm sm:text-base text-ink-soft leading-relaxed max-w-lg">
              Have a question, need a custom solution, or want to collaborate? Reach us directly — we&apos;d love to hear from you!
            </p>
          </div>

          {/* Large WhatsApp & Gmail Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <a
              href={whatsappUrl("Hi AutenTech, I'd like to connect and discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="primary"
              onClick={() => track('whatsapp_click', { location: locationTag })}
              className="group p-3.5 rounded-2xl border border-[#25D366]/55 bg-[#25D366]/14 hover:bg-[#25D366]/24 shadow-[0_6px_24px_rgba(37,211,102,0.16)] flex items-center gap-3 transition-all hover:-translate-y-0.5"
            >
              <span className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <WhatsAppBrandIcon className="w-10 h-10" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-display font-bold text-sm sm:text-base text-ink leading-tight">
                  Chat on WhatsApp
                </div>
                <div className="text-[11px] font-medium text-emerald-500 mt-0.5">
                  Quick &amp; Easy
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-500 shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href={gmailUrl('Let’s Connect - AutenTech Project Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track('cta_click', { location: `${locationTag}-gmail`, label: 'Email Us' })}
              className="group p-3.5 rounded-2xl border border-signal/40 bg-bg hover:border-signal/70 hover:bg-signal/10 shadow-1 flex items-center gap-3 transition-all hover:-translate-y-0.5"
            >
              <span className="w-12 h-12 rounded-2xl bg-white border border-hair/60 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                <GmailBrandIcon className="w-9 h-9" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-display font-bold text-sm sm:text-base text-ink leading-tight">
                  Email Us
                </div>
                <div className="text-[11px] font-medium text-ink-soft mt-0.5 truncate">
                  {PUBLIC_EMAIL}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-signal shrink-0 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* "or" Divider + Call Us Pill + Bold Service Area Highlight */}
          <div className="flex flex-col items-start gap-3 max-w-md w-full">
            <div className="w-full flex items-center gap-3 text-[11px] font-mono text-ink-faint">
              <span className="flex-1 h-px bg-hair" />
              <span>or</span>
              <span className="flex-1 h-px bg-hair" />
            </div>

            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
              className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-bg border border-hair hover:border-signal/50 shadow-1 inline-flex items-center justify-center gap-2.5 text-xs sm:text-sm font-semibold text-ink transition-all hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 text-signal" />
              <span>Call Us {PHONE_DISPLAY}</span>
              <ArrowRight className="w-3.5 h-3.5 text-ink-soft" />
            </a>

            {/* Bold & Attractive Service Area Banner */}
            <div className="w-full sm:w-auto px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#2563EB]/14 via-[#06B6D4]/14 to-[#10B981]/14 border border-cyan/35 shadow-[0_6px_24px_rgba(6,182,212,0.12)] inline-flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#10B981] text-white flex items-center justify-center shrink-0 shadow-sm">
                <Globe className="w-4 h-4" />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] font-mono font-semibold uppercase tracking-widest text-cyan">
                  Service Area
                </span>
                <span className="font-display font-extrabold text-sm sm:text-base tracking-tight bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#10B981] bg-clip-text text-transparent">
                  India and Worldwide
                </span>
              </div>
              <Sparkles className="w-4 h-4 text-[#10B981] shrink-0 ml-1" />
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Smiling Robot & AutenTech Stage (6 cols) */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="lg:col-span-6 relative py-4 sm:px-4 flex items-center justify-center"
          style={{ perspective: '1150px' }}
        >
          <motion.div
            animate={{
              rotateX: tilt.rx,
              rotateY: tilt.ry,
            }}
            transition={{ type: 'spring', stiffness: 180, damping: 20, mass: 0.6 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-[490px] aspect-[4/3] rounded-3xl"
          >
            {/* Glowing Halo Behind 3D Stage */}
            <div
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#2563EB]/30 via-[#06B6D4]/25 to-[#10B981]/30 blur-2xl pointer-events-none"
              style={{ transform: 'translateZ(-20px)' }}
              aria-hidden="true"
            />

            {/* Main 3D Smiling Robot Viewport */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full h-full rounded-3xl overflow-hidden border border-cyan/40 shadow-[0_24px_65px_rgba(6,182,212,0.32)] bg-[#061326]"
              style={{ transform: 'translateZ(12px)' }}
            >
              <Image
                src="/assets/autentech-robot-3d.jpg"
                alt="Friendly smiling 3D AutenTech assistant robot holding the AutenTech hexagonal emblem"
                fill
                priority
                sizes="(max-width: 1024px) 95vw, 490px"
                className="object-cover object-center select-none pointer-events-none scale-[1.03]"
              />
              {/* Subtle Glass Rim Sheen */}
              <div
                className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-cyan/10 pointer-events-none"
                aria-hidden="true"
              />
            </motion.div>

            {/* Foreground Pop-Out AutenTech Badge */}
            <div
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-bg-2/95 backdrop-blur-md border border-emerald-400/45 shadow-[0_10px_28px_rgba(16,185,129,0.28)] absolute -bottom-3.5 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap"
              style={{ transform: 'translateZ(46px)' }}
            >
              <AutenTechMark size={22} />
              <span className="font-display font-bold text-xs tracking-tight">
                <span className="text-ink">Auten</span>
                <span className="text-[#10B981]">Tech</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-500">· Ready to Help</span>
            </div>

            {/* Floating Interactive 3D Service Chips */}
            {serviceBadges.map((badge) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.href}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: badge.delay,
                  }}
                  className={`hidden sm:block absolute z-20 ${badge.posClass}`}
                  style={{ transform: 'translateZ(42px)' }}
                >
                  <Link
                    href={badge.href}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-bg-2/95 backdrop-blur-md border border-hair hover:border-signal/60 shadow-[0_12px_28px_rgba(0,0,0,0.22)] text-xs font-semibold text-ink transition-all hover:scale-105"
                  >
                    <span className="p-1.5 rounded-lg bg-signal/15 text-signal">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="max-w-[140px] leading-tight">{badge.label}</span>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Bottom 4-Pillar Support Ribbon */}
      <div className="mt-8 pt-5 border-t border-hair/70 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-bg/75 border border-hair">
          {trustPillars.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex items-center gap-3 px-2 py-1">
                <div className={`w-9 h-9 rounded-xl ${item.bgClass} ${item.colorClass} flex items-center justify-center shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-bold text-xs sm:text-sm text-ink truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-ink-soft truncate">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
