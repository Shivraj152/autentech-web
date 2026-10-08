'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { Bot, Sparkles, X } from 'lucide-react';
import { track } from '@/lib/analytics';

const ChatPanel = dynamic(() => import('./ChatPanel'), {
  ssr: false,
});

export default function ChatLauncher() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Hide on /book, print, or offline (§28.3)
    if (pathname === '/book') {
      setVisible(false);
      return;
    }

    // Timer: appears after 20s or after hero scrolled out (§28.3)
    const timer = setTimeout(() => {
      setVisible(true);
    }, 20000);

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [pathname]);

  if (!visible) return null;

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
        className="fixed bottom-6 left-6 z-40"
      >
        <button
          onClick={handleToggle}
          className="w-12 h-12 rounded-full bg-bg-2 border-2 border-signal text-signal flex items-center justify-center shadow-3 hover:scale-105 hover:bg-signal hover:text-bg transition-all duration-200 focus-visible:outline-signal"
          aria-label="Ask our AI assistant"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Bot className="w-6 h-6" />}
        </button>
      </div>

      {open && <ChatPanel onClose={() => setOpen(false)} />}
    </>
  );
}
