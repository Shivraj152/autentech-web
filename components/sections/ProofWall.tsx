'use client';

import React from 'react';
import Link from 'next/link';
import { getVisibleMetrics } from '@/data/metrics';
import { getVisibleClients } from '@/data/clients';
import { getVisibleTestimonials } from '@/data/testimonials';
import { getVisibleCaseStudies } from '@/data/caseStudies';
import { copy } from '@/data/copy';
import CountUp from '../ui/CountUp';
import { ShieldCheck, ArrowRight, Star } from 'lucide-react';

export default function ProofWall() {
  const metrics = getVisibleMetrics();
  const clients = getVisibleClients();
  const testimonials = getVisibleTestimonials();
  const caseStudies = getVisibleCaseStudies();

  return (
    <section
      id="testimonials"
      className="scene-container relative min-h-[100vh] py-20 px-6 max-w-6xl mx-auto z-10 flex flex-col justify-center gap-14"
    >
      <div className="max-w-2xl flex flex-col gap-2">
        <span className="text-xs font-mono font-bold text-signal uppercase tracking-widest">
          Proof & Transparency
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink">
          {copy.proof.heading}
        </h2>
        <p className="text-sm sm:text-base text-ink-soft">
          {copy.proof.sub}
        </p>
      </div>

      {/* Layer 1: Metrics CountUp OR Commitments Row (§5.7) */}
      <div className="p-8 rounded-3xl glass-panel border-hair shadow-2">
        {metrics.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {metrics.map((m) => (
              <div key={m.id} className="flex flex-col gap-1">
                <div className="text-4xl sm:text-5xl font-bold text-signal">
                  <CountUp value={m.value} suffix={m.suffix} />
                </div>
                <div className="text-sm font-semibold text-ink">{m.label}</div>
                <div className="text-[11px] text-ink-faint">Source: {m.source}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {copy.proof.commitments.map((c, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="font-display text-4xl sm:text-5xl font-bold text-signal">
                    {c.value}
                  </div>
                  <div className="text-sm font-semibold text-ink leading-snug">
                    {c.caption}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-xs text-ink-faint border-t border-hair/50 pt-4 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-signal shrink-0" />
              <span>{copy.proof.honestNote}</span>
            </div>
          </div>
        )}
      </div>

      {/* Layer 2: Client Logos (ONLY if >= 3 consented clients §5.7) */}
      {clients.length >= 3 && (
        <div className="flex flex-col gap-4">
          <span className="text-xs font-mono font-medium text-ink-faint uppercase">
            {copy.proof.clientsLabel}
          </span>
          <div className="flex flex-wrap items-center gap-8 py-4 opacity-70">
            {clients.map((client, i) => (
              <span key={i} className="font-display font-semibold text-lg text-ink">
                {client.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Layer 3: Testimonials / Empty State Card (§5.7, §13) */}
      <div className="flex flex-col gap-6">
        <h3 className="font-display text-2xl font-bold text-ink">
          {copy.testimonials.heading}
        </h3>

        {testimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.id} className="p-6 rounded-2xl glass-panel border-hair flex flex-col justify-between gap-4">
                <p className="text-xs sm:text-sm text-ink-soft leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <div className="font-semibold text-xs text-ink">{t.name}</div>
                  <div className="text-[11px] text-ink-faint">{t.role}, {t.company}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-bg-2 border border-hair text-center max-w-xl mx-auto flex flex-col items-center gap-4">
            <div className="p-3 rounded-full bg-signal/15 text-signal">
              <Star className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-lg text-ink">
              {copy.testimonials.emptyState.title}
            </h4>
            <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
              {copy.testimonials.emptyState.body}
            </p>
            <Link
              href="/book"
              data-cta="primary"
              className="primary-cta-btn px-6 py-2.5 text-xs font-semibold inline-flex items-center gap-2 min-h-[44px]"
            >
              <span>{copy.testimonials.emptyState.button}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Case Studies if available (§5.7) */}
        {caseStudies.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
            {caseStudies.map((cs) => (
              <Link
                key={cs.slug}
                href={`/work/${cs.slug}`}
                className="p-6 rounded-2xl glass-panel glass-panel-hover flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="text-xs font-mono text-signal uppercase">{cs.client}</span>
                  <h4 className="font-display font-bold text-lg text-ink mt-1">{cs.title}</h4>
                  <p className="text-xs text-ink-soft line-clamp-2 mt-2">{cs.result}</p>
                </div>
                <span className="text-xs font-semibold text-signal inline-flex items-center gap-1 mt-2">
                  {copy.proof.caseStudyLink} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
