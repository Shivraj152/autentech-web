'use client';

import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import CameraRig from './CameraRig';
import SignalThread from './SignalThread';
import HandoffParticles from './HandoffParticles';
import Hero3D from './Hero3D';
import NeuralNet from './NeuralNet';
import TerminalPanel from './TerminalPanel';
import ServerRack from './ServerRack';
import DataBars from './DataBars';
import LatticeGrid from './LatticeGrid';
import MediaViewport3D from './MediaViewport3D';
import CtaRing from './CtaRing';

interface SceneProps {
  onFallback?: (reason: string) => void;
}

function AdaptivePerformanceGuard({ onDropBloom }: { onDropBloom: () => void }) {
  const slowFrames = useRef(0);
  useFrame((_, delta) => {
    // If consecutive frames drop below 24fps (delta > 42ms), gracefully drop Bloom
    if (delta > 0.042) {
      slowFrames.current += 1;
      if (slowFrames.current > 12) {
        onDropBloom();
      }
    } else {
      slowFrames.current = Math.max(0, slowFrames.current - 1);
    }
  });
  return null;
}

export default function Scene({ onFallback }: SceneProps) {
  const [bloomEnabled, setBloomEnabled] = useState(true);
  const [isLight, setIsLight] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const syncTheme = () => {
      setIsLight(document.documentElement.getAttribute('data-theme') === 'light');
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  // WebGL context loss recovery (§16.3)
  useEffect(() => {
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      const timeout = setTimeout(() => {
        if (onFallback) onFallback('context_lost');
      }, 2000);

      const handleRestored = () => {
        clearTimeout(timeout);
      };

      window.addEventListener('webglcontextrestored', handleRestored, { once: true });
    };

    const canvasElem = document.querySelector('canvas');
    if (canvasElem) {
      canvasRef.current = canvasElem;
      canvasElem.addEventListener('webglcontextlost', handleContextLost);
    }

    return () => {
      if (canvasRef.current) {
        canvasRef.current.removeEventListener('webglcontextlost', handleContextLost);
      }
    };
  }, [onFallback]);

  return (
    <div
      id="webgl-scene"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={isMobileViewport ? [1, 1] : [1, 1.2]}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          stencil: false,
          depth: true,
        }}
        camera={{ position: [0, 0, 12], fov: 50, near: 0.1, far: 350 }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
        }}
      >
        <CameraRig />
        <AdaptivePerformanceGuard onDropBloom={() => setBloomEnabled(false)} />

        {isLight && <fog attach="fog" args={['#eef4fc', 36, 165]} />}

        {/* Lighting (§8.2: max 3 lights, NO shadows) */}
        <ambientLight intensity={isLight ? 0.85 : 0.4} />
        <directionalLight position={[10, 15, 10]} intensity={isLight ? 1.35 : 1.2} color="#ffffff" />
        <pointLight
          position={[0, -5, -30]}
          intensity={isLight ? 2.4 : 2.0}
          color={isLight ? '#1D4ED8' : '#3B82F6'}
          distance={45}
        />

        <Suspense fallback={null}>
          <SignalThread isLight={isLight} />
          <HandoffParticles isLight={isLight} />
          <Hero3D isLight={isLight} />
          <NeuralNet isLight={isLight} />
          <TerminalPanel />
          <ServerRack isLight={isLight} />
          <DataBars isLight={isLight} />
          <LatticeGrid isLight={isLight} />
          <MediaViewport3D isLight={isLight} />
          <CtaRing isLight={isLight} />

          {/* Optimized Postprocessing (skip heavy Bloom on mobile GPUs & light mode) */}
          {bloomEnabled && !isLight && !isMobileViewport && (
            <EffectComposer multisampling={0}>
              <Bloom
                luminanceThreshold={0.45}
                luminanceSmoothing={0.7}
                intensity={0.65}
                mipmapBlur
              />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
