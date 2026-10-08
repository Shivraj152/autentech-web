'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motionConfig } from '@/data/motionConfig';
import { pointerStore, damp, motionTelemetry } from '@/lib/motion';
import { DIR_SIGN } from '@/data/cameraPath';

export default function TerminalPanel({ isVisible = true }: { isVisible?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const elapsedRef = useRef(0);
  const formedRef = useRef(false);

  // Dynamic canvas texture for typewriter terminal cycling React / Node / Python (§5.3)
  const { canvas, ctx, texture } = useMemo(() => {
    if (typeof document === 'undefined') {
      return { canvas: null, ctx: null, texture: null };
    }
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 340;
    const context = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c);
    return { canvas: c, ctx: context, texture: tex };
  }, []);

  const codeSnippets = useMemo(
    () => [
      ['// Lumavane Software Architecture', 'const app = createScalablePlatform({', '  runtime: "edge",', '  security: "hardened",', '  ai: loadInferenceEngine()', '});'],
      ['// Next.js + React 19 Fullstack', 'export default async function Page() {', '  const insights = await queryData();', '  return <Dashboard data={insights} />;', '}'],
      ['# Python AI & Automation Service', 'def deploy_agent(pipeline):', '    model = load_fine_tuned_llm()', '    return pipeline.orchestrate(model)'],
    ],
    []
  );

  const snippetIndex = useRef(0);
  const charProgress = useRef(0);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uProgress: { value: 0 },
      uTexture: { value: texture },
      uColorSignal: { value: new THREE.Color('#c6ff3d') },
    }),
    [texture]
  );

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

    // Typewriter updates on canvas texture after panel settles (§2.1 item 2)
    if (ctx && canvas && texture && formedRef.current) {
      charProgress.current += dt * 25; // type speed
      const currentSnippet = codeSnippets[snippetIndex.current];
      const allText = currentSnippet.join('\n');

      if (charProgress.current > allText.length + 30) {
        charProgress.current = 0;
        snippetIndex.current = (snippetIndex.current + 1) % codeSnippets.length;
      }

      ctx.fillStyle = '#0b0d14';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Terminal Header bar
      ctx.fillStyle = '#181b26';
      ctx.fillRect(0, 0, canvas.width, 36);
      ctx.fillStyle = '#ff5f56';
      ctx.beginPath(); ctx.arc(20, 18, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffbd2e';
      ctx.beginPath(); ctx.arc(36, 18, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#27c93f';
      ctx.beginPath(); ctx.arc(52, 18, 5, 0, Math.PI * 2); ctx.fill();

      // Code text
      ctx.font = '16px monospace';
      ctx.fillStyle = '#c6ff3d';

      const visibleChars = Math.floor(charProgress.current);
      const textToRender = allText.slice(0, visibleChars);
      const lines = textToRender.split('\n');

      lines.forEach((line, idx) => {
        ctx.fillText(line, 24, 70 + idx * 30);
      });

      // Blinking cursor
      if (Math.floor(elapsedRef.current * 3) % 2 === 0 && lines.length > 0) {
        const lastLine = lines[lines.length - 1];
        const cursorX = 24 + ctx.measureText(lastLine).width + 4;
        const cursorY = 70 + (lines.length - 1) * 30 - 14;
        ctx.fillRect(cursorX, cursorY, 8, 16);
      }

      texture.needsUpdate = true;
    }

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = elapsedRef.current;
      materialRef.current.uniforms.uProgress.value = progress;
    }

    // Cursor tilt (max 4 deg per §2.1 item 5)
    if (groupRef.current) {
      const targetRotX = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedY * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180));
      const targetRotY = pointerStore.isTouch
        ? 0
        : pointerStore.normalizedX * (motionConfig.cursor.maxTiltOtherDeg * (Math.PI / 180)) - 0.2; // slight angle

      groupRef.current.rotation.x = damp(groupRef.current.rotation.x, targetRotX, motionConfig.cursor.lambda, dt);
      groupRef.current.rotation.y = damp(groupRef.current.rotation.y, targetRotY, motionConfig.cursor.lambda, dt);
    }
  });

  return (
    <group ref={groupRef} position={[6 * DIR_SIGN, 0, -60]} visible={isVisible}>
      {/* Terminal glass panel mesh */}
      <mesh>
        <planeGeometry args={[4.8, 3.2]} />
        <shaderMaterial
          ref={materialRef}
          transparent
          uniforms={uniforms}
          vertexShader={/* glsl */ `
            uniform float uProgress;
            varying vec2 vUv;

            void main() {
              vUv = uv;
              // Unfolding spring wipe scale on Y
              vec3 transformed = position;
              transformed.y *= smoothstep(0.0, 1.0, uProgress);
              transformed.x *= smoothstep(0.0, 1.0, uProgress * 1.2);

              vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
              gl_Position = projectionMatrix * mvPosition;
            }
          `}
          fragmentShader={/* glsl */ `
            uniform sampler2D uTexture;
            uniform float uProgress;
            uniform vec3 uColorSignal;
            varying vec2 vUv;

            void main() {
              if (uProgress < 0.05) discard;

              // Soft-edged shader wipe (ink-reveal)
              float wipe = smoothstep(0.0, 0.2, uProgress - (1.0 - vUv.y) * 0.5);

              vec4 texColor = texture2D(uTexture, vUv);
              
              // Border hairline highlight
              float border = step(0.98, vUv.x) + step(vUv.x, 0.02) + step(0.98, vUv.y) + step(vUv.y, 0.02);
              vec3 finalCol = mix(texColor.rgb, uColorSignal, border * 0.5);

              gl_FragColor = vec4(finalCol, wipe * 0.95);
            }
          `}
        />
      </mesh>
    </group>
  );
}
