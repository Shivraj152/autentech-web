'use client';

import React, { createContext, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollStore } from './motion';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface ScrollContextValue {
  lenis: Lenis | null;
  scrollToScene: (id: string, immediate?: boolean) => void;
  stop: () => void;
  start: () => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  lenis: null,
  scrollToScene: () => {},
  stop: () => {},
  start: () => {},
});

let globalLenis: Lenis | null = null;

export function getLenis(): Lenis | null {
  return globalLenis;
}

export function scrollToScene(id: string, immediate: boolean = false) {
  if (typeof window === 'undefined') return;

  const st = ScrollTrigger.getById(id);
  const element = document.getElementById(id);

  if (globalLenis && st) {
    globalLenis.scrollTo(st.start, {
      duration: immediate ? 0 : 1.6,
      force: true,
      lock: true,
    });
  } else if (element) {
    element.scrollIntoView({
      behavior: immediate ? 'auto' : 'smooth',
      block: 'start',
    });
  }

  // Update hash safely without full reload
  if (window.history && window.history.replaceState) {
    window.history.replaceState(null, '', `#${id}`);
  }
}

export function SmoothScrollProvider({
  children,
  enabled = true,
}: {
  children: React.ReactNode;
  enabled?: boolean;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') return;

    // Check reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // 1. Initialise Lenis without autoRaf (GSAP ticker drives it per §3.1)
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
    });

    lenisRef.current = lenis;
    globalLenis = lenis;

    // 2. Lenis tells ScrollTrigger on every scroll
    lenis.on('scroll', (e: { scroll: number; limit: number; velocity: number }) => {
      ScrollTrigger.update();
      scrollStore.progress = e.limit > 0 ? e.scroll / e.limit : 0;
      scrollStore.velocity = e.velocity || 0;
    });

    // 3. GSAP ticker drives Lenis (seconds to ms)
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0); // 4. Prevent jitter

    // Global ScrollTrigger for master progress update
    const masterTrigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        scrollStore.progress = self.progress;
        scrollStore.velocity = self.getVelocity() / 1000;
      },
    });

    // Handle initial hash jump after refresh
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => {
        ScrollTrigger.refresh();
        scrollToScene(hash, true);
      }, 100);
    }

    return () => {
      gsap.ticker.remove(tickerCallback);
      masterTrigger.kill();
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenisRef.current = null;
      globalLenis = null;
    };
  }, [enabled]);

  const value: ScrollContextValue = {
    lenis: lenisRef.current,
    scrollToScene,
    stop: () => lenisRef.current?.stop(),
    start: () => lenisRef.current?.start(),
  };

  return React.createElement(ScrollContext.Provider, { value }, children);
}

export function useScroll() {
  return useContext(ScrollContext);
}
