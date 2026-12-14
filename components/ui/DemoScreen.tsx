'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Demo } from '@/data/types';
import { track } from '@/lib/analytics';
import {
  RotateCcw,
  CheckCircle2,
  MessageSquare,
  UserCheck,
  BarChart2,
  Clock,
  ArrowUpRight,
  TrendingUp,
} from 'lucide-react';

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
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setActiveStepIndex(demo.steps.length);
      setCompleted(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          setInView(true);
          track('demo_play', { project_id: projectId });
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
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
      className="w-full h-full p-4 flex flex-col justify-between text-white relative select-none font-sans overflow-hidden bg-[#07090e]"
    >
      {/* Permanent, prominent Concept badge (§5.6) */}
      <div className="flex items-center justify-between pb-2 border-b border-white/10 shrink-0">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#3B82F6]/20 border border-[#3B82F6]/40 text-[10px] font-mono font-bold text-[#60A5FA]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-pulse" />
          <span>Concept, not client work</span>
        </div>
        <span className="text-[10px] font-mono text-slate-400">
          Sample simulation
        </span>
      </div>

      {/* Screen mock contents based on screen kind */}
      <div className="flex-1 flex flex-col justify-center py-2.5 gap-2 overflow-y-auto">
        {/* 1. Mobile App Screen / Chat Flow */}
        {demo.screen === 'chat' && (
          <div className="flex flex-col gap-2.5 w-full text-xs">
            <div className="flex items-center justify-between p-2 rounded-xl bg-[#111827] border border-white/10 text-[11px] text-slate-200">
              <span className="flex items-center gap-1.5 font-medium">
                <MessageSquare className="w-3.5 h-3.5 text-[#3B82F6]" />
                WhatsApp Lead Bot
              </span>
              <span className="text-[9px] font-mono text-[#06B6D4]">ONLINE</span>
            </div>

            {visibleSteps.map((s, i) => (
              <div
                key={i}
                className={`flex items-start gap-1.5 animate-in fade-in slide-in-from-bottom-2 duration-300 ${
                  s.kind === 'bubble-out' ? 'justify-end' : 'justify-start'
                }`}
              >
                {s.kind === 'bubble-in' && (
                  <div className="w-5 h-5 rounded-full bg-[#3B82F6]/20 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-3 h-3 text-[#60A5FA]" />
                  </div>
                )}
                <div
                  className={`px-3 py-2 rounded-xl max-w-[85%] leading-relaxed ${
                    s.kind === 'bubble-out'
                      ? 'bg-[#3B82F6] text-white font-semibold rounded-tr-none'
                      : 'bg-[#111827] border border-white/10 text-slate-100 rounded-tl-none'
                  }`}
                >
                  {s.text}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 2. Dashboard Mock View */}
        {(demo.screen === 'dashboard' || demo.screen === 'booking') && (
          <div className="flex flex-col gap-2.5 w-full text-xs">
            {/* Header with KPI cards */}
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2.5 rounded-xl bg-[#111827] border border-white/10 flex flex-col gap-0.5">
                <span className="text-[10px] font-mono text-slate-400">Bookings (Demo)</span>
                <span className="font-display font-bold text-base text-white flex items-center gap-1">
                  24 <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" />
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-[#111827] border border-white/10 flex flex-col gap-0.5">
                <span className="text-[10px] font-mono text-slate-400">Avg Reply Time</span>
                <span className="font-display font-bold text-base text-[#06B6D4] flex items-center gap-1">
                  &lt; 2m <Clock className="w-3 h-3 text-[#06B6D4]" />
                </span>
              </div>
            </div>

            {/* Inline SVG Mini Trend Chart */}
            <div className="p-2.5 rounded-xl bg-[#111827]/90 border border-white/10 flex flex-col gap-1.5">
              <span className="text-[10px] font-mono text-slate-400 flex items-center justify-between">
                <span>Weekly Volume (Placeholder)</span>
                <span className="text-[#06B6D4] font-semibold">Live Feed</span>
              </span>
              <svg className="w-full h-10 overflow-visible" viewBox="0 0 200 40">
                <polyline
                  fill="none"
                  stroke="#3B82F6"
                  strokeWidth="2"
                  points="0,32 30,28 65,16 100,22 135,10 170,14 200,4"
                />
                <circle cx="200" cy="4" r="3" fill="#06B6D4" />
              </svg>
            </div>

            {/* Step-by-step queue updates */}
            {visibleSteps.map((s, i) => (
              <div
                key={i}
                className="p-2 rounded-lg bg-[#111827] border border-white/10 text-xs flex items-center justify-between animate-in fade-in zoom-in-95 duration-200"
              >
                <span className="text-slate-200 truncate">{s.text}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
              </div>
            ))}
          </div>
        )}

        {/* 3. CRM View */}
        {(demo.screen === 'crm' || demo.screen === 'funnel') && (
          <div className="flex flex-col gap-2 w-full text-xs">
            <div className="p-2 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-[11px] font-mono flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5" />
                Admission Funnel CRM
              </span>
              <span className="text-[9px] px-1.5 py-0.2 rounded bg-indigo-500/25 font-bold">STAGE 02</span>
            </div>

            {/* CRM Pipeline Columns */}
            <div className="grid grid-cols-3 gap-1.5 py-1">
              <div className="p-1.5 rounded-lg bg-[#111827] border border-white/10 text-center">
                <div className="text-[9px] text-slate-400 font-mono">New Lead</div>
                <div className="text-xs font-bold text-white">08</div>
              </div>
              <div className="p-1.5 rounded-lg bg-[#111827] border border-[#3B82F6]/40 text-center">
                <div className="text-[9px] text-[#60A5FA] font-mono">Counseling</div>
                <div className="text-xs font-bold text-[#60A5FA]">05</div>
              </div>
              <div className="p-1.5 rounded-lg bg-[#111827] border border-white/10 text-center">
                <div className="text-[9px] text-slate-400 font-mono">Enrolled</div>
                <div className="text-xs font-bold text-white">12</div>
              </div>
            </div>

            {visibleSteps.map((s, i) => (
              <div
                key={i}
                className="p-2 rounded-xl bg-[#111827] border border-white/10 flex items-center gap-2 animate-in fade-in slide-in-from-left-2 duration-200"
              >
                <UserCheck className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
                <span className="text-xs text-slate-100 truncate">{s.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* 4. Analytics View */}
        {demo.screen === 'analytics' && (
          <div className="flex flex-col gap-2 w-full text-xs">
            <div className="p-2 rounded-xl bg-[#06B6D4]/20 border border-[#06B6D4]/30 text-[#22D3EE] text-[11px] font-mono flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <BarChart2 className="w-3.5 h-3.5" />
                Analytics & Retention
              </span>
              <span className="text-[9px] text-[#60A5FA] font-bold">HEALTHY</span>
            </div>

            {/* Inline SVG Bar Chart */}
            <div className="p-2.5 rounded-xl bg-[#111827] border border-white/10 flex flex-col gap-1.5">
              <div className="flex justify-between text-[10px] font-mono text-slate-400">
                <span>Inquiry Channels (Sample Data)</span>
                <span className="text-[#06B6D4]">Total: 100%</span>
              </div>
              <div className="flex items-end justify-between h-14 pt-2 px-3 gap-3 border-b border-white/10">
                <div className="w-6 bg-[#3B82F6]/80 rounded-t h-[80%]" title="WhatsApp: 45%" />
                <div className="w-6 bg-[#06B6D4]/80 rounded-t h-[60%]" title="Website: 35%" />
                <div className="w-6 bg-indigo-500/80 rounded-t h-[40%]" title="Ad Funnel: 20%" />
              </div>
              <div className="flex justify-between text-[9px] font-mono text-slate-400 px-1">
                <span>WhatsApp</span>
                <span>Web App</span>
                <span>Ad Leads</span>
              </div>
            </div>

            {visibleSteps.map((s, i) => (
              <div
                key={i}
                className="p-2 rounded-xl bg-[#111827] border border-white/10 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-200"
              >
                <TrendingUp className="w-3.5 h-3.5 text-[#3B82F6] shrink-0" />
                <span className="text-xs text-slate-100 truncate">{s.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer controls: Replay demo button */}
      {completed && (
        <div className="pt-2 border-t border-white/10 flex items-center justify-between shrink-0">
          <span className="text-[10px] font-mono text-slate-400">Demo completed</span>
          <button
            onClick={handleReplay}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#111827] border border-white/15 hover:border-[#3B82F6]/60 text-[11px] font-semibold text-[#60A5FA] transition-colors focus-visible:outline-signal"
          >
            <RotateCcw className="w-3 h-3" />
            Replay demo
          </button>
        </div>
      )}
    </div>
  );
}
