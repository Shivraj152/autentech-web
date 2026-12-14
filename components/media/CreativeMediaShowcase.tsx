'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import ReelVideoPlayer from '@/components/media/ReelVideoPlayer';
import PhoneStatusBar from '@/components/ui/PhoneStatusBar';
import { gmailUrl, whatsappUrl } from '@/data/site';
import {
  Film,
  Video,
  Clapperboard,
  Play,
  Scissors,
  Palette,
  Volume2,
  Share2,
  TrendingUp,
  Layers,
  ArrowRight,
  Eye,
  CheckCircle2,
  Sliders,
  Zap,
  Target,
  Clock,
  Award,
  ChevronLeft,
  ChevronRight,
  Flame,
  Wand2,
  MessageCircle,
  Mail,
} from 'lucide-react';

type ServiceCategory = 'production' | 'editing' | 'social' | 'design';

interface ServiceItem {
  title: string;
  desc: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
}

const serviceCategories: Record<
  ServiceCategory,
  {
    name: string;
    headline: string;
    icon: React.ComponentType<{ className?: string }>;
    badge: string;
    items: ServiceItem[];
  }
> = {
  production: {
    name: 'Video Production',
    headline: 'Full-Scale Cinematic & Commercial Shoots',
    icon: Video,
    badge: '4K Cinema',
    items: [
      {
        title: 'Promotional Videos',
        desc: 'High-energy commercial promos engineered to capture attention in the first 2 seconds and drive sales.',
        tag: 'Commercial',
        icon: Clapperboard,
      },
      {
        title: 'Brand Videos',
        desc: 'Cinematic brand origin films that establish deep emotional connection, prestige, and market leadership.',
        tag: 'Identity',
        icon: Film,
      },
      {
        title: 'Corporate Videos',
        desc: 'Professional investor overviews, leadership profiles, and culture showcases for modern enterprises.',
        tag: 'Enterprise',
        icon: Target,
      },
      {
        title: 'Product Showcase Videos',
        desc: 'Macro lens shots, 3D product turns, and functional demonstrations highlighting product quality.',
        tag: 'E-Commerce',
        icon: Layers,
      },
      {
        title: 'Event Highlights',
        desc: 'Dynamic recap films capturing conference keynotes, launch galas, and VIP experiences.',
        tag: 'Live Event',
        icon: Flame,
      },
      {
        title: 'Business Introduction Videos',
        desc: 'Clear, friendly walkthroughs introducing what your company solves, who you are, and why choose you.',
        tag: 'Conversion',
        icon: CheckCircle2,
      },
    ],
  },
  editing: {
    name: 'Video Editing',
    headline: 'High-Retention Post-Production & Motion',
    icon: Scissors,
    badge: 'Pro Post-Production',
    items: [
      {
        title: 'Instagram Reel Editing',
        desc: 'Fast-paced vertical cutting with algorithmic hook retention, animated auto-captions, and trending sound design.',
        tag: '9:16 Vertical',
        icon: Scissors,
      },
      {
        title: 'YouTube Video Editing',
        desc: 'Story-driven long-form editing with pattern interrupts, B-roll layering, and retention pacing.',
        tag: '16:9 Long-Form',
        icon: Video,
      },
      {
        title: 'Shorts Editing',
        desc: 'Ultra-compressed storytelling built for YouTube Shorts with punchy zoom cuts and dynamic typography.',
        tag: 'Viral Formats',
        icon: Zap,
      },
      {
        title: 'Podcast Editing',
        desc: 'Multi-cam dynamic angle switching, vocal cleanup, silence removal, and viral micro-clip extraction.',
        tag: 'Multi-Cam',
        icon: Volume2,
      },
      {
        title: 'Cinematic Editing',
        desc: 'Narrative pacing, soundscape layering, smooth speed-ramping, and seamless scene transitions.',
        tag: 'Filmic',
        icon: Film,
      },
      {
        title: 'Color Grading',
        desc: 'Hollywood-grade DaVinci Resolve color passes: Rec.709 balancing, custom stylized LUTs, and HDR mastering.',
        tag: 'DaVinci Resolve',
        icon: Palette,
      },
      {
        title: 'Motion Graphics',
        desc: 'Custom 2D/3D kinetic typography, animated callouts, lower thirds, and UI software mockups.',
        tag: 'After Effects',
        icon: Layers,
      },
      {
        title: 'Sound Enhancement',
        desc: 'Mastered voice clarity, atmospheric background scores, impactful sound effects (SFX), and binaural mixing.',
        tag: 'Mastered Audio',
        icon: Volume2,
      },
    ],
  },
  social: {
    name: 'Social Media Content Creation',
    headline: 'Platform-Native Visual Systems',
    icon: Share2,
    badge: 'OmniChannel',
    items: [
      {
        title: 'Instagram Post Design',
        desc: 'Clean, minimalist grid layouts and premium brand visuals designed to stop the infinite scroll.',
        tag: 'Grid Aesthetic',
        icon: Palette,
      },
      {
        title: 'Carousel Design',
        desc: 'Multi-slide educational and storytelling decks engineered for high saves, shares, and dwell time.',
        tag: 'High Dwell-Time',
        icon: Layers,
      },
      {
        title: 'Story Design',
        desc: 'Interactive polls, Q&A frames, countdowns, and swipe-up creative that drives direct message engagement.',
        tag: 'Daily Reach',
        icon: Zap,
      },
      {
        title: 'Reel Creation',
        desc: 'End-to-end conceptualization, scripting, shooting, and publishing of high-performing short-form video reels.',
        tag: 'Growth Engine',
        icon: Play,
      },
      {
        title: 'Facebook Post Design',
        desc: 'Optimized link preview cards, informative image collages, and community engagement graphics.',
        tag: 'Community',
        icon: Share2,
      },
      {
        title: 'LinkedIn Content Design',
        desc: 'Executive-level PDF carousels, thought leadership graphics, and B2B infographics for corporate authority.',
        tag: 'B2B Authority',
        icon: Award,
      },
      {
        title: 'Social Media Branding',
        desc: 'Unified avatar systems, profile banners, highlight covers, and cohesive typography across all channels.',
        tag: 'Brand Cohesion',
        icon: CheckCircle2,
      },
    ],
  },
  design: {
    name: 'Creative Design',
    headline: 'High-Converting Visual Branding & Assets',
    icon: Palette,
    badge: 'Design Systems',
    items: [
      {
        title: 'Thumbnails',
        desc: 'High-contrast YouTube thumbnails composed for clarity, hierarchy, and legible mobile sizing.',
        tag: 'Click Legibility',
        icon: Eye,
      },
      {
        title: 'Banners',
        desc: 'Responsive web banners, YouTube channel headers, and digital display designs in clean vector formats.',
        tag: 'High-Res Assets',
        icon: Layers,
      },
      {
        title: 'Advertisement Creatives',
        desc: 'Structured ad variations formatted cleanly for Meta Ads and Google Display.',
        tag: 'Performance Ads',
        icon: Target,
      },
      {
        title: 'Promotional Graphics',
        desc: 'Seasonal launch flyers, product announcements, and email campaign imagery.',
        tag: 'Campaign Visuals',
        icon: Wand2,
      },
      {
        title: 'Visual Branding Assets',
        desc: 'Vector logo marks, color theory palettes, brand typography guidelines, and digital asset libraries.',
        tag: 'Design Systems',
        icon: Clapperboard,
      },
    ],
  },
};

const whyChooseUsPillars = [
  {
    icon: Target,
    title: 'Platform Optimized Content',
    desc: 'Every video and post is tailored specifically to each platform aspect ratio, pacing, and feed layout.',
    metric: '9:16 / 16:9 / 1:1',
  },
  {
    icon: Award,
    title: 'Clean Studio Craft',
    desc: '4K camera capture, controlled lighting, DaVinci Resolve grading, and clear mastered voice audio.',
    metric: '4K ProRes HDR',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround Time',
    desc: 'Organized post-production workflows so short-form drafts and revisions stay on schedule.',
    metric: '24-48h Drafts',
  },
  {
    icon: Film,
    title: 'Structured Storytelling',
    desc: 'Clear hooks in the first 3 seconds paired with focused visual pacing that holds viewer attention.',
    metric: 'Tight Pacing',
  },
  {
    icon: TrendingUp,
    title: 'Goal-Aligned Strategy',
    desc: 'Creatives planned around clear offers, readable titles, and practical calls to action.',
    metric: 'Conversion Focus',
  },
  {
    icon: Layers,
    title: 'Consistent Brand Identity',
    desc: 'A cohesive visual signature across typography, colors, motion, and tone across your channels.',
    metric: 'Unified System',
  },
];

export default function CreativeMediaShowcase() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('production');
  const [activeMockupTab, setActiveMockupTab] = useState<'reel' | 'carousel' | 'ad'>('reel');
  const [carouselSlide, setCarouselSlide] = useState(0);

  const carouselSlides = [
    {
      title: 'The Secret to 10x Brand Authority',
      subtitle: 'Swipe to see the 3-step visual framework →',
      badge: '01 / 04',
      gradient: 'from-blue-600/30 to-signal/30',
    },
    {
      title: 'Step 1: The 2-Second Visual Hook',
      subtitle: 'Why 85% of viewers scroll away and how to stop them.',
      badge: '02 / 04',
      gradient: 'from-purple-600/30 to-pink-500/30',
    },
    {
      title: 'Step 2: Micro-Pacing & Sound Design',
      subtitle: 'Syncing kinetic captions with atmospheric Foley SFX.',
      badge: '03 / 04',
      gradient: 'from-emerald-600/30 to-signal/30',
    },
    {
      title: 'Step 3: Conversion-Engineered Outro',
      subtitle: 'Guiding viewers straight to your link in bio seamlessly.',
      badge: '04 / 04',
      gradient: 'from-amber-600/30 to-rose-600/30',
    },
  ];

  const currentCategoryData = serviceCategories[activeCategory];

  return (
    <div className="w-full flex flex-col gap-20 py-8">
      {/* 1. Interactive Mockup & Live Production Visuals Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Interactive Instagram Reel / Carousel Mockup */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center min-w-0 w-full">
          {/* Mockup Format Switcher */}
          <div className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-2xl sm:rounded-full bg-bg-2 border border-hair mb-4 shadow-1 max-w-full">
            <button
              onClick={() => setActiveMockupTab('reel')}
              className={`px-3 py-2 rounded-full text-xs font-semibold transition-all min-h-[38px] ${
                activeMockupTab === 'reel'
                  ? 'bg-signal text-white font-bold shadow-[0_0_10px_rgba(59,130,246,0.35)]'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              Reel (9:16)
            </button>
            <button
              onClick={() => setActiveMockupTab('carousel')}
              className={`px-3 py-2 rounded-full text-xs font-semibold transition-all min-h-[38px] ${
                activeMockupTab === 'carousel'
                  ? 'bg-signal text-white font-bold shadow-[0_0_10px_rgba(59,130,246,0.35)]'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              Carousel (4:5)
            </button>
            <button
              onClick={() => setActiveMockupTab('ad')}
              className={`px-3 py-2 rounded-full text-xs font-semibold transition-all min-h-[38px] ${
                activeMockupTab === 'ad'
                  ? 'bg-signal text-white font-bold shadow-[0_0_10px_rgba(59,130,246,0.35)]'
                  : 'text-ink-soft hover:text-ink'
              }`}
            >
              High-CTR Ad
            </button>
          </div>

          {/* Smartphone Hardware Frame */}
          <div className="w-full max-w-[320px] rounded-[42px] border-[5px] border-white/15 bg-[#05070d] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(59,130,246,0.12)] relative overflow-hidden">
            {/* Inner Phone Screen Content */}
            <div className="w-full aspect-[9/17] rounded-[32px] overflow-hidden bg-[#090b14] relative flex flex-col justify-between pb-4 px-4 text-white select-none">
              <PhoneStatusBar className="pt-2 pb-1.5 shrink-0" />
              {activeMockupTab === 'reel' && (
                <div className="-mx-4 -mb-4 flex-1 flex flex-col min-h-0">
                  <ReelVideoPlayer />
                </div>
              )}

              {activeMockupTab === 'carousel' && (
                <div className="relative z-10 w-full h-full flex flex-col justify-between py-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-signal border-b border-hair/50 pb-2">
                    <span>SWIPE CAROUSEL</span>
                    <span>{carouselSlides[carouselSlide].badge}</span>
                  </div>

                  {/* Carousel Slide Card */}
                  <div
                    className={`w-full my-auto p-5 rounded-2xl bg-gradient-to-br ${carouselSlides[carouselSlide].gradient} border border-white/15 backdrop-blur-md flex flex-col gap-3 transition-all duration-300 shadow-2`}
                  >
                    <div className="w-8 h-8 rounded-xl bg-signal/20 border border-signal/40 flex items-center justify-center text-signal">
                      <Layers className="w-4 h-4" />
                    </div>
                    <h5 className="font-display font-bold text-sm text-white leading-snug">
                      {carouselSlides[carouselSlide].title}
                    </h5>
                    <p className="text-[11px] text-white/80 leading-relaxed">
                      {carouselSlides[carouselSlide].subtitle}
                    </p>
                  </div>

                  {/* Carousel Slide Controls */}
                  <div className="flex items-center justify-between pt-2 border-t border-hair/50">
                    <button
                      onClick={() =>
                        setCarouselSlide((prev) => (prev > 0 ? prev - 1 : carouselSlides.length - 1))
                      }
                      className="p-1.5 rounded-full bg-black/60 border border-hair text-ink-soft hover:text-ink"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex gap-1.5">
                      {carouselSlides.map((_, idx) => (
                        <span
                          key={idx}
                          className={`h-1.5 rounded-full transition-all ${
                            idx === carouselSlide ? 'w-5 bg-signal' : 'w-1.5 bg-white/20'
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={() =>
                        setCarouselSlide((prev) => (prev < carouselSlides.length - 1 ? prev + 1 : 0))
                      }
                      className="p-1.5 rounded-full bg-black/60 border border-hair text-ink-soft hover:text-ink"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {activeMockupTab === 'ad' && (
                <div className="relative z-10 w-full h-full flex flex-col justify-between py-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-signal border-b border-hair/50 pb-2">
                    <span>AD CREATIVE FORMAT</span>
                    <span className="text-emerald-400 font-bold">SAMPLE SPEC</span>
                  </div>

                  <div className="my-auto p-4 rounded-2xl bg-black/80 border border-signal/40 flex flex-col gap-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 px-2 py-0.5 rounded-bl-lg bg-signal text-bg font-bold text-[9px] font-mono">
                      4:5 / 9:16
                    </div>
                    <div className="w-full aspect-video rounded-xl bg-gradient-to-tr from-purple-900 to-indigo-800 flex items-center justify-center relative overflow-hidden">
                      <Play className="w-8 h-8 text-signal fill-signal/30" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-signal uppercase">Campaign Concept</span>
                      <h5 className="font-bold text-xs text-white">Full-Funnel Creative Production Pack</h5>
                      <p className="text-[10px] text-ink-soft mt-0.5">
                        Clear product video ads scripted, edited, and color-graded for mobile feeds.
                      </p>
                    </div>
                    <div className="w-full py-2 rounded-lg bg-signal text-bg font-bold text-xs text-center">
                      Request Creative Scope
                    </div>
                  </div>

                  <div className="text-[10px] text-center text-ink-faint font-mono">
                    Format &amp; Layout Preview
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Section Heading, Description & Quick CTAs */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-signal/15 border border-signal/30 text-xs font-mono font-semibold text-signal uppercase tracking-wider w-fit">
            <Film className="w-4 h-4" />
            <span>Creative Media & Video Production</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-tight">
            Transform Ideas Into Engaging Visual Experiences
          </h2>

          <p className="text-sm sm:text-base text-ink-soft leading-relaxed font-sans">
            At AutenTech, we create high-quality visual content that helps businesses build stronger brands, attract more customers, and stand out in the digital world. From social media creatives and professional reels to complete video production and branding content, we deliver engaging media solutions that drive results.
          </p>

          {/* Studio Format Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl glass-panel border-hair flex flex-col gap-1">
              <span className="text-xl font-mono font-bold text-signal">Rec.709</span>
              <span className="text-xs text-ink-soft">Color Grading Pipeline</span>
            </div>
            <div className="p-3.5 rounded-2xl glass-panel border-hair flex flex-col gap-1">
              <span className="text-xl font-mono font-bold text-signal">48h</span>
              <span className="text-xs text-ink-soft">Short-Form Drafts</span>
            </div>
            <div className="p-3.5 rounded-2xl glass-panel border-hair flex flex-col gap-1 col-span-2 sm:col-span-1">
              <span className="text-xl font-mono font-bold text-signal">4K UHD</span>
              <span className="text-xs text-ink-soft">Cinema Mastering</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-hair">
            <a
              href={whatsappUrl("Hi AutenTech, I'd like to discuss a Creative Media / Reel project.")}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="primary"
              className="px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 min-h-[44px] transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={gmailUrl('Creative Media Inquiry - AutenTech')}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-cta-btn px-6 py-3.5 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 min-h-[44px]"
            >
              <Mail className="w-4 h-4" />
              <span>Email via Gmail</span>
            </a>

            <Link
              href="#media-services"
              className="px-6 py-3.5 rounded-xl border border-hair hover:border-signal/50 bg-glass text-xs sm:text-sm font-semibold text-ink inline-flex items-center justify-center gap-2 transition-all min-h-[44px]"
            >
              <span>Explore All Media Services</span>
              <Sliders className="w-4 h-4 text-signal" />
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Interactive Service Categorization & Cards */}
      <div id="media-services" className="flex flex-col gap-8 scroll-mt-24 w-full min-w-0">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-4 border-b border-hair pb-4 min-w-0 w-full">
          <div className="min-w-0">
            <span className="text-xs font-mono font-bold text-signal uppercase tracking-wider">
              Comprehensive Media Capabilities
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-ink mt-1">
              {currentCategoryData.headline}
            </h3>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full lg:w-auto lg:justify-end">
            {(Object.keys(serviceCategories) as ServiceCategory[]).map((catKey) => {
              const cat = serviceCategories[catKey];
              const Icon = cat.icon;
              const isActive = activeCategory === catKey;

              return (
                <button
                  key={catKey}
                  onClick={() => setActiveCategory(catKey)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all min-h-[40px] ${
                    isActive
                      ? 'bg-signal text-white font-bold shadow-[0_0_15px_rgba(59,130,246,0.3)]'
                      : 'bg-glass border border-hair text-ink-soft hover:text-ink'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Animated Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentCategoryData.items.map((srv, idx) => {
            const ItemIcon = srv.icon;

            return (
              <div
                key={idx}
                className="group relative p-5 rounded-2xl glass-panel border border-hair hover:border-signal/50 bg-bg-2/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_20px_rgba(59,130,246,0.12)] flex flex-col justify-between overflow-hidden"
              >
                {/* Subtle Neon Corner Glow on Hover */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-signal/5 rounded-full blur-2xl group-hover:bg-signal/15 transition-all pointer-events-none" />

                <div className="flex flex-col gap-3 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-bg border border-hair group-hover:border-signal/50 text-signal shadow-1 transition-colors">
                      <ItemIcon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-ink-soft group-hover:text-signal group-hover:border-signal/30 transition-colors">
                      {srv.tag}
                    </span>
                  </div>

                  <h4 className="font-display font-semibold text-base text-ink group-hover:text-signal transition-colors">
                    {srv.title}
                  </h4>

                  <p className="text-xs text-ink-soft leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-hair/50 flex items-center justify-between text-xs relative z-10">
                  <span className="text-[11px] font-mono text-ink-faint">
                    0{idx + 1} · AutenTech Media
                  </span>
                  <a
                    href={whatsappUrl(`Hi AutenTech, I want to request ${srv.title} (Creative Media).`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-signal hover:underline inline-flex items-center gap-1 font-semibold text-[11px]"
                  >
                    <span>Request on WhatsApp</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Why Choose Us (6 Pillars) */}
      <div className="flex flex-col gap-8 p-8 sm:p-12 rounded-3xl glass-panel border border-hair bg-bg-2/60 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-80 h-80 bg-signal/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-2xl">
          <span className="text-xs font-mono font-bold text-signal uppercase tracking-wider">
            Why Choose AutenTech Media
          </span>
          <h3 className="font-display text-2xl sm:text-4xl font-bold text-ink mt-1">
            Engineered For Visual Impact & Sustainable Growth
          </h3>
          <p className="text-sm text-ink-soft mt-2 leading-relaxed">
            We don&apos;t just make pretty videos — we engineer strategic visual assets designed to capture audience dwell time, build brand equity, and turn attention into high-ticket clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {whyChooseUsPillars.map((pillar, idx) => {
            const PillarIcon = pillar.icon;

            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-bg/90 border border-hair hover:border-signal/40 flex flex-col justify-between gap-3 transition-colors duration-200 shadow-1"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <div className="p-2.5 rounded-xl bg-signal/15 text-signal border border-signal/30">
                      <PillarIcon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-semibold text-signal bg-signal/10 px-2 py-0.5 rounded-full border border-signal/20">
                      {pillar.metric}
                    </span>
                  </div>

                  <h4 className="font-display font-semibold text-sm text-ink">
                    {pillar.title}
                  </h4>

                  <p className="text-xs text-ink-soft leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="pt-6 border-t border-hair/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-signal/15 border border-signal/30 flex items-center justify-center text-signal">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <span className="font-semibold text-xs sm:text-sm text-ink block">
                Have a video shoot or social campaign in mind?
              </span>
              <span className="text-xs text-ink-soft">
                Free creative architecture & format audit with our production directors.
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl("Hi AutenTech, I have a video shoot or social campaign in mind.")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-bold shrink-0 inline-flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>WhatsApp Us</span>
            </a>
            <a
              href={gmailUrl('Video Shoot / Social Campaign Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-cta-btn px-5 py-3 text-xs font-semibold shrink-0 inline-flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Email via Gmail</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
