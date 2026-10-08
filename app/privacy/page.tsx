import React from 'react';
import type { Metadata } from 'next';
import { PUBLIC_EMAIL, LOCATION } from '@/data/site';
import { ShieldAlert } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Lumavane Privacy Policy draft and personal data handling commitments.',
};

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-28 flex flex-col gap-10">
      {/* Draft Review Banner (§13.1, §25.3) */}
      <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs flex items-center gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0" />
        <span>Draft. Review with a professional before publishing. We aim to handle personal data responsibly.</span>
      </div>

      <h1 className="font-display text-4xl font-bold text-ink">
        Privacy Policy
      </h1>

      <div className="flex flex-col gap-8 text-sm text-ink-soft leading-relaxed">
        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">1. Who We Are</h2>
          <p>
            Lumavane is an AI and software engineering agency run from {LOCATION}. Contact: {PUBLIC_EMAIL}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">2. What We Collect</h2>
          <p>
            We collect the contact form fields you submit: your full name, work email, phone/WhatsApp number (if provided), company name, city and country, department needed, budget range, timeline, best times to talk, and project bottleneck description. We also process details you provide directly to Cal.com when scheduling a call, and basic anonymized analytics only if you accept.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">3. Why We Collect It</h2>
          <p>
            To reply to your enquiry, evaluate project scope, prepare a customized architecture proposal, and improve the performance of this website.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">4. Who Handles Data for Us</h2>
          <p>
            Vercel (hosting & edge runtime), Resend (transactional lead notification emails), Upstash Redis (rate limiting & lead backup storage), Cal.com (calendar scheduling), Google Analytics (only if consent granted), and Anthropic (if you use our AI assistant to produce replies). [CONFIRM: international transfers wording].
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">5. How Long We Keep It</h2>
          <p>[RETENTION PERIOD]</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">6. Your Choices</h2>
          <p>
            You can request access, correction, or permanent deletion of your enquiry data at any time by emailing {PUBLIC_EMAIL}. You can also update your analytics cookie preferences at any time via the link in the footer.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">7. Cookies and Storage</h2>
          <p>
            We use essential local storage for your selected theme, 2D Lite mode preference, and consent status. Analytics cookies are loaded only if you explicitly choose Accept. The site can save its own pages on your device so it works offline. // CONFIRM
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">8. Children</h2>
          <p>This site is not aimed at children under 18. [CONFIRM]</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">9. Changes</h2>
          <p>We will update this page and its revision date when changes occur. Last updated: [DATE].</p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">10. Contact</h2>
          <p>For privacy queries: {PUBLIC_EMAIL}.</p>
        </section>
      </div>
    </div>
  );
}
