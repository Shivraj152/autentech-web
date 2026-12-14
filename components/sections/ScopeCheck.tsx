'use client';

import React, { useState } from 'react';
import { copy } from '@/data/copy';
import { gmailUrl, whatsappUrl } from '@/data/site';
import { track } from '@/lib/analytics';
import {
  DEPARTMENTS,
  DEPARTMENT_LABELS,
  PROJECT_SIZES,
  PROJECT_SIZE_LABELS,
  TIMELINES,
  TIMELINE_LABELS,
} from '@/data/formOptions';
import { Compass, ArrowRight, RotateCcw, MessageCircle, Mail } from 'lucide-react';

export default function ScopeCheck() {
  const [step, setStep] = useState(1);
  const [department, setDepartment] = useState<typeof DEPARTMENTS[number]>('software-engineering');
  const [size, setSize] = useState<typeof PROJECT_SIZES[number]>('growing');
  const [timeline, setTimeline] = useState<typeof TIMELINES[number]>('1-3-months');
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    if (!started) {
      setStarted(true);
      track('scope_check_start');
    }
  };

  const handleStep1 = (dept: typeof DEPARTMENTS[number]) => {
    handleStart();
    setDepartment(dept);
    track('scope_check_step', { step: 1, value: dept });
    setStep(2);
  };

  const handleStep2 = (s: typeof PROJECT_SIZES[number]) => {
    setSize(s);
    track('scope_check_step', { step: 2, value: s });
    setStep(3);
  };

  const handleStep3 = (t: typeof TIMELINES[number]) => {
    setTimeline(t);
    track('scope_check_step', { step: 3, value: t });
    track('scope_check_complete', { department, size, timeline: t });
    // Trigger PWA install trigger event (§27.4)
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('autentech_scope_complete'));
    }
    setStep(4);
  };

  const reset = () => {
    setStep(1);
  };

  // Compose result text (§13)
  const starterText =
    copy.scopeCheck.starters[department] || copy.scopeCheck.starters['not-sure'];
  const scopeText = copy.scopeCheck.scopes[size] || copy.scopeCheck.scopes.growing;
  const timelineText =
    copy.scopeCheck.timelines[timeline] || copy.scopeCheck.timelines['1-3-months'];
  const composedResult = `${starterText} ${scopeText} ${timelineText}`;

  return (
    <div
      id="scope-check"
      className="w-full max-w-3xl mx-auto mb-16 p-6 sm:p-8 rounded-3xl glass-panel border-hair shadow-2 flex flex-col gap-6"
    >
      <div className="flex items-center justify-between border-b border-hair/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-signal/15 text-signal">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-ink">
              {copy.scopeCheck.heading}
            </h3>
            <p className="text-xs text-ink-soft">{copy.scopeCheck.sub}</p>
          </div>
        </div>
        {step > 1 && (
          <button
            onClick={reset}
            className="inline-flex items-center gap-1 text-xs text-ink-faint hover:text-signal transition-colors focus-visible:outline-signal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Step 1: Department */}
      {step === 1 && (
        <div className="flex flex-col gap-4 animate-in fade-in duration-200">
          <span className="text-xs font-mono font-semibold text-signal uppercase">
            Step 1 of 3: {copy.scopeCheck.q1}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                onClick={() => handleStep1(dept)}
                className="p-3.5 rounded-xl text-left border border-hair bg-bg-2/60 hover:border-signal/50 hover:bg-glass text-xs font-semibold text-ink transition-all flex items-center justify-between min-h-[44px] focus-visible:outline-signal"
              >
                <span>{DEPARTMENT_LABELS[dept]}</span>
                <ArrowRight className="w-4 h-4 text-signal/40" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Project Size */}
      {step === 2 && (
        <div className="flex flex-col gap-4 animate-in fade-in duration-200">
          <span className="text-xs font-mono font-semibold text-signal uppercase">
            Step 2 of 3: {copy.scopeCheck.q2}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {PROJECT_SIZES.map((s) => (
              <button
                key={s}
                onClick={() => handleStep2(s)}
                className="p-4 rounded-xl text-left border border-hair bg-bg-2/60 hover:border-signal/50 hover:bg-glass text-xs font-semibold text-ink transition-all flex flex-col justify-between gap-4 min-h-[80px] focus-visible:outline-signal"
              >
                <span>{PROJECT_SIZE_LABELS[s]}</span>
                <ArrowRight className="w-4 h-4 text-signal/40" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Timeline */}
      {step === 3 && (
        <div className="flex flex-col gap-4 animate-in fade-in duration-200">
          <span className="text-xs font-mono font-semibold text-signal uppercase">
            Step 3 of 3: {copy.scopeCheck.q3}
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {TIMELINES.map((t) => (
              <button
                key={t}
                onClick={() => handleStep3(t)}
                className="p-3.5 rounded-xl text-left border border-hair bg-bg-2/60 hover:border-signal/50 hover:bg-glass text-xs font-semibold text-ink transition-all flex items-center justify-between min-h-[44px] focus-visible:outline-signal"
              >
                <span>{TIMELINE_LABELS[t]}</span>
                <ArrowRight className="w-4 h-4 text-signal/40" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 4: Composed Result */}
      {step === 4 && (
        <div className="flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-200">
          <div>
            <span className="text-xs font-mono font-bold text-signal uppercase tracking-wider">
              {copy.scopeCheck.resultHeading}
            </span>
            <p className="text-sm text-ink leading-relaxed mt-2 p-4 rounded-2xl bg-bg-2 border border-hair/60">
              {composedResult}
            </p>
          </div>

          <p className="text-[11px] text-ink-faint italic">
            {copy.scopeCheck.disclaimer}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              onClick={reset}
              className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-hair text-xs font-semibold text-ink-soft hover:text-ink min-h-[44px]"
            >
              Change answers
            </button>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
              <a
                href={whatsappUrl(
                  `Hi AutenTech, here is my project scope:\n• Service: ${DEPARTMENT_LABELS[department]}\n• Scope: ${PROJECT_SIZE_LABELS[size]}\n• Timeline: ${TIMELINE_LABELS[timeline]}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="primary"
                onClick={() => track('cta_click', { location: 'scope-check-whatsapp', label: copy.scopeCheck.cta })}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 text-xs font-bold flex items-center justify-center gap-1.5 min-h-[44px] transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-slate-950" />
                <span>{copy.scopeCheck.cta}</span>
              </a>

              <a
                href={gmailUrl(
                  `Project Scope: ${DEPARTMENT_LABELS[department]}`,
                  `Hi AutenTech,\n\nHere is my project scope:\n• Service: ${DEPARTMENT_LABELS[department]}\n• Scope: ${PROJECT_SIZE_LABELS[size]}\n• Timeline: ${TIMELINE_LABELS[timeline]}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('cta_click', { location: 'scope-check-gmail', label: copy.cta.secondary })}
                className="primary-cta-btn w-full sm:w-auto px-5 py-2.5 text-xs font-semibold flex items-center justify-center gap-1.5 min-h-[44px]"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send via Gmail</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
