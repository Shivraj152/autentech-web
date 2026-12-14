'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { track } from '@/lib/analytics';
import { scrollToScene } from '@/lib/scroll';
import { Home, Layers, Briefcase, MessageCircle } from 'lucide-react';
import MegaMenu from './MegaMenu';

export default function AppTabBar() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [servicesSheetOpen, setServicesSheetOpen] = useState(false);

  const handleTabClick = (tab: 'home' | 'services' | 'work' | 'contact') => {
    track('app_tab', { tab });
    if (tab === 'services') {
      setServicesSheetOpen(true);
    } else {
      setServicesSheetOpen(false);
    }

    if (tab === 'home' && isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (tab === 'work' && isHome) {
      scrollToScene('work');
    }
  };

  return (
    <>
      {/* Services Bottom Sheet in Standalone App (§27.5) */}
      {servicesSheetOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end p-4 animate-in fade-in duration-200">
          <div className="max-h-[80vh] overflow-y-auto">
            <MegaMenu onClose={() => setServicesSheetOpen(false)} />
          </div>
          <button
            onClick={() => setServicesSheetOpen(false)}
            className="w-full mt-3 py-3 rounded-xl bg-bg-2 border border-hair text-sm font-semibold text-ink"
          >
            Close
          </button>
        </div>
      )}

      {/* Bottom App Tab Bar (4 tabs, >= 56px + safe-area) */}
      <nav
        className="app-tab-bar fixed bottom-0 left-0 right-0 z-40 bg-[#07090e]/95 backdrop-blur-2xl border-t border-hair flex items-center justify-around px-2 pt-2 pb-[max(10px,env(safe-area-inset-bottom))] shadow-3"
        aria-label="App Navigation Bar"
      >
        <Link
          href="/"
          onClick={() => handleTabClick('home')}
          className={`flex flex-col items-center justify-center gap-1 min-w-[56px] min-h-[44px] py-1 text-[11px] font-medium transition-colors ${
            isHome ? 'text-signal' : 'text-ink-soft hover:text-ink'
          }`}
          aria-current={isHome ? 'page' : undefined}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>

        <button
          onClick={() => handleTabClick('services')}
          className={`flex flex-col items-center justify-center gap-1 min-w-[56px] min-h-[44px] py-1 text-[11px] font-medium transition-colors ${
            servicesSheetOpen || pathname.startsWith('/services') ? 'text-signal' : 'text-ink-soft hover:text-ink'
          }`}
          aria-current={pathname.startsWith('/services') ? 'page' : undefined}
        >
          <Layers className="w-5 h-5" />
          <span>Services</span>
        </button>

        <Link
          href={isHome ? '#work' : '/#work'}
          onClick={() => handleTabClick('work')}
          className="flex flex-col items-center justify-center gap-1 min-w-[56px] min-h-[44px] py-1 text-[11px] font-medium text-ink-soft hover:text-ink transition-colors"
        >
          <Briefcase className="w-5 h-5" />
          <span>Work</span>
        </Link>

        <Link
          href={isHome ? '#cta' : '/#cta'}
          onClick={() => {
            track('cta_click', { location: 'app-tab-bar', label: 'Contact' });
            handleTabClick('contact');
          }}
          data-cta="primary"
          className="flex flex-col items-center justify-center gap-1 min-w-[56px] min-h-[44px] py-1 px-3 rounded-xl text-[11px] font-semibold text-signal hover:bg-signal/15 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Contact</span>
        </Link>
      </nav>
    </>
  );
}
