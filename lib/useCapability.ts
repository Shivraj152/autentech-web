'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mode, setHtmlMode } from './htmlState';
import { isSlowConnection } from './net';

export function testWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch (e) {
    return false;
  }
}

export function useCapability() {
  // 'pending' on server and initial client render (§8.1)
  const [mode, setMode] = useState<Mode>('pending');
  const [liteMode, setLiteMode] = useState<boolean>(false);

  const checkCapability = useCallback(() => {
    if (typeof window === 'undefined') return;

    // Read stored lite mode
    const storedLite = localStorage.getItem('lumavane_lite_mode') === 'true';
    setLiteMode(storedLite);

    if (storedLite) {
      setMode('2d');
      setHtmlMode('2d');
      return;
    }

    const width = window.innerWidth;
    const isMobile = width < 768;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const deviceMem = navigator.deviceMemory;
    const isLowMemory = typeof deviceMem === 'number' && deviceMem < 4;
    const slowNet = isSlowConnection();
    const hasWebGL = testWebGL();

    const isCapable = !isMobile && !prefersReducedMotion && !isLowMemory && !slowNet && hasWebGL;

    const resolvedMode: Mode = isCapable ? '3d' : '2d';
    setMode(resolvedMode);
    setHtmlMode(resolvedMode);
  }, []);

  useEffect(() => {
    checkCapability();

    let resizeTimer: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(checkCapability, 200);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
    };
  }, [checkCapability]);

  const toggleLiteMode = () => {
    const newLite = !liteMode;
    setLiteMode(newLite);
    try {
      localStorage.setItem('lumavane_lite_mode', String(newLite));
    } catch (e) {
      // ignore
    }
    if (newLite) {
      setMode('2d');
      setHtmlMode('2d');
    } else {
      checkCapability();
    }
  };

  const forceFallback2D = (reason: string) => {
    setMode('2d');
    setHtmlMode('2d');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('lumavane_fallback', { detail: { reason } }));
    }
  };

  return { mode, liteMode, toggleLiteMode, forceFallback2D };
}
