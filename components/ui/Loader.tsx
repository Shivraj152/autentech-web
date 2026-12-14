'use client';

import { useEffect } from 'react';
import { useProgress } from '@react-three/drei';

interface LoaderProps {
  onComplete?: () => void;
  onTimeout?: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const { progress } = useProgress();

  useEffect(() => {
    if (progress >= 100 && onComplete) {
      onComplete();
    }
  }, [progress, onComplete]);

  // Preloader is handled globally by Preloader.tsx
  return null;
}
