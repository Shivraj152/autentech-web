'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { copy } from '@/data/copy';
import { whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import { MessageSquare, ArrowRight } from 'lucide-react';

export default function MobileActionBar() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Hide on /book route (§22.2)
    if (pathname === '/book') {
      setVisible(false);
      return;
    }

    const handleScroll = () => {
      // Appear after hero section scrolled (scrollY > 300)
      setVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      className="mobile-action-bar md:hidden fixed bottom-0 left-0 right-0 z-30 p-3 bg-bg-2/95 backdrop-blur-xl border-t border-hair flex items-center gap-2.5 pb-[max(12px,env(safe-area-inset-bottom))] shadow-3 animate-in slide-in-from-bottom-2 duration-200"
    >
      <Link
        href="/book"
        data-cta="primary"
        onClick={() => track('cta_click', { location: 'mobile-action-bar', label: copy.cta.short })}
        className="primary-cta-btn flex-1 py-3 px-4 text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[44px]"
      >
        <span>{copy.cta.short}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>

      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('whatsapp_click', { location: 'mobile-action-bar' })}
        className="p-3 rounded-xl bg-[#25D366] text-slate-950 flex items-center justify-center shrink-0 min-w-[44px] min-h-[44px] focus-visible:outline-signal"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-slate-950" />
      </a>
    </div>
  );
}
