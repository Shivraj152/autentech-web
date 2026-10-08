'use client';

import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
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
import CtaRing from './CtaRing';
import { scrollStore } from '@/lib/motion';

interface SceneProps {
  onFallback?: (reason: string) => void;
}

export default function Scene({ onFallback }: SceneProps) {
  const [bloomEnabled, setBloomEnabled] = useState(true);
  const [dpr, setDpr] = useState<number>(1.5);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      <Canvas
        dpr={dpr}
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

        {/* Lighting (§8.2: max 3 lights, NO shadows) */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 15, 10]} intensity={1.2} color="#ffffff" />
        <pointLight position={[0, -5, -30]} intensity={2.0} color="#7b5cff" distance={40} />

        <Suspense fallback={null}>
          <SignalThread />
          <HandoffParticles />
          <Hero3D />
          <NeuralNet />
          <TerminalPanel />
          <ServerRack />
          <DataBars />
          <LatticeGrid />
          <CtaRing />

          {/* Postprocessing (§8.2: 1 EffectComposer, Bloom only, multisampling=0) */}
          {bloomEnabled && (
            <EffectComposer multisampling={0}>
              <Bloom
                luminanceThreshold={0.25}
                luminanceSmoothing={0.9}
                intensity={1.1}
                mipmapBlur
              />
            </EffectComposer>
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
