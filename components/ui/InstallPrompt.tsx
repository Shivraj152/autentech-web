'use client';

import React, { useState } from 'react';
import { useInstallPrompt } from '@/lib/pwa';
import { copy } from '@/data/copy';
import { Download, Share, X, Monitor, Check, Copy, Smartphone } from 'lucide-react';

export default function InstallPrompt() {
  const {
    isOpen,
    hasNativePrompt,
    isIOS,
    isStandalone,
    promptInstall,
    dismissPrompt,
  } = useInstallPrompt();

  const [copied, setCopied] = useState(false);

  // Never show in standalone mode
  if (!isOpen || isStandalone) {
    return null;
  }

  const handleCopyLink = () => {
    try {
      navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label="Install AutenTech Web App"
    >
      <div
        className="w-full max-w-md p-6 rounded-3xl glass-panel border border-signal/40 shadow-3 relative overflow-hidden bg-bg-2 animate-in zoom-in-95 duration-200"
      >
        {/* Top Glow Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-signal to-transparent" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-signal/15 border border-signal/30 text-signal shadow-[0_0_15px_rgba(59,130,246,0.25)]">
              <Download className="w-5 h-5 text-signal" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-ink">
                {copy.install.title}
              </h3>
              <p className="text-xs text-signal font-mono">Fast · Offline-ready · Instant access</p>
            </div>
          </div>
          <button
            onClick={dismissPrompt}
            className="p-1.5 text-ink-faint hover:text-ink focus-visible:outline-signal rounded-full hover:bg-white/5 transition-colors"
            aria-label="Close install dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content based on platform */}
        <p className="text-xs sm:text-sm text-ink-soft mb-5 leading-relaxed">
          {copy.install.body}
        </p>

        {hasNativePrompt ? (
          /* Native 1-Click Browser Install */
          <div className="flex flex-col gap-3">
            <button
              onClick={promptInstall}
              type="button"
              className="primary-cta-btn w-full py-3 px-5 text-sm font-semibold flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Install to Home Screen</span>
            </button>
            <button
              onClick={dismissPrompt}
              type="button"
              className="py-2.5 px-4 rounded-xl border border-hair text-xs font-semibold text-ink-soft hover:text-ink transition-colors"
            >
              Maybe Later
            </button>
          </div>
        ) : isIOS ? (
          /* iOS Safari Step-by-Step Instructions */
          <div className="flex flex-col gap-3">
            <div className="p-3.5 rounded-2xl bg-bg border border-hair flex flex-col gap-2.5 text-xs text-ink-soft">
              <div className="flex items-center gap-2 font-semibold text-ink">
                <Smartphone className="w-4 h-4 text-signal shrink-0" />
                <span>How to install on iPhone & iPad:</span>
              </div>
              <div className="flex items-start gap-2 pl-1">
                <span className="font-mono text-signal font-bold">1.</span>
                <span>Tap the <strong className="text-ink">Share icon</strong> (<Share className="w-3.5 h-3.5 inline text-signal mx-0.5" />) in the Safari toolbar.</span>
              </div>
              <div className="flex items-start gap-2 pl-1">
                <span className="font-mono text-signal font-bold">2.</span>
                <span>Scroll down and tap <strong className="text-ink">Add to Home Screen</strong>.</span>
              </div>
            </div>
            <button
              onClick={dismissPrompt}
              type="button"
              className="w-full py-2.5 px-4 rounded-xl bg-signal text-white font-semibold text-xs transition-opacity hover:opacity-90"
            >
              Got it!
            </button>
          </div>
        ) : (
          /* Desktop Chrome / Edge / Firefox Instructions */
          <div className="flex flex-col gap-3">
            <div className="p-3.5 rounded-2xl bg-bg border border-hair flex flex-col gap-2.5 text-xs text-ink-soft">
              <div className="flex items-center gap-2 font-semibold text-ink">
                <Monitor className="w-4 h-4 text-signal shrink-0" />
                <span>Quick Install from Browser:</span>
              </div>
              <div className="flex items-start gap-2 pl-1">
                <span className="font-mono text-signal font-bold">1.</span>
                <span>Look for the <strong className="text-ink">Install icon (⊕)</strong> on the right side of your browser address bar.</span>
              </div>
              <div className="flex items-start gap-2 pl-1">
                <span className="font-mono text-signal font-bold">2.</span>
                <span>Or click browser menu (<strong className="text-ink">⋮</strong>) &rarr; <strong className="text-ink">Install AutenTech</strong>.</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                type="button"
                className="flex-1 py-2.5 px-4 rounded-xl border border-hair hover:border-signal/50 bg-bg text-xs font-semibold text-ink hover:text-signal flex items-center justify-center gap-1.5 transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-signal" />
                    <span>Link Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Web App Link</span>
                  </>
                )}
              </button>
              <button
                onClick={dismissPrompt}
                type="button"
                className="py-2.5 px-4 rounded-xl bg-signal text-white font-semibold text-xs hover:opacity-90 transition-opacity"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
