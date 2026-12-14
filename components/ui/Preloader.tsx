'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { getLenis } from '@/lib/scroll';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Multilingual "Hello" greeting list
const WORDS = [
  'Hello',        // English
  'नमस्ते',       // Hindi
  'Hola',         // Spanish
  'Bonjour',      // French
  'こんにちは',     // Japanese
  '안녕하세요',      // Korean
  'مرحبا',        // Arabic
  'Ciao',         // Italian
  'Olá',          // Portuguese
  'Hallo',        // German
  'Привет',       // Russian
  '你好',          // Chinese
  'Merhaba',      // Turkish
  'Hello',        // Final English resolve
];

// TIMING CONFIGURATION (seconds)
const TIMING = {
  wordDisplayDuration: 0.14,      // Duration each word is shown
  wordTransitionDuration: 0.05,   // Transition between words
  finalHoldDuration: 0.30,        // Pause on final English "Hello"
  exitSlideDuration: 0.80,        // Upward curtain slide-out
  exitEase: 'power4.inOut',        // Smooth exponential curve
};

export default function Preloader() {
  const [activeWord, setActiveWord] = useState(WORDS[0]);
  const [isVisible, setIsVisible] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const dotRef = useRef<HTMLSpanElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // 1. Show once per session
    const hasShown = sessionStorage.getItem('autentech_preloader_shown');
    if (hasShown) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsVisible(true);

    const finishPreloader = () => {
      sessionStorage.setItem('autentech_preloader_shown', 'true');
      setIsVisible(false);
      getLenis()?.start();
      ScrollTrigger.refresh();

      // Trigger hero entrance reveal
      gsap.fromTo(
        '.hero-headline-stagger',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
      );
    };

    // Hard fallback safety timer: never stay stuck past 3 seconds under any circumstance
    const safetyTimer = setTimeout(finishPreloader, 3000);

    // Reduced motion shortcut
    if (prefersReducedMotion) {
      clearTimeout(safetyTimer);
      setTimeout(finishPreloader, 50);
      return;
    }

    // 2. Safe font wait (max 400ms wait so it never hangs)
    const fontPromise = typeof document !== 'undefined' && document.fonts
      ? Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 400)),
        ])
      : Promise.resolve();

    fontPromise.then(() => {
      if (!containerRef.current) return;

      const tl = gsap.timeline({
        defaults: { ease: 'power2.out' },
        onComplete: () => {
          clearTimeout(safetyTimer);
          finishPreloader();
        },
      });
      timelineRef.current = tl;

      // Initial dot & text entrance
      tl.fromTo(
        dotRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.2, ease: 'back.out(2)' }
      );
      tl.fromTo(
        textRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.18 },
        '<'
      );

      // Cycle through each greeting word
      for (let i = 1; i < WORDS.length; i++) {
        tl.to(
          textRef.current,
          {
            y: -10,
            opacity: 0,
            duration: TIMING.wordTransitionDuration,
            ease: 'power2.in',
            onComplete: () => {
              setActiveWord(WORDS[i]);
            },
          },
          `+=${TIMING.wordDisplayDuration}`
        );

        tl.fromTo(
          textRef.current,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: TIMING.wordTransitionDuration,
            ease: 'power2.out',
          }
        );
      }

      // Final English hold
      tl.to({}, { duration: TIMING.finalHoldDuration });

      // Accent dot pulse
      tl.to(dotRef.current, {
        scale: 1.35,
        boxShadow: '0 0 24px #3B82F6',
        duration: 0.15,
        yoyo: true,
        repeat: 1,
      });

      // Smooth upward curtain exit
      tl.to(containerRef.current, {
        yPercent: -100,
        duration: TIMING.exitSlideDuration,
        ease: TIMING.exitEase,
      });
    });

    return () => {
      clearTimeout(safetyTimer);
      getLenis()?.start();
      ScrollTrigger.refresh();
    };
  }, []);

  // Instant skip on click
  const handleSkip = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    } else {
      setIsVisible(false);
      getLenis()?.start();
      ScrollTrigger.refresh();
    }
  };

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      onClick={handleSkip}
      className="fixed inset-0 z-[9999] pointer-events-auto flex items-center justify-center select-none cursor-pointer"
      style={{
        backgroundColor: '#050607',
        fontFamily: 'var(--font-inter), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans", sans-serif',
      }}
      aria-label="Click to skip greeting"
    >
      <div className="relative z-20 flex items-center gap-4 px-6 py-4">
        {/* Blue/Cyan Accent Dot (#3B82F6) */}
        <span
          ref={dotRef}
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] shadow-[0_0_16px_rgba(59,130,246,0.7)] shrink-0"
        />

        {/* Multilingual Text */}
        <span
          ref={textRef}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white font-sans inline-block min-w-[200px]"
        >
          {activeWord}
        </span>
      </div>
    </div>
  );
}
