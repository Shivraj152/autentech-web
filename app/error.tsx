'use client';

import React from 'react';
import Link from 'next/link';
import { RotateCcw, Home } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-28 max-w-lg mx-auto">
      <h2 className="font-display text-3xl font-bold text-ink mb-3">
        Something went wrong
      </h2>
      <p className="text-sm text-ink-soft mb-8">
        An unexpected error occurred. Our engineering team has been alerted.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
        <button
          onClick={() => reset()}
          className="primary-cta-btn w-full sm:w-auto px-6 py-3 text-xs font-semibold inline-flex items-center justify-center gap-2 min-h-[44px]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Try again</span>
        </button>
        <Link
          href="/"
          className="w-full sm:w-auto px-6 py-3 rounded-xl border border-hair bg-bg-2 hover:border-signal/50 text-xs font-semibold text-ink inline-flex items-center justify-center gap-2 min-h-[44px]"
        >
          <Home className="w-4 h-4" />
          <span>Go home</span>
        </Link>
      </div>
    </div>
  );
}
