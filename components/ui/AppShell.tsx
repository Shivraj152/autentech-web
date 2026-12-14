'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Logo from './Logo';
import AppTabBar from './AppTabBar';
import MobileActionBar from './MobileActionBar';
import { whatsappUrl } from '@/data/site';
import { ArrowLeft, MessageSquare, Sun, Moon } from 'lucide-react';
import { setHtmlTheme } from '@/lib/htmlState';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isStandalone, setIsStandalone] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const checkStandalone = () => {
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches ||
        (navigator as unknown as { standalone?: boolean }).standalone === true ||
        window.location.search.includes('debug=standalone');
      setIsStandalone(standalone);
      setIsMobile(window.innerWidth < 768);
    };

    checkStandalone();
    try {
      const saved = localStorage.getItem('autentech_theme') || localStorage.getItem('lumavane_theme');
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
      }
    } catch {}
    window.addEventListener('resize', checkStandalone);
    return () => window.removeEventListener('resize', checkStandalone);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setHtmlTheme(next);
    try {
      localStorage.setItem('autentech_theme', next);
    } catch {
      // ignore
    }
  };

  const isAppShellActive = isStandalone && isMobile;

  return (
    <div className={`w-full min-h-screen ${isAppShellActive ? 'pb-24 pt-14' : ''}`}>
      {/* Standalone Top Bar (§27.5: 48px + safe-area) */}
      {isAppShellActive && (
        <div className="fixed top-0 left-0 right-0 z-40 h-12 pt-[env(safe-area-inset-top)] bg-bg-2/95 backdrop-blur-xl border-b border-hair px-4 flex items-center justify-between shadow-2">
          {pathname === '/' ? (
            <Logo size="sm" />
          ) : (
            <button
              onClick={() => router.back()}
              className="flex items-center gap-1.5 text-xs font-semibold text-ink-soft hover:text-ink min-h-[44px] min-w-[44px]"
              aria-label="Go Back"
            >
              <ArrowLeft className="w-4 h-4 text-signal" />
              <span>Back</span>
            </button>
          )}

          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-ink-soft hover:text-ink min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-signal"
              aria-label="Toggle Dark / Light Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-signal" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[#25D366] min-h-[44px] min-w-[44px] flex items-center justify-center focus-visible:outline-signal"
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}

      {/* Main Page Children */}
      {children}

      {/* Render AppTabBar in Standalone Mode, else MobileActionBar in standard browser */}
      {isAppShellActive ? <AppTabBar /> : <MobileActionBar />}
    </div>
  );
}
