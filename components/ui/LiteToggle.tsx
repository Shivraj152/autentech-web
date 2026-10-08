'use client';

import React, { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';
import { Sparkles, ZapOff } from 'lucide-react';
import { setHtmlMode } from '@/lib/htmlState';

export default function LiteToggle() {
  const [isLite, setIsLite] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem('lumavane_lite_mode') === 'true';
    setIsLite(stored);
  }, []);

  if (!mounted) return null;

  const toggle = () => {
    const next = !isLite;
    setIsLite(next);
    try {
      localStorage.setItem('lumavane_lite_mode', String(next));
    } catch (e) {
      // ignore
    }
    track('lite_mode_toggle', { on: next });
    setHtmlMode(next ? '2d' : '3d');
    window.location.reload();
  };

  return (
    <div id="lite-toggle" className="hidden md:block fixed bottom-6 left-6 z-40">
      <button
        onClick={toggle}
        className="flex items-center gap-2 px-3 py-2 rounded-full glass-panel border-hair text-xs font-mono text-ink-soft hover:text-ink hover:border-signal/40 transition-all min-h-[44px] focus-visible:outline-signal"
        aria-label={isLite ? 'Switch to 3D Cinematic Mode' : 'Switch to 2D Lite Mode'}
      >
        {isLite ? (
          <>
            <Sparkles className="w-3.5 h-3.5 text-signal" />
            <span>3D Mode</span>
          </>
        ) : (
          <>
            <ZapOff className="w-3.5 h-3.5 text-ink-faint" />
            <span>Lite Mode</span>
          </>
        )}
      </button>
    </div>
  );
}
