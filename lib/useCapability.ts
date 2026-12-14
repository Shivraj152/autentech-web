'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mode, MODE_CHANGE_EVENT, setHtmlMode } from './htmlState';

export function testWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

function readStoredLitePreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return (localStorage.getItem('autentech_lite_mode') ?? localStorage.getItem('lumavane_lite_mode')) === 'true';
  } catch {
    return false;
  }
}

export function useCapability() {
  // Start in 'pending' until client checks stored Lite Mode & WebGL so Lite Mode never flashes 3D.
  const [mode, setMode] = useState<Mode>('pending');
  const [liteMode, setLiteMode] = useState<boolean>(false);

  const checkCapability = useCallback(() => {
    if (typeof window === 'undefined') return;

    const storedLite = readStoredLitePreference();
    setLiteMode(storedLite);

    if (storedLite) {
      setMode('2d');
      setHtmlMode('2d');
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasWebGL = testWebGL();
    const isCapable = hasWebGL && !prefersReducedMotion;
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

    const handleModeSync = (evt: Event) => {
      const detail = (evt as CustomEvent<{ mode?: Mode }>).detail;
      const storedLite = readStoredLitePreference();
      setLiteMode(storedLite);
      if (detail?.mode === '2d' || detail?.mode === '3d') {
        setMode(detail.mode);
      }
    };

    const handleStorage = (evt: StorageEvent) => {
      if (evt.key === 'autentech_lite_mode' || evt.key === 'lumavane_lite_mode') {
        checkCapability();
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener(MODE_CHANGE_EVENT, handleModeSync);
    window.addEventListener('storage', handleStorage);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener(MODE_CHANGE_EVENT, handleModeSync);
      window.removeEventListener('storage', handleStorage);
      clearTimeout(resizeTimer);
    };
  }, [checkCapability]);

  const toggleLiteMode = useCallback(() => {
    const nextLite = !readStoredLitePreference();
    setLiteMode(nextLite);
    try {
      localStorage.setItem('autentech_lite_mode', String(nextLite));
    } catch {
      // ignore storage errors
    }

    if (nextLite) {
      setMode('2d');
      setHtmlMode('2d');
    } else {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const resolved: Mode = testWebGL() && !prefersReducedMotion ? '3d' : '2d';
      setMode(resolved);
      setHtmlMode(resolved);
    }
  }, []);

  const forceFallback2D = useCallback((reason: string) => {
    setMode('2d');
    setHtmlMode('2d');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('autentech_fallback', { detail: { reason } }));
    }
  }, []);

  return { mode, liteMode, toggleLiteMode, forceFallback2D };
}
