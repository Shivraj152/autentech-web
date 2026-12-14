'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Service } from '@/data/types';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { CheckCircle2, Mail, MessageSquare } from 'lucide-react';

export default function ServiceCapabilitiesGrid({
  services,
  deptTitle,
}: {
  services: Service[];
  deptTitle: string;
}) {
  const searchParams = useSearchParams();
  const focusParam = searchParams.get('focus');
  const [selectedName, setSelectedName] = useState<string | null>(focusParam);

  useEffect(() => {
    if (focusParam) {
      setSelectedName(focusParam);
    }
  }, [focusParam]);

  const activeService = services.find((s) => s.name === selectedName) || null;

  return (
    <div id="what-we-help" className="flex flex-col gap-6 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <h2 className="font-display text-2xl font-bold text-ink">
          What We Can Help With
        </h2>
        <span className="text-xs text-ink-faint">
          Select any capability below to view details
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {services.map((s, idx) => {
          const isSelected = selectedName === s.name;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedName(isSelected ? null : s.name)}
              className={`text-left p-5 rounded-2xl glass-panel border transition-all flex flex-col gap-2 ${
                isSelected
                  ? 'border-signal bg-signal/10 shadow-[0_0_24px_rgba(59,130,246,0.18)]'
                  : 'border-hair hover:border-cyan/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink inline-flex items-center gap-2">
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-signal' : 'text-cyan'
                    }`}
                  />
                  <span>{s.name}</span>
                </h3>
                {isSelected && (
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-signal/20 text-signal">
                    Selected
                  </span>
                )}
              </div>
              <p className="text-xs text-ink-soft leading-relaxed">{s.description}</p>
            </button>
          );
        })}
      </div>

      {activeService && (
        <div className="p-5 rounded-2xl border border-signal/35 bg-bg-2/90 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in duration-200">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan">
              Selected Capability · {deptTitle}
            </span>
            <h3 className="font-display font-bold text-base text-ink">
              {activeService.name}
            </h3>
            <p className="text-xs text-ink-soft">{activeService.description}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={whatsappUrl(`Hi AutenTech, I want to discuss ${activeService.name} under ${deptTitle}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-slate-950" />
              <span>Discuss on WhatsApp</span>
            </a>
            <a
              href={gmailUrl(`${activeService.name} - ${deptTitle}`, `Hi AutenTech,\n\nI'd like to discuss ${activeService.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="primary-cta-btn px-4 py-2.5 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email via Gmail</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
