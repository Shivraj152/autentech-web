'use client';

import React, { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';
import { useCapability } from '@/lib/useCapability';
import { Box, ZapOff } from 'lucide-react';

export default function LiteToggle() {
  const { liteMode, toggleLiteMode } = useCapability();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleToggle = () => {
    const next = !liteMode;
    track('lite_mode_toggle', { on: next });
    toggleLiteMode();
  };

  return (
    <div id="lite-toggle" className="hidden md:block fixed bottom-20 left-6 z-40">
      <button
        type="button"
        onClick={handleToggle}
        className="flex items-center gap-2 px-3 py-2 rounded-full glass-panel border-hair text-xs font-mono text-ink-soft hover:text-ink hover:border-signal/40 transition-all min-h-[44px] focus-visible:outline-signal"
        aria-label={liteMode ? 'Switch to 3D Cinematic Mode' : 'Switch to 2D Lite Mode'}
        aria-pressed={liteMode}
      >
        {liteMode ? (
          <>
            <Box className="w-3.5 h-3.5 text-signal" />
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
