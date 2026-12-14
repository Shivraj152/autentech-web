'use client';

import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { setHtmlTheme, Theme } from '@/lib/htmlState';
import { track } from '@/lib/analytics';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = (localStorage.getItem('autentech_theme') as Theme) || (localStorage.getItem('lumavane_theme') as Theme) || 'dark';
      setTheme(saved);
      setHtmlTheme(saved);
    } catch {
      // ignore
    }
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    
    // Smooth 320ms transition class per §23.6
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('theme-transitioning');
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 350);
    }

    setHtmlTheme(next);
    try {
      localStorage.setItem('autentech_theme', next);
    } catch {
      // ignore
    }
    track('theme_toggle', { theme: next });
  };

  if (!mounted) {
    return (
      <div className={`w-9 h-9 rounded-full ${className}`} aria-hidden="true" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      type="button"
      className={`p-2 rounded-full border border-hair hover:border-signal/50 bg-bg-2/80 text-ink-soft hover:text-ink transition-all duration-200 flex items-center justify-center min-w-[38px] min-h-[38px] focus-visible:outline-signal shadow-1 hover:scale-105 ${className}`}
      aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      {theme === 'dark' ? (
        <Sun className="w-4 h-4 text-amber-400 animate-in spin-in-90 duration-200" />
      ) : (
        <Moon className="w-4 h-4 text-violet-500 animate-in spin-in-90 duration-200" />
      )}
    </button>
  );
}
