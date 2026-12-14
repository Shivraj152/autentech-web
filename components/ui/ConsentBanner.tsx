'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { setAnalyticsConsent } from '@/lib/analytics';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Only show if NEXT_PUBLIC_GA_ID is configured and no choice stored (§17.3)
    const gaId = process.env.NEXT_PUBLIC_GA_ID;
    if (!gaId) return;

    const choice = localStorage.getItem('autentech_consent') || localStorage.getItem('lumavane_consent');
    if (!choice) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const handleChoice = (accepted: boolean) => {
    setAnalyticsConsent(accepted);
    setVisible(false);
  };

  return (
    <div
      className="consent-banner fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-60 p-5 rounded-2xl glass-panel border-hair shadow-3 animate-in fade-in slide-in-from-bottom-4 duration-300"
      role="region"
      aria-label="Cookie and Analytics Consent"
    >
      <div className="flex flex-col gap-3">
        <h4 className="font-display font-semibold text-sm text-ink">Privacy & Analytics</h4>
        <p className="text-xs text-ink-soft leading-relaxed">
          We use privacy-respecting analytics to understand how visitors use our site. No advertising or remarketing cookies. Learn more in our{' '}
          <Link href="/privacy" className="text-signal underline hover:text-ink">
            Privacy Policy
          </Link>
          .
        </p>

        <div className="flex items-center gap-2 pt-1">
          <button
            onClick={() => handleChoice(true)}
            className="flex-1 py-2.5 px-4 rounded-xl bg-signal text-bg text-xs font-semibold hover:opacity-90 transition-opacity min-h-[44px] focus-visible:outline-signal"
          >
            Accept
          </button>
          <button
            onClick={() => handleChoice(false)}
            className="flex-1 py-2.5 px-4 rounded-xl border border-hair text-xs font-semibold text-ink-soft hover:text-ink hover:border-hair/80 transition-colors min-h-[44px] focus-visible:outline-signal"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
