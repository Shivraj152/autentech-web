import React from 'react';
import Link from 'next/link';
import { copy } from '@/data/copy';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-28 max-w-lg mx-auto">
      <span className="font-mono text-sm font-bold text-signal mb-2">404</span>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink mb-3">
        {copy.notFound.h1}
      </h1>
      <p className="text-base text-ink-soft mb-8">
        {copy.notFound.sub}
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-3 rounded-xl border border-hair bg-bg-2 hover:border-signal/50 text-xs font-semibold text-ink inline-flex items-center justify-center gap-2 min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{copy.notFound.home}</span>
        </Link>
        <Link
          href="/book"
          data-cta="primary"
          className="primary-cta-btn w-full sm:w-auto px-6 py-3 text-xs font-semibold inline-flex items-center justify-center gap-2 min-h-[44px]"
        >
          <span>{copy.notFound.book}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
