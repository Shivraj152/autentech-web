'use client';

import { useState, useEffect } from 'react';
import { track } from './analytics';

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export function registerServiceWorker(onUpdateFound?: () => void): void {
  if (
    typeof window === 'undefined' ||
    !('serviceWorker' in navigator) ||
    process.env.NODE_ENV !== 'production' ||
    window.location.search.includes('debug=')
  ) {
    return;
  }

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                if (onUpdateFound) onUpdateFound();
              }
            });
          }
        });
      })
      .catch(() => {
        // Silent failure per §27.2
      });
  });
}

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Detect standalone mode (§27.5)
    const standaloneMatch =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true ||
      window.location.search.includes('debug=standalone');
    setIsStandalone(standaloneMatch);

    // Detect iOS Safari
    const ua = window.navigator.userAgent;
    const isApple = /iPhone|iPad|iPod/.test(ua) && !(window as unknown as { MSStream?: unknown }).MSStream;
    setIsIOS(isApple);

    // Check dismissed cooldown (30 days)
    const dismissedTime = parseInt(localStorage.getItem('lumavane_pwa_dismissed') || '0', 10);
    const isDismissed = Date.now() - dismissedTime < 30 * 24 * 60 * 60 * 1000;

    // Track visit count
    const visitCount = parseInt(localStorage.getItem('lumavane_visits') || '0', 10) + 1;
    localStorage.setItem('lumavane_visits', String(visitCount));

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      if (!isDismissed && !standaloneMatch) {
        setCanInstall(true);
        track('pwa_prompt_shown', { platform: isApple ? 'ios' : 'android' });
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Listen for scope check complete trigger
    const handleScopeComplete = () => {
      if (!standaloneMatch && !isDismissed) {
        setCanInstall(true);
      }
    };
    window.addEventListener('lumavane_scope_complete', handleScopeComplete);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('lumavane_scope_complete', handleScopeComplete);
    };
  }, []);

  const promptInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        track('pwa_prompt_accepted', { platform: isIOS ? 'ios' : 'android' });
      } else {
        track('pwa_prompt_dismissed', { platform: isIOS ? 'ios' : 'android' });
      }
      setDeferredPrompt(null);
      setCanInstall(false);
    }
  };

  const dismissPrompt = () => {
    setCanInstall(false);
    try {
      localStorage.setItem('lumavane_pwa_dismissed', String(Date.now()));
      track('pwa_prompt_dismissed', { platform: isIOS ? 'ios' : 'android' });
    } catch (e) {
      // ignore
    }
  };

  return { canInstall, isIOS, isStandalone, promptInstall, dismissPrompt };
}
