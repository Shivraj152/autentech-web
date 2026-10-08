'use client';

import React, { useState, useEffect, useRef } from 'react';

interface CountUpProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

export default function CountUp({ value, suffix = '', durationMs = 1200 }: CountUpProps) {
  // Server renders final value (§5.7: no hydration mismatch)
  const [displayValue, setDisplayValue] = useState(value);
  const containerRef = useRef<HTMLSpanElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    // Reduced motion check (§5.7: show final value at once)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6 && !animatedRef.current) {
          animatedRef.current = true;
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [value, durationMs]);

  const startAnimation = () => {
    const startTime = performance.now();
    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Ease-out cubic curve (§4.3: --ease-out)
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(value * easeProgress);

      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(update);
  };

  const finalString = `${value}${suffix}`;

  return (
    <span
      ref={containerRef}
      className="tabular-nums font-display font-bold"
      aria-label={finalString}
    >
      {displayValue}
      {suffix}
    </span>
  );
}
