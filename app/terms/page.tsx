import React from 'react';
import type { Metadata } from 'next';
import { PHONE_DISPLAY, PUBLIC_EMAIL } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'AutenTech website usage terms and general client engagement guidelines.',
};

export default function TermsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-24 sm:py-28 flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono font-bold text-signal uppercase tracking-widest">
          AutenTech Legal
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Terms of Service
        </h1>
        <p className="text-xs text-ink-faint font-mono">Last updated: December 2026</p>
      </div>

      <div className="flex flex-col gap-8 text-sm text-ink-soft leading-relaxed">
        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">1. Website Scope</h2>
          <p>
            These terms govern general use of the AutenTech website. All paid software engineering, AI automation, digital marketing, and creative media engagements are governed by a separate written scope and agreement approved before work begins.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">2. Concept Previews &amp; Client Showcase</h2>
          <p>
            Interactive device previews on this site marked as concepts or simulations illustrate technical layout and workflow capabilities. Active client work is labeled explicitly.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">3. Ownership of Deliverables</h2>
          <p>
            Once an agreed project milestone or engagement is paid in full, custom source code, creative deliverables, and brand accounts configured for your project belong to you as specified in your written proposal.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">4. Confidentiality</h2>
          <p>
            We treat client ideas, internal workflows, and business data shared during consultations as confidential and can sign a mutual NDA prior to technical discovery.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">5. Honest Expectations</h2>
          <p>
            We build measurable, reliable systems and marketing campaigns, while noting honestly that specific sales volumes or third-party search/ad platform rankings depend on multiple external factors outside any agency&apos;s sole control.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">6. Contact</h2>
          <p>
            For questions regarding these terms or formal client agreements, email {PUBLIC_EMAIL} or message WhatsApp {PHONE_DISPLAY}.
          </p>
        </section>
      </div>
    </div>
  );
}
