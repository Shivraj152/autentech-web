'use client';

import React from 'react';
import { useInstallPrompt } from '@/lib/pwa';
import { copy } from '@/data/copy';
import { Download, Share, X } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function InstallPrompt() {
  const pathname = usePathname();
  const { canInstall, isIOS, isStandalone, promptInstall, dismissPrompt } = useInstallPrompt();

  // Never show on /book or in standalone mode (§27.4)
  if (!canInstall || isStandalone || pathname === '/book') {
    return null;
  }

  return (
    <div
      className="install-prompt-card fixed bottom-20 left-4 right-4 md:left-auto md:right-6 md:bottom-24 md:max-w-sm z-50 p-5 rounded-2xl glass-panel border-signal/30 shadow-3 animate-in fade-in slide-in-from-bottom-3 duration-200"
      role="dialog"
      aria-label="Install Lumavane App"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-signal/15 border border-signal/30 text-signal">
            <Download className="w-5 h-5" />
          </div>
          <h4 className="font-display font-semibold text-sm text-ink">{copy.install.title}</h4>
        </div>
        <button
          onClick={dismissPrompt}
          className="p-1 text-ink-faint hover:text-ink focus-visible:outline-signal rounded-md"
          aria-label="Dismiss installation prompt"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-ink-soft mb-4 leading-relaxed">
        {isIOS ? copy.install.iosBody : copy.install.body}
      </p>

      {isIOS ? (
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-bg-2 border border-hair text-xs text-ink-soft">
          <Share className="w-4 h-4 text-signal shrink-0" />
          <span>Tap <strong>Share</strong> in Safari menu, then tap <strong>Add to Home Screen</strong>.</span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <button
            onClick={promptInstall}
            className="flex-1 py-2.5 px-4 rounded-xl bg-signal text-bg text-xs font-semibold hover:opacity-90 transition-opacity min-h-[44px] focus-visible:outline-signal"
          >
            {copy.install.add}
          </button>
          <button
            onClick={dismissPrompt}
            className="py-2.5 px-4 rounded-xl border border-hair text-xs font-semibold text-ink-soft hover:text-ink transition-colors min-h-[44px] focus-visible:outline-signal"
          >
            {copy.install.dismiss}
          </button>
        </div>
      )}
    </div>
  );
}
