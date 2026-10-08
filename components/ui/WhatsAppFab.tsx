'use client';

import React from 'react';
import { whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppFab() {
  const handleClick = () => {
    track('whatsapp_click', { location: 'fab' });
  };

  return (
    <div
      id="whatsapp-fab"
      className="hidden md:block fixed bottom-6 right-6 z-40"
    >
      <a
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#25D366] text-slate-950 font-semibold text-sm shadow-2 hover:scale-105 hover:shadow-3 transition-all duration-200 focus-visible:outline-signal min-h-[44px]"
        aria-label="Chat with Lumavane on WhatsApp"
      >
        <MessageSquare className="w-5 h-5 fill-slate-950" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
