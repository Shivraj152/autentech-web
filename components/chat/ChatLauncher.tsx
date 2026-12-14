'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Bot, X } from 'lucide-react';
import { track } from '@/lib/analytics';

const ChatPanel = dynamic(() => import('./ChatPanel'), {
  ssr: false,
});

export function openAiChat() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open_autentech_chat'));
  }
}

export default function ChatLauncher() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpenEvent = () => {
      setOpen(true);
      track('chat_open', { location: 'global_event' });
    };

    window.addEventListener('open_autentech_chat', handleOpenEvent);
    return () => window.removeEventListener('open_autentech_chat', handleOpenEvent);
  }, []);

  const handleToggle = () => {
    const next = !open;
    setOpen(next);
    if (next) {
      track('chat_open', { location: 'launcher' });
    }
  };

  return (
    <>
      <div
        id="chat-launcher"
        className="hidden md:flex fixed bottom-6 left-6 z-40 items-center"
      >
        <button
          onClick={handleToggle}
          className="group flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-bg-2/95 backdrop-blur-xl border-2 border-signal/70 text-ink shadow-3 hover:scale-105 hover:border-signal transition-all duration-200 focus-visible:outline-signal min-h-[44px]"
          aria-label="Open AutenTech AI Assistant"
          aria-expanded={open}
        >
          <div className="w-7 h-7 rounded-full bg-signal/20 text-signal flex items-center justify-center shrink-0 group-hover:bg-signal group-hover:text-bg transition-colors">
            {open ? <X className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
          </div>
          <span className="text-xs font-semibold tracking-wide text-ink flex items-center gap-1.5 pr-1">
            <span>AI Assistant</span>
            <span className="inline-block w-2 h-2 rounded-full bg-signal animate-pulse" />
          </span>
        </button>
      </div>

      {open && <ChatPanel onClose={() => setOpen(false)} />}
    </>
  );
}
