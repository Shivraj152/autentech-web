'use client';

import React, { useState, useEffect } from 'react';
import { copy } from '@/data/copy';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import { WhatsAppBrandIcon, GmailBrandIcon } from './SocialIcons';

export default function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appear after hero section scrolled (scrollY > 300)
      setVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="mobile-action-bar md:hidden fixed bottom-0 left-0 right-0 z-30 p-3 bg-bg-2/95 backdrop-blur-xl border-t border-hair flex items-center gap-2.5 pb-[max(12px,env(safe-area-inset-bottom))] shadow-3 animate-in slide-in-from-bottom-2 duration-200"
    >
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="primary"
        onClick={() => track('whatsapp_click', { location: 'mobile-action-bar' })}
        className="flex-1 py-2.5 px-3 rounded-xl bg-[#25D366] text-slate-950 text-xs font-bold flex items-center justify-center gap-2 min-h-[46px] focus-visible:outline-signal"
      >
        <span className="w-6 h-6 rounded-md bg-white/95 flex items-center justify-center shrink-0">
          <WhatsAppBrandIcon className="w-5 h-5" />
        </span>
        <span>{copy.cta.primary}</span>
      </a>

      <a
        href={gmailUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track('cta_click', { location: 'mobile-action-bar-gmail', label: copy.cta.secondary })}
        className="primary-cta-btn px-3.5 py-2.5 text-xs font-semibold flex items-center justify-center gap-2 shrink-0 min-h-[46px]"
        aria-label="Email via Gmail"
      >
        <span className="w-6 h-6 rounded-md bg-white flex items-center justify-center shrink-0">
          <GmailBrandIcon className="w-5 h-5" />
        </span>
        <span>Gmail</span>
      </a>
    </div>
  );
}
