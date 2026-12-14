'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, scrollStore, damp, motionTelemetry } from '@/lib/motion';
import { DIR_SIGN } from '@/data/cameraPath';

export default function TerminalPanel({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  // Initialize Canvas Texture immediately with rich code and IDE UI
  const { canvas, ctx, texture } = useMemo(() => {
    if (typeof document === 'undefined') {
      return { canvas: null, ctx: null, texture: null };
    }
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 680;
    const context = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    return { canvas: c, ctx: context, texture: tex };
  }, []);

  const codeSnippets = useMemo(
    () => [
      {
        tab: 'Architecture.ts',
        lines: [
          { text: 'import { Cloud, AI, Database } from "@autentech/core";', color: '#c084fc' },
          { text: '', color: '' },
          { text: 'export async function buildScalableEngine() {', color: '#38e1ff' },
          { text: '  const platform = await Cloud.orchestrate({', color: '#f4f6fb' },
          { text: '    runtime: "Next.js 15 + React 19",', color: '#06B6D4' },
          { text: '    aiEngine: new AutonomousAgent({ model: "GPT-4o" }),', color: '#3B82F6' },
          { text: '    edgeLocations: ["Tirupati", "Global-CDN"],', color: '#fbbf24' },
          { text: '    uptimeSLA: 0.9999', color: '#38e1ff' },
          { text: '  });', color: '#f4f6fb' },
          { text: '  return platform.deployToProduction();', color: '#38e1ff' },
          { text: '}', color: '#38e1ff' },
        ],
      },
      {
        tab: 'AiPipeline.py',
        lines: [
          { text: '# AutenTech High-Speed RAG & AI Inference', color: '#94a3b8' },
          { text: 'class ProductionAiAgent:', color: '#38e1ff' },
          { text: '    def __init__(self, vector_db):', color: '#c084fc' },
          { text: '        self.db = vector_db.connect(latency_ms=12)', color: '#f4f6fb' },
          { text: '        self.llm = load_optimized_model()', color: '#f4f6fb' },
          { text: '', color: '' },
          { text: '    async def stream_response(self, user_query):', color: '#38e1ff' },
          { text: '        context = await self.db.similarity_search(user_query)', color: '#06B6D4' },
          { text: '        return self.llm.generate_stream(context)', color: '#3B82F6' },
        ],
      },
    ],
    []
  );

  const snippetIdx = useRef(0);
  const charProgress = useRef(0);
  const lastDrawTime = useRef(0);
  const lastRenderedChar = useRef(-1);

  // Pre-render initial frame so it is NEVER blank
  useMemo(() => {
    if (ctx && canvas && texture) {
      drawTerminalFrame(ctx, canvas, codeSnippets[0].tab, codeSnippets[0].lines, 500, 0);
      texture.needsUpdate = true;
    }
  }, [ctx, canvas, texture, codeSnippets]);

  function drawTerminalFrame(
    cCtx: CanvasRenderingContext2D,
    cCanvas: HTMLCanvasElement,
    tabName: string,
    lines: { text: string; color: string }[],
    visibleChars: number,
    time: number
  ) {
    // 1. Dark Frosted Background
    cCtx.fillStyle = '#080a12';
    cCtx.fillRect(0, 0, cCanvas.width, cCanvas.height);

    // 2. IDE Header Bar
    cCtx.fillStyle = '#111422';
    cCtx.fillRect(0, 0, cCanvas.width, 70);

    // Window Control Dots
    cCtx.fillStyle = '#ff5f56';
    cCtx.beginPath(); cCtx.arc(40, 35, 9, 0, Math.PI * 2); cCtx.fill();
    cCtx.fillStyle = '#ffbd2e';
    cCtx.beginPath(); cCtx.arc(70, 35, 9, 0, Math.PI * 2); cCtx.fill();
    cCtx.fillStyle = '#27c93f';
    cCtx.beginPath(); cCtx.arc(100, 35, 9, 0, Math.PI * 2); cCtx.fill();

    // Active File Tab
    cCtx.fillStyle = '#1c2136';
    cCtx.beginPath();
    cCtx.roundRect(140, 14, 240, 56, [12, 12, 0, 0]);
    cCtx.fill();

    cCtx.font = 'bold 20px "Segoe UI", sans-serif';
    cCtx.fillStyle = '#06B6D4';
    cCtx.fillText('◆ ' + tabName, 165, 48);

    // Status chip
    cCtx.fillStyle = 'rgba(59,130,246,0.18)';
    cCtx.beginPath();
    cCtx.roundRect(cCanvas.width - 220, 18, 180, 34, 17);
    cCtx.fill();
    cCtx.font = 'bold 15px monospace';
    cCtx.fillStyle = '#3B82F6';
    cCtx.fillText('● COMPILING (0 error)', cCanvas.width - 205, 41);

    // 3. Line Numbers Bar & Code Text
    cCtx.fillStyle = '#0c0f1a';
    cCtx.fillRect(0, 70, 75, cCanvas.height - 70);

    let charCount = 0;
    const startY = 120;
    const lineHeight = 46;

    lines.forEach((lineObj, idx) => {
      const y = startY + idx * lineHeight;

      // Line number
      cCtx.font = '20px monospace';
      cCtx.fillStyle = '#475569';
      cCtx.fillText(String(idx + 1).padStart(2, '0'), 25, y);

      // Line content typing
      if (charCount < visibleChars) {
        const remainingChars = visibleChars - charCount;
        const lineTextToRender = lineObj.text.slice(0, remainingChars);

        cCtx.font = '22px "JetBrains Mono", Consolas, monospace';
        cCtx.fillStyle = lineObj.color || '#f4f6fb';
        cCtx.fillText(lineTextToRender, 100, y);

        // Blinking Cursor on active line
        if (remainingChars <= lineObj.text.length && remainingChars > 0 && Math.floor(time * 3) % 2 === 0) {
          const textWidth = cCtx.measureText(lineTextToRender).width;
          cCtx.fillStyle = '#3B82F6';
          cCtx.fillRect(104 + textWidth, y - 22, 12, 28);
        }
      }
      charCount += lineObj.text.length + 1;
    });

    // 4. Subtle Outer Neon Hairline Border
    cCtx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
    cCtx.lineWidth = 3;
    cCtx.strokeRect(1, 1, cCanvas.width - 2, cCanvas.height - 2);
  }

  useFrame((state, delta) => {
    if (!isVisible) return;
    const dt = Math.min(delta, 0.1);
    elapsedRef.current += dt;

    const powerOnDuration = motionConfig.powerOnDurations.terminalPanel;
    const progress = Math.min(1, elapsedRef.current / powerOnDuration);

    if (progress >= 1.0 && !formedRef.current) {
      formedRef.current = true;
      motionTelemetry.sceneFormedState['software-engineering'] = true;
    }
    motionTelemetry.scenePowerOnElapsed['software-engineering'] = elapsedRef.current;

    // Typewriter updates - throttled to prevent GPU memory bus stalls
    if (ctx && canvas && texture) {
      charProgress.current += dt * 35;
      const current = codeSnippets[snippetIdx.current];
      const totalChars = current.lines.reduce((sum, l) => sum + l.text.length + 1, 0);

      if (charProgress.current > totalChars + 40) {
        charProgress.current = 0;
        snippetIdx.current = (snippetIdx.current + 1) % codeSnippets.length;
      }

      const currentCharCount = Math.floor(charProgress.current);
      lastDrawTime.current += dt;

      // Distance from software-engineering scene (~0.28 global scroll progress)
      const distFromScene = Math.abs(scrollStore.progress - 0.28);
      const throttleInterval = distFromScene > 0.35 ? 0.3 : 0.045; // ~22fps near scene, ~3fps when far away

      if (lastDrawTime.current >= throttleInterval && (currentCharCount !== lastRenderedChar.current || lastDrawTime.current >= 0.2)) {
        lastDrawTime.current = 0;
        lastRenderedChar.current = currentCharCount;
        drawTerminalFrame(ctx, canvas, current.tab, current.lines, currentCharCount, elapsedRef.current);
        texture.needsUpdate = true;
      }
    }

    // Smooth cursor tilt
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? -0.2
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180)) - 0.2;

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotY, motionConfig.cursor.lambda, dt);
    }
  });

  return (
    <group ref={groupRef} position={[6 * DIR_SIGN, 0, -60]} visible={isVisible}>
      {/* 3D Glass IDE Terminal Display Panel */}
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[5.2, 3.4]} />
        <meshBasicMaterial
          map={texture || undefined}
          transparent
          opacity={0.98}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Outer Floating Backglow Frame */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[5.35, 3.55]} />
        <meshBasicMaterial
          color="#3B82F6"
          transparent
          opacity={0.12}
        />
      </mesh>
    </group>
  );
}
