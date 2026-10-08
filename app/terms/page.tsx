import React from 'react';
import type { Metadata } from 'next';
import { PUBLIC_EMAIL } from '@/data/site';
import { ShieldAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Lumavane Terms of Service draft and business engagement terms.',
};

export default function TermsPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-28 flex flex-col gap-10">
      {/* Draft Review Banner (§13.1, §25.3) */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
        <span>Draft. Review with a professional before publishing.</span>
      </div>

      <h1 className="font-display text-4xl font-bold text-ink">
        Terms of Service
      </h1>

      <div className="flex flex-col gap-8 text-sm text-ink-soft leading-relaxed">
        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">1. About These Terms</h2>
          <p>
            These terms govern your use of the Lumavane website. Commercial software development and consulting services are governed by separate, formally signed client agreements.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">2. Our Services</h2>
          <p>
            Work is defined in a written proposal that you approve. This website is general information, not a binding offer or contract.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">3. Payments</h2>
          <p>[PAYMENT TERMS]</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">4. Ownership of Work</h2>
          <p>
            Once a project is paid for, the code, designs, and credentials belong to you. We confirm this in writing in every commercial proposal. [CONFIRM: must match FAQ answer]
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">5. Confidentiality</h2>
          <p>
            We keep your project information private and will sign an NDA on request. // CONFIRM
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">6. No Guarantees</h2>
          <p>
            We cannot guarantee specific business results such as sales volumes or third-party search rankings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">7. Limits of Liability</h2>
          <p>[LEGAL REVIEW REQUIRED]</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">8. Governing Law</h2>
          <p>[JURISDICTION]</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">9. Changes</h2>
          <p>We reserve the right to revise these terms. Last updated: [DATE].</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">10. Contact</h2>
          <p>For inquiries regarding these terms: {PUBLIC_EMAIL}.</p>
        </section>
      </div>
    </div>
  );
}
