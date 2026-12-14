'use client';

import React from 'react';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import { WhatsAppBrandIcon, GmailBrandIcon } from './SocialIcons';

export default function WhatsAppFab() {
  const handleWhatsAppClick = () => {
    track('whatsapp_click', { location: 'fab' });
  };

  const handleGmailClick = () => {
    track('cta_click', { location: 'fab-gmail', label: 'Gmail' });
  };

  return (
    <div
      id="whatsapp-fab"
      className="hidden md:flex items-center gap-2.5 fixed bottom-6 right-6 z-40"
    >
      <a
        href={gmailUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleGmailClick}
        className="flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-bg-2/95 backdrop-blur-md border border-hair hover:border-signal/60 text-ink font-semibold text-sm shadow-2 hover:scale-105 hover:shadow-3 transition-all duration-200 focus-visible:outline-signal min-h-[48px]"
        aria-label="Email AutenTech via Gmail"
      >
        <span className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
          <GmailBrandIcon className="w-6 h-6" />
        </span>
        <span>Gmail</span>
      </a>

      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleWhatsAppClick}
        className="flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold text-sm shadow-2 hover:scale-105 hover:shadow-3 transition-all duration-200 focus-visible:outline-signal min-h-[48px]"
        aria-label="Chat with AutenTech on WhatsApp"
      >
        <span className="w-8 h-8 rounded-full bg-white/95 flex items-center justify-center shadow-sm">
          <WhatsAppBrandIcon className="w-7 h-7" />
        </span>
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
