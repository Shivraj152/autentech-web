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

export function openInstallAppModal(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('autentech_open_install'));
  }
}

export function useInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [platform, setPlatform] = useState<'ios' | 'android' | 'desktop'>('desktop');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Ensure localhost / dev sessions never hold onto stale Service Worker chunks
    if (
      (process.env.NODE_ENV !== 'production' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1') &&
      'serviceWorker' in navigator
    ) {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => {
          regs.forEach((reg) => {
            void reg.unregister();
          });
        })
        .catch(() => {});
    }

    // Detect standalone mode (§27.5)
    const standaloneMatch =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true ||
      window.location.search.includes('debug=standalone');
    setIsStandalone(standaloneMatch);

    // Detect platform
    const ua = window.navigator.userAgent.toLowerCase();
    const isApple = /iphone|ipad|ipod/.test(ua) && !(window as unknown as { MSStream?: unknown }).MSStream;
    const isAndroid = /android/.test(ua);
    setIsIOS(isApple);
    if (isApple) setPlatform('ios');
    else if (isAndroid) setPlatform('android');
    else setPlatform('desktop');

    // Check dismissed cooldown (30 days)
    const dismissedTime = parseInt(localStorage.getItem('autentech_pwa_dismissed') || '0', 10);
    const isDismissed = Date.now() - dismissedTime < 30 * 24 * 60 * 60 * 1000;

    // Track visit count
    const visitCount = parseInt(localStorage.getItem('autentech_visits') || '0', 10) + 1;
    localStorage.setItem('autentech_visits', String(visitCount));

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setCanInstall(true);
      if (!isDismissed && !standaloneMatch) {
        setIsOpen(true);
        track('pwa_prompt_shown', { platform: isApple ? 'ios' : isAndroid ? 'android' : 'desktop' });
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    // Explicit open event (e.g. from Footer 'Install Web App' click)
    const handleOpenInstall = () => {
      setCanInstall(true);
      setIsOpen(true);
      track('pwa_manual_open', { platform: isApple ? 'ios' : isAndroid ? 'android' : 'desktop' });
    };
    window.addEventListener('autentech_open_install', handleOpenInstall);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('autentech_open_install', handleOpenInstall);
    };
  }, []);

  const promptInstall = async () => {
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          track('pwa_prompt_accepted', { platform });
          setIsOpen(false);
        } else {
          track('pwa_prompt_dismissed', { platform });
        }
      } catch {
        // ignore
      }
      setDeferredPrompt(null);
    }
  };

  const dismissPrompt = () => {
    setIsOpen(false);
    try {
      localStorage.setItem('autentech_pwa_dismissed', String(Date.now()));
      track('pwa_prompt_dismissed', { platform });
    } catch {
      // ignore
    }
  };

  return {
    canInstall,
    hasNativePrompt: Boolean(deferredPrompt),
    isOpen,
    isIOS,
    isStandalone,
    platform,
    promptInstall,
    dismissPrompt,
    openModal: () => setIsOpen(true),
  };
}
