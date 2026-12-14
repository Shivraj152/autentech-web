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

  if (globalLenis && (st || element)) {
    globalLenis.scrollTo(st ? st.start : element!, {
      duration: immediate ? 0 : 1.35,
      offset: st ? 0 : -72,
      force: true,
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

    // 1. Initialise Lenis in lockstep with GSAP ticker for buttery inertial glide
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.085,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
      infinite: false,
    });

    lenisRef.current = lenis;
    globalLenis = lenis;
    (window as unknown as { __autentechLenisActive?: boolean }).__autentechLenisActive = true;

    // 2. GSAP ticker drives Lenis RAF (seconds to ms)
    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    // 3. Single source of truth for smooth scroll progression
    lenis.on('scroll', (e: { scroll: number; limit: number; velocity: number }) => {
      ScrollTrigger.update();
      if (e.limit > 0) {
        scrollStore.progress = Math.min(1, Math.max(0, e.scroll / e.limit));
      }
      scrollStore.velocity = (e.velocity || 0) * 0.05;
    });

    // 4. Instant document resize observer: updates Lenis limits whenever 2D/3D mode toggles
    let resizeTimer: NodeJS.Timeout;
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
      }, 50);
    });

    if (document.body) {
      resizeObserver.observe(document.body);
    }

    // Handle initial hash jump after refresh
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => {
        lenis.resize();
        ScrollTrigger.refresh();
        scrollToScene(hash, true);
      }, 100);
    }

    return () => {
      clearTimeout(resizeTimer);
      resizeObserver.disconnect();
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenisRef.current = null;
      globalLenis = null;
      (window as unknown as { __autentechLenisActive?: boolean }).__autentechLenisActive = false;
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
