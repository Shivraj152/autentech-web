'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { whatsappUrl } from '@/data/site';
import PhoneStatusBar from '@/components/ui/PhoneStatusBar';
import {
  Film,
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Layers,
  ChevronLeft,
  ChevronRight,
  Eye,
  TrendingUp,
  ArrowRight,
  ThumbsUp,
  Check,
  PenTool,
} from 'lucide-react';
import ReelVideoPlayer from '@/components/media/ReelVideoPlayer';

type MediaTab =
  | 'Instagram Posts'
  | 'Reels'
  | 'Stories'
  | 'Carousels'
  | 'Facebook Ads'
  | 'YouTube Thumbnails';

const TABS: MediaTab[] = [
  'Instagram Posts',
  'Reels',
  'Stories',
  'Carousels',
  'Facebook Ads',
  'YouTube Thumbnails',
];

const carouselSlides = [
  {
    tag: '01 / 04',
    title: 'How Top Brands 4x Organic Reach in 60 Days',
    desc: 'Swipe through our exact creative & distribution framework.',
    gradient: 'from-[#3B82F6]/30 to-[#06B6D4]/20',
  },
  {
    tag: '02 / 04',
    title: 'Hook Architecture: Win the First 1.8 Seconds',
    desc: 'Pattern interrupts, bold kinetic typography & curiosity gaps.',
    gradient: 'from-indigo-600/30 to-[#3B82F6]/20',
  },
  {
    tag: '03 / 04',
    title: 'Cinema-Grade Color & Sound Design',
    desc: 'DaVinci Rec.709 LUTs paired with crisp Foley SFX.',
    gradient: 'from-[#06B6D4]/30 to-emerald-500/20',
  },
  {
    tag: '04 / 04',
    title: 'Direct Conversion Call-To-Action',
    desc: 'Seamlessly funneling attention into booked consultations.',
    gradient: 'from-[#3B82F6]/35 to-purple-600/20',
  },
];

export default function SocialShowcase() {
  const [activeTab, setActiveTab] = useState<MediaTab>('Reels');
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [sharedFeedback, setSharedFeedback] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [storyIdx, setStoryIdx] = useState(0);

  const toggleLike = () => {
    setIsLiked((prev) => !prev);
  };

  const handleShare = () => {
    setSharedFeedback(true);
    setTimeout(() => setSharedFeedback(false), 1800);
  };

  return (
    <section
      id="social-showcase"
      className="relative py-24 px-6 max-w-7xl mx-auto z-10 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Info & Format Controls (6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06B6D4]/10 border border-[#06B6D4]/30 text-xs font-mono font-semibold text-[#06B6D4] uppercase tracking-wider w-fit">
            <Film className="w-3.5 h-3.5" />
            <span>Social Media Showcase</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-ink leading-tight">
            Content That Captures Attention
          </h2>

          <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
            Each social channel rewards a distinct layout and pacing style. Preview our interactive mobile formats to inspect how AutenTech structures visuals and captions across platforms.
          </p>

          {/* 6 Format Selector Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-2">
            {TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                    isSelected
                      ? 'border-signal bg-signal/15 shadow-[0_0_24px_rgba(59,130,246,0.2)]'
                      : 'border-hair bg-bg-2/80 hover:border-signal/40'
                  }`}
                >
                  <div className="text-xs font-semibold text-ink">{tab}</div>
                  <div className="text-[10px] font-mono text-cyan mt-1">
                    {isSelected ? '● Previewing' : 'Tap to preview'}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Format Capability Highlights */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-bg-2/85 border border-hair shadow-1">
              <div className="font-display font-bold text-base sm:text-lg text-signal">9:16 &amp; 4:5</div>
              <div className="text-[11px] text-ink-soft">Platform Ratios</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-bg-2/85 border border-hair shadow-1">
              <div className="font-display font-bold text-base sm:text-lg text-cyan">4K Rec.709</div>
              <div className="text-[11px] text-ink-soft">Color &amp; Master</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-bg-2/85 border border-hair shadow-1">
              <div className="font-display font-bold text-base sm:text-lg text-ink">24–48h</div>
              <div className="text-[11px] text-ink-soft">Draft Delivery</div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/services/creative-media"
              className="primary-cta-btn px-6 py-3 text-xs sm:text-sm font-semibold inline-flex items-center gap-2"
            >
              <span>Explore Media Studio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Realistic Mobile Device Mockup (6 cols) */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[348px] rounded-[48px] border-[5px] border-slate-700/80 bg-[#05060a] p-2.5 shadow-[0_32px_85px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.12),0_0_45px_rgba(59,130,246,0.12)] relative">
            {/* Side Hardware Buttons */}
            <span className="hidden sm:block absolute -left-[8px] top-24 w-[3px] h-7 rounded-l bg-slate-600/90" aria-hidden="true" />
            <span className="hidden sm:block absolute -left-[8px] top-36 w-[3px] h-11 rounded-l bg-slate-600/90" aria-hidden="true" />
            <span className="hidden sm:block absolute -left-[8px] top-50 w-[3px] h-11 rounded-l bg-slate-600/90" aria-hidden="true" />
            <span className="hidden sm:block absolute -right-[8px] top-36 w-[3px] h-14 rounded-r bg-slate-600/90" aria-hidden="true" />

            {/* Phone Screen */}
            <div className="w-full aspect-[9/17.5] rounded-[36px] overflow-hidden bg-[#0A0A0A] relative flex flex-col justify-between pb-2.5 px-3.5 text-white">
              {/* Authentic Mobile Status Bar (Time, Dynamic Island, Signal, Wi-Fi, Battery) */}
              <PhoneStatusBar testId="phone-status-bar" className="h-10 pt-1.5 shrink-0" />

              <div className="flex-1 flex flex-col justify-between overflow-hidden min-h-0">
              <AnimatePresence mode="wait">
                {/* 1. REELS */}
                {activeTab === 'Reels' && (
                  <motion.div
                    key="Reels"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="-mx-3.5 relative flex-1 flex flex-col min-h-0"
                  >
                    <ReelVideoPlayer onShareClick={handleShare} />
                  </motion.div>
                )}

                {/* 2. INSTAGRAM POSTS */}
                {activeTab === 'Instagram Posts' && (
                  <motion.div
                    key="Instagram Posts"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#3B82F6] to-[#06B6D4] text-[10px] font-bold flex items-center justify-center">
                          AT
                        </div>
                        <div>
                          <div className="text-xs font-semibold">autentech.agency</div>
                          <div className="text-[9px] text-white/50">Sponsored · Creative Studio</div>
                        </div>
                      </div>
                      <span className="text-[10px] font-mono text-[#06B6D4]">1:1 FEED</span>
                    </div>

                    <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-[#111827] via-[#0A0A0A] to-[#3B82F6]/30 border border-white/15 p-5 flex flex-col justify-between relative overflow-hidden">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-mono text-[#06B6D4] uppercase">Brand Blueprint</span>
                        <PenTool className="w-4 h-4 text-[#3B82F6]" />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-lg leading-snug">
                          Design Systems That Build Instant Trust
                        </h4>
                        <p className="text-[11px] text-white/70 mt-1.5">
                          Minimalist typography + high-contrast hierarchy for premium positioning.
                        </p>
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-mono text-white/60 border-t border-white/10 pt-2">
                        <span>AUTENTECH DESIGN LAB</span>
                        <span className="text-[#3B82F6]">→ SWIPE</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <button type="button" onClick={toggleLike} aria-label="Like post">
                            <Heart className={`w-4 h-4 transition-transform active:scale-125 ${isLiked ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                          </button>
                          <a
                            href={whatsappUrl("Hi AutenTech, I'm interested in Instagram visual design & content.")}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Request Instagram design on WhatsApp"
                          >
                            <MessageCircle className="w-4 h-4 hover:text-[#06B6D4]" />
                          </a>
                          <button type="button" onClick={handleShare} aria-label="Share post">
                            {sharedFeedback ? <Check className="w-4 h-4 text-[#06B6D4]" /> : <Share2 className="w-4 h-4 hover:text-[#3B82F6]" />}
                          </button>
                        </div>
                        <button type="button" onClick={() => setIsSaved(!isSaved)} aria-label="Save post">
                          <Bookmark className={`w-4 h-4 ${isSaved ? 'text-[#06B6D4] fill-[#06B6D4]' : 'text-white'}`} />
                        </button>
                      </div>
                      <p className="text-[11px] text-white/80">
                        <span className="font-semibold">autentech.agency</span> Cohesive grid aesthetics engineered for recall.
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* 3. STORIES */}
                {activeTab === 'Stories' && (
                  <motion.div
                    key="Stories"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between"
                  >
                    <div className="flex flex-col gap-2 pt-2">
                      {/* Story progress bars */}
                      <div className="grid grid-cols-3 gap-1">
                        {[0, 1, 2].map((i) => (
                          <button
                            key={i}
                            onClick={() => setStoryIdx(i)}
                            className={`h-1 rounded-full transition-all ${
                              i <= storyIdx ? 'bg-[#06B6D4]' : 'bg-white/20'
                            }`}
                            aria-label={`Story slide ${i + 1}`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="font-semibold">@autentech · 2h</span>
                        <span className="text-[10px] font-mono text-[#06B6D4]">INTERACTIVE STORY</span>
                      </div>
                    </div>

                    <div className="my-auto p-5 rounded-3xl bg-gradient-to-br from-[#3B82F6]/30 to-[#06B6D4]/20 border border-white/15 flex flex-col gap-4 text-center">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#06B6D4]">
                        Daily Engagement Frame
                      </span>
                      <h4 className="font-display font-bold text-base">
                        {storyIdx === 0 && 'Behind the Scenes: 4K Studio Setup'}
                        {storyIdx === 1 && 'Which Hook Fits This Product?'}
                        {storyIdx === 2 && 'Format Preview: Launch Countdown'}
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                        <button
                          onClick={() => setStoryIdx((s) => (s + 1) % 3)}
                          className="py-2 rounded-xl bg-white/10 hover:bg-[#3B82F6] transition-colors"
                        >
                          Option A
                        </button>
                        <button
                          onClick={() => setStoryIdx((s) => (s + 1) % 3)}
                          className="py-2 rounded-xl bg-white/10 hover:bg-[#06B6D4] transition-colors"
                        >
                          Option B
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between px-3 py-2 rounded-full border border-white/15 bg-white/5 text-[11px] text-white/60">
                      <span>Send message...</span>
                      <span className="text-[#06B6D4] font-semibold">Tap Poll ↑</span>
                    </div>
                  </motion.div>
                )}

                {/* 4. CAROUSELS */}
                {activeTab === 'Carousels' && (
                  <motion.div
                    key="Carousels"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between py-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono text-[#06B6D4] border-b border-white/10 pb-2">
                      <span>SWIPE CAROUSEL</span>
                      <span>{carouselSlides[slideIdx].tag}</span>
                    </div>

                    <div
                      className={`my-auto p-5 rounded-2xl bg-gradient-to-br ${carouselSlides[slideIdx].gradient} border border-white/15 flex flex-col gap-3`}
                    >
                      <Layers className="w-6 h-6 text-[#3B82F6]" />
                      <h4 className="font-display font-bold text-base leading-snug">
                        {carouselSlides[slideIdx].title}
                      </h4>
                      <p className="text-xs text-white/80 leading-relaxed">
                        {carouselSlides[slideIdx].desc}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <button
                        onClick={() => setSlideIdx((s) => (s > 0 ? s - 1 : carouselSlides.length - 1))}
                        className="p-2 rounded-full bg-white/10 hover:bg-[#3B82F6]"
                        aria-label="Previous carousel slide"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <div className="flex gap-1.5">
                        {carouselSlides.map((_, i) => (
                          <span
                            key={i}
                            className={`h-1.5 rounded-full transition-all ${
                              i === slideIdx ? 'w-5 bg-[#3B82F6]' : 'w-1.5 bg-white/25'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        onClick={() => setSlideIdx((s) => (s + 1) % carouselSlides.length)}
                        className="p-2 rounded-full bg-white/10 hover:bg-[#3B82F6]"
                        aria-label="Next carousel slide"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* 5. FACEBOOK ADS */}
                {activeTab === 'Facebook Ads' && (
                  <motion.div
                    key="Facebook Ads"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between py-2"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#06B6D4] border-b border-white/10 pb-2">
                      <span>META AD CONCEPT</span>
                      <span className="font-bold text-emerald-400">SAMPLE LAYOUT</span>
                    </div>

                    <div className="my-auto rounded-2xl bg-[#111827] border border-[#3B82F6]/40 overflow-hidden flex flex-col">
                      <div className="p-3 flex items-center gap-2 border-b border-white/10">
                        <div className="w-6 h-6 rounded-full bg-[#3B82F6] text-[10px] font-bold flex items-center justify-center">
                          AT
                        </div>
                        <div>
                          <div className="text-[11px] font-bold">AutenTech Studio</div>
                          <div className="text-[9px] text-white/50">Ad Preview · Meta Format</div>
                        </div>
                      </div>

                      <div className="aspect-video bg-gradient-to-tr from-[#0A0A0A] via-[#1E3A8A]/40 to-[#06B6D4]/30 flex flex-col items-center justify-center p-4 text-center relative">
                        <span className="px-2 py-0.5 rounded bg-[#3B82F6] text-[9px] font-mono font-bold mb-2">
                          DIRECT RESPONSE AD
                        </span>
                        <div className="font-display font-bold text-sm">
                          Clear Value Proposition in 3 Seconds
                        </div>
                      </div>

                      <div className="p-3 bg-[#0A0A0A] flex items-center justify-between gap-2">
                        <div>
                          <div className="text-[10px] text-white/50">AUTENTECH.COM</div>
                          <div className="text-xs font-semibold">Direct WhatsApp Inquiry</div>
                        </div>
                        <a
                          href={whatsappUrl("Hi AutenTech, I saw your ad creative demo and want to grow my brand.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#3B82F6] hover:bg-[#06B6D4] text-white text-[10px] font-bold transition-colors"
                        >
                          WhatsApp Us
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-white/60 border-t border-white/10 pt-2">
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="w-3.5 h-3.5 text-[#3B82F6]" /> Sample Ad Frame
                      </span>
                      <span>1:1 / 4:5 Ready</span>
                    </div>
                  </motion.div>
                )}

                {/* 6. YOUTUBE THUMBNAILS */}
                {activeTab === 'YouTube Thumbnails' && (
                  <motion.div
                    key="YouTube Thumbnails"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex-1 flex flex-col justify-between py-2"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#06B6D4] border-b border-white/10 pb-2">
                      <span>YOUTUBE THUMBNAIL SPEC</span>
                      <span className="font-bold text-[#3B82F6]">16:9 HD</span>
                    </div>

                    <div className="my-auto flex flex-col gap-3">
                      {/* 16:9 Thumbnail Frame */}
                      <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-[#0A0A0A] via-[#111827] to-[#3B82F6]/40 border border-[#06B6D4]/50 p-3 flex flex-col justify-between relative overflow-hidden shadow-lg">
                        <div className="flex justify-between items-start">
                          <span className="px-2 py-0.5 rounded bg-red-600 text-[9px] font-bold">
                            PRODUCT TOUR
                          </span>
                          <TrendingUp className="w-5 h-5 text-[#06B6D4]" />
                        </div>
                        <div className="font-display font-extrabold text-base leading-tight tracking-tight">
                          CUSTOM AI: <span className="text-[#06B6D4]">WORKFLOW</span> ARCHITECTURE
                        </div>
                        <span className="self-end px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono">
                          08:40
                        </span>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#3B82F6] to-[#06B6D4] shrink-0 flex items-center justify-center text-[10px] font-bold">
                          AT
                        </div>
                        <div>
                          <div className="text-xs font-semibold leading-snug">
                            How to Automate Lead Routing Without Breaking Existing CRMs
                          </div>
                          <div className="text-[10px] text-white/50 mt-1 flex items-center gap-1.5">
                            <span>AutenTech Studios</span>
                            <span>·</span>
                            <Eye className="w-3 h-3" /> Sample Layout
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-center text-[10px] font-mono text-white/50 border-t border-white/10 pt-2">
                      High-Contrast Typography &amp; Framing
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              </div>

              {/* Realistic Bottom iOS Home Indicator */}
              <div className="pt-2 flex justify-center shrink-0" aria-hidden="true">
                <div className="w-24 h-1 rounded-full bg-white/35" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
