import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { copy } from '@/data/copy';
import { PUBLIC_EMAIL, PHONE_DISPLAY, whatsappUrl } from '@/data/site';
import { WifiOff, RotateCcw, Mail, Phone, MessageSquare } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Offline',
  robots: {
    index: false,
    follow: false,
  },
};

export default function OfflinePage() {
  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-28 max-w-lg mx-auto">
      <div className="p-4 rounded-full bg-signal/15 text-signal mb-6">
        <WifiOff className="w-10 h-10" />
      </div>

      <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-3">
        {copy.offline.h1}
      </h1>

      <p className="text-sm text-ink-soft mb-8 leading-relaxed">
        {copy.offline.body}
      </p>

      <div className="w-full flex flex-col gap-3">
        <Link
          href="/"
          className="primary-cta-btn w-full py-3.5 px-6 text-sm font-semibold flex items-center justify-center gap-2 min-h-[44px]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{copy.offline.retry}</span>
        </Link>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs font-semibold">
          <a
            href={`tel:${PHONE_DISPLAY.replace(/\s/g, '')}`}
            className="p-3 rounded-xl border border-hair bg-bg-2 hover:border-signal/50 text-ink flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Phone className="w-4 h-4 text-signal" />
            <span>Call Us</span>
          </a>

          <a
            href={`mailto:${PUBLIC_EMAIL}`}
            className="p-3 rounded-xl border border-hair bg-bg-2 hover:border-signal/50 text-ink flex items-center justify-center gap-2 min-h-[44px]"
          >
            <Mail className="w-4 h-4 text-signal" />
            <span>Email Us</span>
          </a>
        </div>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-xl bg-[#25D366] text-slate-950 text-xs font-semibold flex items-center justify-center gap-2 min-h-[44px]"
        >
          <MessageSquare className="w-4 h-4 fill-slate-950" />
          <span>WhatsApp Message</span>
        </a>
      </div>
    </div>
  );
}
