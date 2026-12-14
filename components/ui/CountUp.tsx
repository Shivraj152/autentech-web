'use client';

import React, { useState, useEffect, useRef } from 'react';

interface CountUpProps {
  value: number;
  suffix?: string;
  durationMs?: number;
}

export default function CountUp({ value, suffix = '', durationMs = 1200 }: CountUpProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const containerRef = useRef<HTMLSpanElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }

    const startAnimation = () => {
      const startTime = performance.now();
      const update = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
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

  return (
    <span ref={containerRef} className="font-display font-bold tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
}
