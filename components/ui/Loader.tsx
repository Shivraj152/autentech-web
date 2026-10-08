'use client';

import React, { useEffect, useState } from 'react';
import { useProgress } from '@react-three/drei';

interface LoaderProps {
  onComplete?: () => void;
  onTimeout?: () => void;
}

export default function Loader({ onComplete, onTimeout }: LoaderProps) {
  const { progress } = useProgress();
  const [displayProgress, setDisplayProgress] = useState(0);
  const [exited, setExited] = useState(false);

  useEffect(() => {
    // 5-second first frame timeout fallback (§23.1)
    const timeout5s = setTimeout(() => {
      if (displayProgress < 80 && onTimeout) {
        onTimeout();
      }
    }, 5000);

    // Hard 8-second maximum loader exit (§5.0)
    const timeout8s = setTimeout(() => {
      setExited(true);
      if (onComplete) onComplete();
    }, 8000);

    return () => {
      clearTimeout(timeout5s);
      clearTimeout(timeout8s);
    };
  }, [displayProgress, onComplete, onTimeout]);

  useEffect(() => {
    const target = Math.max(progress, displayProgress);
    const interval = setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setExited(true);
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        const step = (target - prev) * 0.2 + 2;
        return Math.min(100, Math.round(prev + step));
      });
    }, 40);

    return () => clearInterval(interval);
  }, [progress, displayProgress, onComplete]);

  if (exited) return null;

  return (
    <div
      className={`loader-screen fixed inset-0 z-[100] bg-bg flex flex-col items-center justify-center transition-opacity duration-600 ${
        displayProgress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-label="Loading Lumavane 3D experience"
    >
      <div className="w-48 flex flex-col items-center gap-4">
        <div className="text-4xl font-display font-bold text-signal tabular-nums">
          {displayProgress}%
        </div>
        {/* Thin lime progress line */}
        <div className="w-full h-[2px] bg-hair rounded-full overflow-hidden">
          <div
            className="h-full bg-signal transition-all duration-100 ease-out shadow-[0_0_12px_#c6ff3d]"
            style={{ width: `${displayProgress}%` }}
          />
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-ink-faint">
          Initializing Engine
        </div>
      </div>
    </div>
  );
}
