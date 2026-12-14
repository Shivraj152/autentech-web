'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import MegaMenu from './MegaMenu';
import ThemeToggle from './ThemeToggle';
import { copy } from '@/data/copy';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { scrollToScene } from '@/lib/scroll';
import { track } from '@/lib/analytics';
import { Menu, X, ChevronDown, Bot, Box, ZapOff } from 'lucide-react';
import { WhatsAppBrandIcon, GmailBrandIcon } from './SocialIcons';
import { openAiChat } from '@/components/chat/ChatLauncher';
import { useCapability } from '@/lib/useCapability';

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { liteMode, toggleLiteMode } = useCapability();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isHome) return;
    const sections = ['hero', 'services', 'why-autentech', 'process', 'work', 'social-showcase', 'cta'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
    );

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    };
    if (megaMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [megaMenuOpen]);

  const handleNavClick = (sceneId: string) => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
    if (isHome) {
      scrollToScene(sceneId);
    }
  };

  const handleCtaClick = () => {
    track('cta_click', { location: 'navbar', label: copy.cta.short });
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-30 flex justify-center px-2.5 sm:px-4 pointer-events-none">
      <nav
        className="w-full max-w-6xl h-14 px-3 sm:px-6 rounded-full glass-panel flex items-center justify-between gap-2 sm:gap-3 pointer-events-auto border border-hair shadow-2 relative min-w-0"
        aria-label="Main Navigation"
      >
        <div className="max-[359px]:scale-90 origin-left shrink-0">
          <Logo size="md" />
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium shrink-0">
          <div className="relative" ref={megaMenuRef}>
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className="inline-flex items-center gap-1.5 text-ink-soft hover:text-ink transition-colors py-2 focus-visible:outline-signal whitespace-nowrap"
              aria-expanded={megaMenuOpen}
              aria-haspopup="true"
            >
              Services{' '}
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  megaMenuOpen ? 'rotate-180 text-[#3B82F6]' : ''
                }`}
              />
            </button>

            {megaMenuOpen && (
              <div className="absolute top-full -left-28 sm:left-1/2 sm:-translate-x-1/2 pt-3 z-50 pointer-events-auto">
                <MegaMenu onClose={() => setMegaMenuOpen(false)} />
              </div>
            )}
          </div>

          <Link
            href={isHome ? '#work' : '/#work'}
            onClick={() => handleNavClick('work')}
            className={`transition-colors py-2 whitespace-nowrap ${
              activeSection === 'work' && isHome ? 'text-[#06B6D4] font-semibold' : 'text-ink-soft hover:text-ink'
            }`}
          >
            Portfolio
          </Link>

          <Link
            href={isHome ? '#process' : '/#process'}
            onClick={() => handleNavClick('process')}
            className={`transition-colors py-2 whitespace-nowrap ${
              activeSection === 'process' && isHome ? 'text-[#06B6D4] font-semibold' : 'text-ink-soft hover:text-ink'
            }`}
          >
            Process
          </Link>

          <Link
            href="/about"
            className={`transition-colors py-2 whitespace-nowrap ${
              pathname === '/about' ? 'text-[#06B6D4] font-semibold' : 'text-ink-soft hover:text-ink'
            }`}
          >
            About
          </Link>

          <Link
            href={isHome ? '#cta' : '/#cta'}
            onClick={() => handleNavClick('cta')}
            className={`transition-colors py-2 whitespace-nowrap ${
              activeSection === 'cta' && isHome ? 'text-[#06B6D4] font-semibold' : 'text-ink-soft hover:text-ink'
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Desktop Controls & CTA */}
        <div className="hidden md:flex items-center gap-2 lg:gap-2.5 shrink-0">
          <button
            onClick={() => openAiChat()}
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-signal/40 bg-signal/10 hover:bg-signal/20 text-cyan text-xs font-semibold tracking-wide transition-all duration-200 hover:scale-105 shadow-1 min-h-[38px] shrink-0 whitespace-nowrap"
            aria-label="Open AutenTech AI Assistant"
          >
            <Bot className="w-3.5 h-3.5 text-signal" />
            <span>AI Mode</span>
          </button>

          <ThemeToggle className="shrink-0" />

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleCtaClick}
            data-cta="primary"
            className="primary-cta-btn pl-2.5 pr-4 py-1.5 text-xs md:text-sm font-semibold inline-flex items-center justify-center gap-2 min-h-[40px] shrink-0 whitespace-nowrap"
          >
            <span className="w-6 h-6 rounded-full bg-white/95 flex items-center justify-center shrink-0">
              <WhatsAppBrandIcon className="w-5 h-5" />
            </span>
            <span>{copy.cta.short}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="lg:hidden flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            onClick={() => openAiChat()}
            type="button"
            className="md:hidden p-2 rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#06B6D4] flex items-center justify-center min-w-[38px] min-h-[38px]"
            aria-label="Open AI Assistant"
          >
            <Bot className="w-4 h-4 text-[#3B82F6]" />
          </button>

          <div className="md:hidden">
            <ThemeToggle />
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-ink hover:text-[#06B6D4] min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed top-20 left-4 right-4 p-6 bg-bg-2/95 backdrop-blur-2xl border border-hair rounded-2xl shadow-3 pointer-events-auto flex flex-col gap-3.5 animate-in fade-in slide-in-from-top-4 duration-200 z-50">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              openAiChat();
            }}
            type="button"
            className="flex items-center justify-between text-base font-semibold text-cyan py-2 border-b border-hair"
          >
            <span className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-signal" />
              <span>AI Mode Assistant</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-signal/20 text-signal font-mono">
              ACTIVE
            </span>
          </button>

          <button
            onClick={() => {
              toggleLiteMode();
              setMobileMenuOpen(false);
            }}
            type="button"
            className="flex items-center justify-between text-base font-medium text-ink hover:text-cyan py-2 border-b border-hair"
          >
            <span className="flex items-center gap-2">
              {liteMode ? (
                <Box className="w-4 h-4 text-signal" />
              ) : (
                <ZapOff className="w-4 h-4 text-ink-faint" />
              )}
              <span>{liteMode ? 'Switch to 3D Mode' : 'Switch to 2D Lite Mode'}</span>
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-bg border border-hair text-ink-soft font-mono">
              {liteMode ? '2D LITE' : '3D'}
            </span>
          </button>

          <Link
            href={isHome ? '#services' : '/#services'}
            onClick={() => handleNavClick('services')}
            className="text-base font-medium text-ink hover:text-cyan py-2 border-b border-hair"
          >
            Services
          </Link>
          <Link
            href={isHome ? '#work' : '/#work'}
            onClick={() => handleNavClick('work')}
            className="text-base font-medium text-ink hover:text-cyan py-2 border-b border-hair"
          >
            Portfolio
          </Link>
          <Link
            href={isHome ? '#process' : '/#process'}
            onClick={() => handleNavClick('process')}
            className="text-base font-medium text-ink hover:text-cyan py-2 border-b border-hair"
          >
            Our Proven Process
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-ink hover:text-cyan py-2 border-b border-hair"
          >
            About
          </Link>
          <div className="grid grid-cols-1 gap-2.5 mt-2">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleCtaClick}
              data-cta="primary"
              className="w-full py-2.5 px-4 rounded-xl bg-[#25D366] text-slate-950 text-center text-sm font-bold min-h-[48px] flex items-center justify-center gap-2.5"
            >
              <span className="w-7 h-7 rounded-lg bg-white/95 flex items-center justify-center shrink-0">
                <WhatsAppBrandIcon className="w-6 h-6" />
              </span>
              <span>{copy.cta.primary}</span>
            </a>
            <a
              href={gmailUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="primary-cta-btn w-full py-2.5 px-4 text-center text-sm font-semibold min-h-[48px] flex items-center justify-center gap-2.5"
            >
              <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shrink-0">
                <GmailBrandIcon className="w-5 h-5" />
              </span>
              <span>{copy.cta.secondary}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
