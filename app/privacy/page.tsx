import React from 'react';
import type { Metadata } from 'next';
import { LOCATION, PHONE_DISPLAY, PUBLIC_EMAIL } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'AutenTech Privacy Policy and personal data handling commitments.',
};

export default function PrivacyPage() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-24 sm:py-28 flex flex-col gap-10">
      <div className="flex flex-col gap-2">
        <span className="text-xs font-mono font-bold text-signal uppercase tracking-widest">
          AutenTech Legal
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink">
          Privacy Policy
        </h1>
        <p className="text-xs text-ink-faint font-mono">Last updated: December 2026</p>
      </div>

      <div className="flex flex-col gap-8 text-sm text-ink-soft leading-relaxed">
        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">1. Who We Are</h2>
          <p>
            AutenTech (&ldquo;Build &amp; Trust Technology&rdquo;) is a remote-first AI, software development, digital marketing, and creative media studio serving clients across {LOCATION}. Contact: {PUBLIC_EMAIL} or WhatsApp {PHONE_DISPLAY}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">2. Information You Share Directly</h2>
          <p>
            This website does not store your project submissions in a third-party database or automated CRM. When you choose to message us via WhatsApp or email us on Gmail, any project details or contact information you include are used solely to discuss and scope your project.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">3. AI Mode Assistant</h2>
          <p>
            Messages sent through the optional AutenTech AI Assistant are processed in real time to answer your questions and are not stored permanently by us on disk. Avoid entering confidential credentials or sensitive personal records inside chat prompts.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">4. Cookies &amp; Browser Storage</h2>
          <p>
            We use essential browser local storage (`autentech_theme`, `autentech_lite_mode`, and `autentech_consent`) to remember your Dark/Light theme, 2D Lite Mode preference, and cookie consent choice. Optional analytics scripts are loaded only if you explicitly accept cookies.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">5. Data Retention &amp; Your Rights</h2>
          <p>
            Direct project enquiries exchanged over Gmail or WhatsApp are kept only as long as needed to communicate about or deliver active work. You may request access to or deletion of any email thread with us at any time by writing to {PUBLIC_EMAIL}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink mb-2">6. Contact</h2>
          <p>
            For any privacy questions, reach us directly at {PUBLIC_EMAIL} or via WhatsApp at {PHONE_DISPLAY}.
          </p>
        </section>
      </div>
    </div>
  );
}
