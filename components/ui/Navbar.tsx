'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import MegaMenu from './MegaMenu';
import { scrollToScene } from '@/lib/scroll';
import { track } from '@/lib/analytics';
import { Menu, X, ChevronDown } from 'lucide-react';
import { copy } from '@/data/copy';

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === '/';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!isHome) return;
      const sections = ['hero', 'picker', 'ai-automation', 'process', 'work', 'testimonials', 'faq', 'cta'];
      const scrollPos = window.scrollY + 200;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  // Click outside mega menu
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
    <header className="fixed top-4 left-0 right-0 z-30 flex justify-center px-4 pointer-events-none">
      <nav
        className="w-full max-w-5xl h-14 px-4 md:px-6 rounded-full glass-panel flex items-center justify-between pointer-events-auto border-hair/80 shadow-2"
        aria-label="Main Navigation"
      >
        <Logo size="md" />

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          {/* Services with Mega Menu */}
          <div className="relative" ref={megaMenuRef}>
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className="inline-flex items-center gap-1.5 text-ink-soft hover:text-ink transition-colors py-2 focus-visible:outline-signal"
              aria-expanded={megaMenuOpen}
              aria-haspopup="true"
            >
              Services <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180 text-signal' : ''}`} />
            </button>

            {megaMenuOpen && (
              <div className="absolute top-12 left-1/2 -translate-x-1/2 pt-2">
                <MegaMenu onClose={() => setMegaMenuOpen(false)} />
              </div>
            )}
          </div>

          <Link
            href={isHome ? '#process' : '/#process'}
            onClick={() => handleNavClick('process')}
            className={`transition-colors py-2 ${
              activeSection === 'process' && isHome ? 'text-signal font-semibold' : 'text-ink-soft hover:text-ink'
            }`}
          >
            How We Work
          </Link>

          <Link
            href={isHome ? '#work' : '/#work'}
            onClick={() => handleNavClick('work')}
            className={`transition-colors py-2 ${
              activeSection === 'work' && isHome ? 'text-signal font-semibold' : 'text-ink-soft hover:text-ink'
            }`}
          >
            Concept Projects
          </Link>

          <Link
            href="/about"
            className={`transition-colors py-2 ${
              pathname === '/about' ? 'text-signal font-semibold' : 'text-ink-soft hover:text-ink'
            }`}
          >
            About
          </Link>
        </div>

        {/* Primary CTA button */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/book"
            onClick={handleCtaClick}
            data-cta="primary"
            className="primary-cta-btn px-4 py-2 text-xs md:text-sm font-semibold inline-flex items-center justify-center min-h-[44px]"
          >
            {copy.cta.short}
          </Link>
        </div>

        {/* Mobile Hamburger button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-ink hover:text-signal focus-visible:outline-signal min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Slide-down Sheet */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed top-20 left-4 right-4 p-6 bg-bg-2/95 backdrop-blur-2xl border border-hair rounded-2xl shadow-3 pointer-events-auto flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <Link
            href={isHome ? '#services' : '/services/ai-automation'}
            onClick={() => {
              setMobileMenuOpen(false);
              if (isHome) scrollToScene('ai-automation');
            }}
            className="text-base font-medium text-ink hover:text-signal py-2 border-b border-hair/50"
          >
            Services & Departments
          </Link>
          <Link
            href={isHome ? '#process' : '/#process'}
            onClick={() => handleNavClick('process')}
            className="text-base font-medium text-ink hover:text-signal py-2 border-b border-hair/50"
          >
            How We Work
          </Link>
          <Link
            href={isHome ? '#work' : '/#work'}
            onClick={() => handleNavClick('work')}
            className="text-base font-medium text-ink hover:text-signal py-2 border-b border-hair/50"
          >
            Concept Projects
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="text-base font-medium text-ink hover:text-signal py-2 border-b border-hair/50"
          >
            About Us
          </Link>
          <Link
            href="/book"
            onClick={handleCtaClick}
            data-cta="primary"
            className="primary-cta-btn w-full py-3 text-center text-sm font-semibold min-h-[44px] flex items-center justify-center mt-2"
          >
            {copy.cta.primary}
          </Link>
        </div>
      )}
    </header>
  );
}
