'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Demo, DemoStep } from '@/data/types';
import { track } from '@/lib/analytics';
import { RotateCcw, CheckCircle2, MessageSquare, Calendar, UserCheck } from 'lucide-react';

interface DemoScreenProps {
  demo: Demo;
  projectId: string;
}

export default function DemoScreen({ demo, projectId }: DemoScreenProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [inView, setInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Check reduced motion (§5.6: under reduced motion shows final frame at once)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setActiveStepIndex(demo.steps.length);
      setCompleted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          setInView(true);
          track('demo_play', { project_id: projectId });
          observer.disconnect();
        }
      },
      { threshold: 0.6 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [demo.steps.length, projectId]);

  useEffect(() => {
    if (!inView || completed) return;

    const timers: NodeJS.Timeout[] = [];
    demo.steps.forEach((step, idx) => {
      const timer = setTimeout(() => {
        setActiveStepIndex(idx + 1);
        if (idx === demo.steps.length - 1) {
          setCompleted(true);
        }
      }, step.at);
      timers.push(timer);
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [inView, completed, demo.steps]);

  const handleReplay = () => {
    track('demo_replay', { project_id: projectId });
    setActiveStepIndex(0);
    setCompleted(false);
    setInView(true);
  };

  const visibleSteps = demo.steps.slice(0, activeStepIndex);

  return (
    <div
      ref={containerRef}
      className="w-full h-full p-4 flex flex-col justify-between text-ink relative select-none font-sans overflow-hidden bg-[#07090e]"
    >
      {/* Concept badge (§5.6) */}
      <div className="absolute top-2 left-2 z-20 px-2 py-0.5 rounded-full bg-signal/15 border border-signal/30 text-[10px] font-mono font-medium text-signal">
        Concept Project · sample data
      </div>

      {/* Screen contents based on screen kind */}
      <div className="flex-1 flex flex-col justify-center pt-6 pb-2 gap-2.5 overflow-y-auto">
        {demo.screen === 'chat' && (
          <div className="flex flex-col gap-2 w-full text-xs">
            {visibleSteps.map((s, i) => (
              <div
                key={i}
                className={`flex items-start gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                  s.kind === 'bubble-out' ? 'justify-end' : 'justify-start'
                }`}
              >
                {s.kind === 'bubble-in' && (
                  <div className="w-5 h-5 rounded-full bg-signal/20 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-3 h-3 text-signal" />
                  </div>
                )}
                <div
                  className={`px-3 py-2 rounded-xl max-w-[80%] leading-relaxed ${
                    s.kind === 'bubble-out'
                      ? 'bg-signal text-bg font-medium rounded-tr-none'
                      : 'bg-glass border border-hair text-ink rounded-tl-none'
                  }`}
                >
                  {s.text}
                </div>
              </div>
            ))}
          </div>
        )}

        {demo.screen === 'booking' && (
          <div className="flex flex-col gap-2 w-full text-xs">
            <div className="p-2.5 rounded-xl border border-hair bg-glass/60 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-signal" />
              <div>
                <div className="font-semibold text-ink">Online Booking Flow</div>
                <div className="text-[11px] text-ink-soft">Sample Clinic Calendar</div>
              </div>
            </div>
            {visibleSteps.map((s, i) => (
              <div
                key={i}
                className="p-2 rounded-lg bg-bg-2 border border-hair/60 text-xs flex items-center justify-between animate-in fade-in zoom-in-95 duration-200"
              >
                <span>{s.text}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-signal" />
              </div>
            ))}
          </div>
        )}

        {demo.screen === 'funnel' && (
          <div className="flex flex-col gap-2 w-full text-xs">
            <div className="p-2 rounded-lg bg-violet/20 border border-violet/40 text-violet text-[11px] font-mono">
              CRM Pipeline Simulation
            </div>
            {visibleSteps.map((s, i) => (
              <div
                key={i}
                className="p-2.5 rounded-xl bg-glass border border-hair flex items-center gap-2 animate-in fade-in slide-in-from-left-2 duration-200"
              >
                <UserCheck className="w-4 h-4 text-cyan shrink-0" />
                <span className="text-xs text-ink">{s.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer controls: Replay demo button */}
      {completed && (
        <div className="pt-2 border-t border-hair/40 flex items-center justify-between">
          <span className="text-[10px] text-ink-faint">Sequence finished</span>
          <button
            onClick={handleReplay}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-glass border border-hair hover:border-signal/50 text-[11px] text-signal transition-colors focus-visible:outline-signal"
          >
            <RotateCcw className="w-3 h-3" />
            Replay demo
          </button>
        </div>
      )}
    </div>
  );
}
